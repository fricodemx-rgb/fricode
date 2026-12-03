/**
 * Comportamiento de los formularios: CUÁNDO y CÓMO se avisa un error. Lo comparten los dos adaptadores
 * (el HTML lo conecta al expandir <fc-formulario>; el React, en un efecto de <Formulario>).
 *
 * Reglas ("premia pronto, corrige tarde"):
 *   · Mientras escribes, nunca se te marca un error nuevo.
 *   · Al salir de un campo que editaste, si está mal, aparece el aviso (con texto e icono, no solo color).
 *   · Si un campo ya muestra un error, se revisa en vivo con cada tecla: el aviso se va en cuanto lo corriges.
 *   · Pasar por un campo obligatorio sin escribir no lo marca; eso se avisa al enviar.
 *   · Al enviar con errores: se marcan todos, el foco va al primero y la línea de estado dice cuántos y cuáles.
 *     El envío (y el onSubmit de React) solo ocurre si todo es válido.
 * Usa la validación nativa del navegador (Constraint Validation API) con mensajes propios en español.
 */

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const CONTROLES = 'input, select, textarea';
const controlesDe = (campo: Element) => [...campo.querySelectorAll<Control>(CONTROLES)];

const fechaLarga = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number);
  if (!a || !m || !d) return iso;
  return new Date(a, m - 1, d).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
};

/** Mensaje en español para el primer problema del control. Cadena vacía = válido. */
export function mensajeDe(control: Control): string {
  const v = control.validity;
  if (v.valid) return '';
  const propio = control.closest('[data-fc-mensaje]')?.getAttribute('data-fc-mensaje') ?? control.getAttribute('data-fc-mensaje');
  if (propio) return propio;
  const tipo = control instanceof HTMLInputElement ? control.type : control.tagName.toLowerCase();
  if (v.customError) return control.validationMessage;
  if (v.valueMissing) {
    if (tipo === 'select-one' || tipo === 'select' || tipo === 'radio') return 'Elige una opción.';
    if (tipo === 'checkbox') return 'Activa esta opción para continuar.';
    if (tipo === 'date') return 'Elige una fecha.';
    return 'Completa este campo.';
  }
  if (v.typeMismatch) return tipo === 'email' ? 'Escribe un correo completo, como nombre@dominio.com.' : 'Escribe una dirección completa, que empiece con https://.';
  if (v.badInput) return tipo === 'date' ? 'Completa la fecha.' : 'Escribe solo números.';
  if (v.tooShort) {
    const c = control as HTMLInputElement;
    return `Escribe al menos ${c.minLength} caracteres; llevas ${c.value.length}.`;
  }
  if (v.patternMismatch) return 'Revisa el formato.';
  if (v.rangeUnderflow) {
    const c = control as HTMLInputElement;
    return tipo === 'date' ? `Elige una fecha a partir del ${fechaLarga(c.min)}.` : `El mínimo es ${c.min}.`;
  }
  if (v.rangeOverflow) {
    const c = control as HTMLInputElement;
    return tipo === 'date' ? `Elige una fecha hasta el ${fechaLarga(c.max)}.` : `El máximo es ${c.max}.`;
  }
  if (v.stepMismatch) return 'Escribe un número entero.';
  return 'Revisa este campo.';
}

/** Un grupo de checkboxes obligatorio no existe en HTML: se simula con setCustomValidity en el primero. */
function prepararGrupo(campo: Element) {
  if (!campo.hasAttribute('data-fc-requerido')) return;
  const cajas = controlesDe(campo) as HTMLInputElement[];
  const alguno = cajas.some((c) => c.checked);
  cajas.forEach((c, i) => c.setCustomValidity(i === 0 && !alguno ? 'Elige al menos una opción.' : ''));
}

/** Revisa un campo. Con `mostrar`, pinta o quita el aviso. Devuelve el primer control inválido (o null). */
export function validarCampo(campo: HTMLElement, mostrar = true): Control | null {
  prepararGrupo(campo);
  const controles = controlesDe(campo).filter((c) => !c.disabled);
  const invalido = controles.find((c) => !c.validity.valid) ?? null;
  if (mostrar) {
    const texto = invalido ? mensajeDe(invalido) : '';
    const error = campo.querySelector('.fc-campo__error');
    if (error && error.textContent !== texto) error.textContent = texto;
    if (invalido) campo.setAttribute('data-fc-estado', 'error');
    else campo.removeAttribute('data-fc-estado');
    for (const c of controles) {
      if (invalido) c.setAttribute('aria-invalid', 'true');
      else c.removeAttribute('aria-invalid');
    }
  }
  return invalido;
}

/** Nombre legible de un campo para la línea de estado (su etiqueta, sin "opcional"). */
const nombreDe = (campo: Element) => {
  const et = campo.querySelector('.fc-campo__etiqueta, .fc-interruptor__texto');
  if (!et) return '';
  const copia = et.cloneNode(true) as Element;
  copia.querySelector('.fc-campo__opcional')?.remove();
  return (copia.textContent ?? '').trim();
};
const lista = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}`);

/** Limpia avisos y marcas (al restablecer el formulario). */
function limpiar(form: HTMLFormElement) {
  for (const campo of form.querySelectorAll<HTMLElement>('[data-fc-campo]')) {
    campo.removeAttribute('data-fc-estado');
    campo.removeAttribute('data-fc-editado');
    const error = campo.querySelector('.fc-campo__error');
    if (error) error.textContent = '';
    for (const c of controlesDe(campo)) c.removeAttribute('aria-invalid');
  }
  const resumen = form.querySelector('.fc-formulario__resumen');
  if (resumen) resumen.textContent = '';
}

/**
 * Conecta el comportamiento a un <form> (delegación de eventos: sirve para campos añadidos después).
 * Devuelve la función que lo desconecta.
 */
export function conectarFormulario(form: HTMLFormElement): () => void {
  form.noValidate = true;
  const campoDe = (t: EventTarget | null) => (t instanceof Element ? t.closest<HTMLElement>('[data-fc-campo]') : null);

  const alEditar = (ev: Event) => {
    const campo = campoDe(ev.target);
    if (!campo) return;
    campo.setAttribute('data-fc-editado', '');
    // Solo se revisa en vivo lo que ya muestra un error (para que el aviso se vaya en cuanto se corrige).
    if (campo.hasAttribute('data-fc-estado')) validarCampo(campo);
  };

  const alSalir = (ev: FocusEvent) => {
    const campo = campoDe(ev.target);
    if (!campo) return;
    // Moverse entre opciones del mismo grupo no es salir del campo.
    if (ev.relatedTarget instanceof Node && campo.contains(ev.relatedTarget)) return;
    if (campo.hasAttribute('data-fc-editado') || campo.hasAttribute('data-fc-estado')) validarCampo(campo);
  };

  const alEnviar = (ev: SubmitEvent) => {
    const campos = [...form.querySelectorAll<HTMLElement>('[data-fc-campo]')];
    const malos = campos.map((c) => [c, validarCampo(c)] as const).filter(([, inv]) => inv);
    const resumen = form.querySelector('.fc-formulario__resumen');
    if (!malos.length) {
      if (resumen) resumen.textContent = '';
      return;
    }
    ev.preventDefault();
    ev.stopImmediatePropagation();
    const nombres = malos.map(([c]) => nombreDe(c)).filter(Boolean);
    if (resumen) resumen.textContent = malos.length === 1 ? `Revisa 1 campo: ${lista(nombres)}.` : `Revisa ${malos.length} campos: ${lista(nombres)}.`;
    malos[0][1]!.focus();
  };

  const alRestablecer = () => {
    // El evento reset llega antes de que el navegador restablezca los valores.
    setTimeout(() => limpiar(form), 0);
  };

  form.addEventListener('input', alEditar);
  form.addEventListener('change', alEditar);
  form.addEventListener('focusout', alSalir);
  form.addEventListener('submit', alEnviar);
  form.addEventListener('reset', alRestablecer);
  return () => {
    form.removeEventListener('input', alEditar);
    form.removeEventListener('change', alEditar);
    form.removeEventListener('focusout', alSalir);
    form.removeEventListener('submit', alEnviar);
    form.removeEventListener('reset', alRestablecer);
  };
}
