/**
 * Adaptador HTML: <fc-formulario>, <fc-campo>, <fc-opciones>, <fc-interruptor>.
 *
 * Elementos que SE EXPANDEN UNA VEZ (como los layouts del módulo 15): al conectarse construyen la anatomía
 * del núcleo y se reemplazan por ella. La página queda con un <form> y controles nativos normales,
 * idénticos a los del adaptador React: el navegador, el autocompletado y FormData funcionan sin nada especial.
 * <fc-formulario> además conecta el comportamiento de validación (core/validacion.ts).
 *
 *   <fc-formulario titulado-por="t-contacto" accion="/contacto">
 *     <fc-campo nombre="correo" etiqueta="Correo" tipo="correo" requerido></fc-campo>
 *     <fc-campo nombre="tema" etiqueta="Tema" tipo="lista" requerido>
 *       <option value="impuestos">Impuestos</option>
 *     </fc-campo>
 *     <fc-opciones nombre="intereses" etiqueta="Te interesa" tipo="multiple">
 *       <option value="arte">Arte</option><option value="comida" selected>Comida</option>
 *     </fc-opciones>
 *     <fc-interruptor nombre="boletin" etiqueta="Recibir el boletín"></fc-interruptor>
 *     <fc-boton tipo="submit">Enviar</fc-boton>
 *   </fc-formulario>
 */
import { aDOM, type Hijo } from '../../../nucleo/vnodo';
import { DESCRIPTORES, RANURA, conectarFormulario, propsDesdeAtributos, type Opcion, type TipoFormulario } from '../core';

/** Lee los hijos <option> del elemento como opciones. */
const leerOpciones = (host: HTMLElement): Opcion[] =>
  [...host.querySelectorAll('option')].map((o) => ({ valor: o.value, texto: (o.textContent ?? '').trim(), seleccionada: o.hasAttribute('selected') }));

/** Expande un elemento <fc-…> en su marcado final. Devuelve el elemento resultante. */
export function expandir(host: HTMLElement, tipo: TipoFormulario): HTMLElement | null {
  if (!host.isConnected || !host.parentNode) return null;
  const d = DESCRIPTORES[tipo];
  const props = propsDesdeAtributos(tipo, (n) => host.getAttribute(n));
  if (tipo === 'campo' || tipo === 'opciones') props.opciones = leerOpciones(host);
  const el = aDOM((d.describir as (p: never) => Hijo)((d.normalizar as (p: Record<string, unknown>) => never)(props))) as HTMLElement;
  if (tipo === 'formulario') {
    el.querySelector(`[${RANURA}]`)!.append(...host.childNodes);
    conectarFormulario(el as HTMLFormElement);
  }
  host.replaceWith(el);
  return el;
}

const clase = (tipo: TipoFormulario) =>
  class extends HTMLElement {
    connectedCallback() {
      expandir(this, tipo);
    }
  };

export const FcFormulario = clase('formulario');
export const FcCampo = clase('campo');
export const FcOpciones = clase('opciones');
export const FcInterruptor = clase('interruptor');

/** Registra los cuatro elementos (idempotente). Los campos primero: así ya están expandidos cuando el formulario los mueve. */
export function registrarFcFormularios() {
  const pares: [string, CustomElementConstructor][] = [
    ['fc-campo', FcCampo],
    ['fc-opciones', FcOpciones],
    ['fc-interruptor', FcInterruptor],
    ['fc-formulario', FcFormulario],
  ];
  for (const [nombre, c] of pares) if (!customElements.get(nombre)) customElements.define(nombre, class extends c {});
}
