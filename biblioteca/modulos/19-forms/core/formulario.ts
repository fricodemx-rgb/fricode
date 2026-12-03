/**
 * Formularios — definición única (props, validación de props y anatomía) de cuatro piezas:
 *
 *   Formulario   · <form novalidate> con ranura para los campos y una línea de estado (resumen de errores)
 *   Campo        · etiqueta visible + control (texto, correo, teléfono, número, fecha, url, contraseña, área o lista)
 *                  + ayuda + aviso de error. Tres variantes: contorno, subrayado y flotante
 *   Opciones     · grupo de píldoras (radio o checkbox reales) dentro de un <fieldset> con <legend>
 *   Interruptor  · checkbox con role="switch" y su etiqueta en una fila táctil completa
 *
 * El comportamiento (cuándo y cómo se avisa un error) vive en ./validacion.ts y lo comparten los dos adaptadores.
 * Los adaptadores HTML (<fc-formulario>, <fc-campo>, <fc-opciones>, <fc-interruptor>) y React
 * (<Formulario>, <Campo>, <Opciones>, <Interruptor>) consumen exactamente estas funciones.
 */
import { h, type Atributos, type VNodo } from '../../../nucleo/vnodo';

export const RANURA = 'data-fc-ranura';

export const TIPOS_CAMPO = ['texto', 'correo', 'telefono', 'numero', 'fecha', 'url', 'contrasena', 'area', 'lista'] as const;
export const VARIANTES = ['contorno', 'subrayado', 'flotante'] as const;
export const TIPOS_OPCIONES = ['unica', 'multiple'] as const;
export const METODOS = ['get', 'post'] as const;

type Etiqueta<T extends readonly string[]> = T[number];

export interface Opcion {
  valor: string;
  texto: string;
  seleccionada?: boolean;
}

/** Tipo de <input> de cada tipo de campo (área y lista usan <textarea> y <select>). */
const TIPO_INPUT: Record<string, string> = {
  texto: 'text',
  correo: 'email',
  telefono: 'tel',
  numero: 'number',
  fecha: 'date',
  url: 'url',
  contrasena: 'password',
};
/** autocomplete por defecto cuando el tipo lo deja claro. */
const AUTOCOMPLETAR: Record<string, string> = { correo: 'email', telefono: 'tel', url: 'url' };

export interface PropsFormulario {
  id?: string;
  clase?: string;
  etiquetaAccesible?: string;
  tituladoPor?: string;
  /** action del form. */
  accion?: string;
  metodo: Etiqueta<typeof METODOS>;
}

interface Base {
  /** name del control. Obligatorio: sin él, el dato no viaja con el formulario. */
  nombre: string;
  /** Texto de la etiqueta (siempre visible). */
  etiqueta: string;
  /** id del control; por defecto fc-<nombre>. La ayuda y el aviso usan <id>-ayuda y <id>-error. */
  id?: string;
  clase?: string;
  ayuda?: string;
  requerido: boolean;
  deshabilitado: boolean;
  /** Mensaje propio para cualquier error de este campo (reemplaza los mensajes por defecto). */
  mensaje?: string;
}

export interface PropsCampo extends Base {
  tipo: Etiqueta<typeof TIPOS_CAMPO>;
  variante: Etiqueta<typeof VARIANTES>;
  /** placeholder: un ejemplo, nunca la etiqueta. */
  marcador?: string;
  /** Valor inicial. */
  valor?: string;
  autocompletar?: string;
  largoMin?: number;
  largoMax?: number;
  /** min / max de número y fecha. */
  min?: string;
  max?: string;
  patron?: string;
  /** Filas del área de texto. */
  filas: number;
  /** Opciones de la lista. */
  opciones: Opcion[];
}

export interface PropsOpciones extends Base {
  tipo: Etiqueta<typeof TIPOS_OPCIONES>;
  opciones: Opcion[];
}

export interface PropsInterruptor extends Base {
  activo: boolean;
  /** value del checkbox. */
  valor: string;
}

const comunesCampo = {
  nombre: { tipo: 'string', requerido: true, atributo: 'nombre', descripcion: 'name del control.' },
  etiqueta: { tipo: 'string', requerido: true, atributo: 'etiqueta', descripcion: 'Texto de la etiqueta, siempre visible.' },
  id: { tipo: 'string', atributo: 'id', descripcion: 'id del control (por defecto fc-<nombre>).' },
  clase: { tipo: 'string', atributo: 'clase', descripcion: 'Clases extra del proyecto.' },
  ayuda: { tipo: 'string', atributo: 'ayuda', descripcion: 'Texto de ayuda bajo el control.' },
  requerido: { tipo: 'boolean', defecto: false, atributo: 'requerido', descripcion: 'Obligatorio. Los opcionales se marcan con "opcional".' },
  deshabilitado: { tipo: 'boolean', defecto: false, atributo: 'deshabilitado', descripcion: 'Deshabilitado.' },
  mensaje: { tipo: 'string', atributo: 'mensaje', descripcion: 'Mensaje de error propio (reemplaza los de por defecto).' },
} as const;

export const PROPIEDADES = {
  formulario: {
    id: { tipo: 'string', atributo: 'id', descripcion: 'id del form.' },
    clase: { tipo: 'string', atributo: 'clase', descripcion: 'Clases extra del proyecto.' },
    etiquetaAccesible: { tipo: 'string', atributo: 'etiqueta-accesible', descripcion: 'aria-label.' },
    tituladoPor: { tipo: 'string', atributo: 'titulado-por', descripcion: 'aria-labelledby (id del titular).' },
    accion: { tipo: 'string', atributo: 'accion', descripcion: 'action del form.' },
    metodo: { tipo: 'enum', valores: METODOS, defecto: 'post', atributo: 'metodo', descripcion: 'method del form.' },
  },
  campo: {
    ...comunesCampo,
    tipo: { tipo: 'enum', valores: TIPOS_CAMPO, defecto: 'texto', atributo: 'tipo', descripcion: 'Tipo de dato: define el control, el teclado móvil y el mensaje de error.' },
    variante: { tipo: 'enum', valores: VARIANTES, defecto: 'contorno', atributo: 'variante', descripcion: 'contorno · subrayado · flotante.' },
    marcador: { tipo: 'string', atributo: 'marcador', descripcion: 'placeholder (un ejemplo, no la etiqueta).' },
    valor: { tipo: 'string', atributo: 'valor', descripcion: 'Valor inicial.' },
    autocompletar: { tipo: 'string', atributo: 'autocompletar', descripcion: 'autocomplete (por defecto: email, tel o url según el tipo).' },
    largoMin: { tipo: 'number', min: 0, max: 10000, atributo: 'largo-min', descripcion: 'minlength.' },
    largoMax: { tipo: 'number', min: 1, max: 100000, atributo: 'largo-max', descripcion: 'maxlength.' },
    min: { tipo: 'string', atributo: 'min', descripcion: 'Mínimo de número o fecha (AAAA-MM-DD).' },
    max: { tipo: 'string', atributo: 'max', descripcion: 'Máximo de número o fecha (AAAA-MM-DD).' },
    patron: { tipo: 'string', atributo: 'patron', descripcion: 'pattern (expresión regular).' },
    filas: { tipo: 'number', min: 2, max: 20, defecto: 4, atributo: 'filas', descripcion: 'Filas del área de texto.' },
    opciones: { tipo: 'Opcion[]', defecto: [], atributo: '(hijos <option>)', descripcion: 'Opciones de la lista.' },
  },
  opciones: {
    ...comunesCampo,
    tipo: { tipo: 'enum', valores: TIPOS_OPCIONES, defecto: 'unica', atributo: 'tipo', descripcion: 'unica (radio) · multiple (checkbox).' },
    opciones: { tipo: 'Opcion[]', requerido: true, atributo: '(hijos <option>)', descripcion: 'Las píldoras.' },
  },
  interruptor: {
    ...comunesCampo,
    activo: { tipo: 'boolean', defecto: false, atributo: 'activo', descripcion: 'Encendido al cargar.' },
    valor: { tipo: 'string', defecto: 'si', atributo: 'valor', descripcion: 'value que se envía encendido.' },
  },
} as const;

// ── Validación de props ─────────────────────────────────────────────────────
const avisar = (comp: string, campo: string, valor: unknown, accion = 'Se usa el valor por defecto.') =>
  console.warn(`[fc-${comp}] Valor inválido para "${campo}": ${JSON.stringify(valor)}. ${accion}`);
const enumOk = <T extends string>(comp: string, campo: string, lista: readonly T[], v: unknown, defecto: T): T => {
  if (v === undefined || v === null || v === '') return defecto;
  if (typeof v === 'string' && (lista as readonly string[]).includes(v)) return v as T;
  avisar(comp, campo, v);
  return defecto;
};
const numOk = (comp: string, campo: string, v: unknown, min: number, max: number, defecto?: number) => {
  if (v === undefined || v === null || v === '') return defecto;
  const n = Number(v);
  if (Number.isFinite(n) && n >= min && n <= max) return Math.round(n);
  avisar(comp, campo, v);
  return defecto;
};
const textoOk = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
const nombreOk = (comp: string, v: unknown) => {
  const t = textoOk(v);
  if (t) return t;
  avisar(comp, 'nombre', v, 'Sin nombre el dato no viaja con el formulario; se usa "campo".');
  return 'campo';
};
const etiquetaOk = (comp: string, v: unknown) => {
  const t = textoOk(v);
  if (t) return t;
  avisar(comp, 'etiqueta', v, 'Todo control necesita una etiqueta visible; se usa "Campo sin etiqueta".');
  return 'Campo sin etiqueta';
};
const opcionesOk = (comp: string, v: unknown, exigir: boolean): Opcion[] => {
  const lista = Array.isArray(v)
    ? v
        .filter((o): o is Opcion => !!o && typeof o === 'object' && typeof (o as Opcion).texto === 'string')
        .map((o) => ({ valor: String(o.valor ?? o.texto), texto: o.texto.trim(), seleccionada: Boolean(o.seleccionada) }))
    : [];
  if (exigir && !lista.length) avisar(comp, 'opciones', v, 'El grupo queda vacío.');
  return lista;
};

type Entrada<T> = { [K in keyof T]?: unknown };

const baseOk = (comp: string, p: Entrada<Base>): Base => ({
  nombre: nombreOk(comp, p.nombre),
  etiqueta: etiquetaOk(comp, p.etiqueta),
  id: textoOk(p.id),
  clase: textoOk(p.clase),
  ayuda: textoOk(p.ayuda),
  requerido: Boolean(p.requerido),
  deshabilitado: Boolean(p.deshabilitado),
  mensaje: textoOk(p.mensaje),
});

export function normalizarFormulario(p: Entrada<PropsFormulario>): PropsFormulario {
  return {
    id: textoOk(p.id),
    clase: textoOk(p.clase),
    etiquetaAccesible: textoOk(p.etiquetaAccesible),
    tituladoPor: textoOk(p.tituladoPor),
    accion: textoOk(p.accion),
    metodo: enumOk('formulario', 'metodo', METODOS, p.metodo, 'post'),
  };
}

export function normalizarCampo(p: Entrada<PropsCampo>): PropsCampo {
  const tipo = enumOk('campo', 'tipo', TIPOS_CAMPO, p.tipo, 'texto');
  return {
    ...baseOk('campo', p),
    tipo,
    variante: enumOk('campo', 'variante', VARIANTES, p.variante, 'contorno'),
    marcador: textoOk(p.marcador),
    valor: typeof p.valor === 'string' || typeof p.valor === 'number' ? String(p.valor) : undefined,
    autocompletar: textoOk(p.autocompletar) ?? AUTOCOMPLETAR[tipo],
    largoMin: numOk('campo', 'largoMin', p.largoMin, 0, 10000),
    largoMax: numOk('campo', 'largoMax', p.largoMax, 1, 100000),
    min: textoOk(p.min),
    max: textoOk(p.max),
    patron: textoOk(p.patron),
    filas: numOk('campo', 'filas', p.filas, 2, 20, 4) ?? 4,
    opciones: opcionesOk('campo', p.opciones, tipo === 'lista'),
  };
}

export function normalizarOpciones(p: Entrada<PropsOpciones>): PropsOpciones {
  return {
    ...baseOk('opciones', p),
    tipo: enumOk('opciones', 'tipo', TIPOS_OPCIONES, p.tipo, 'unica'),
    opciones: opcionesOk('opciones', p.opciones, true),
  };
}

export function normalizarInterruptor(p: Entrada<PropsInterruptor>): PropsInterruptor {
  return {
    ...baseOk('interruptor', p),
    activo: Boolean(p.activo),
    valor: textoOk(p.valor) ?? 'si',
  };
}

/** Lee props desde atributos HTML. Los booleanos valen por su presencia ("false" los apaga). Las opciones las lee el adaptador. */
export function propsDesdeAtributos(tipo: keyof typeof PROPIEDADES, leer: (nombre: string) => string | null): Record<string, unknown> {
  const res: Record<string, unknown> = {};
  for (const [prop, def] of Object.entries(PROPIEDADES[tipo])) {
    if (def.atributo.startsWith('(')) continue;
    const v = leer(def.atributo);
    if (v === null) continue;
    res[prop] = def.tipo === 'boolean' ? v !== 'false' : v;
  }
  return res;
}

// ── Anatomía ────────────────────────────────────────────────────────────────
const idDe = (p: Base) => p.id ?? `fc-${p.nombre}`;
/**
 * Atributos de un <input> con type, value, checked y name AL FINAL: es el orden en que React 19 los escribe
 * en el DOM. Así los dos adaptadores producen exactamente el mismo marcado (prueba de paridad).
 */
const atributosInput = (a: Atributos, final: { type: string; value?: string; checked?: boolean; name: string }): Atributos => ({ ...a, ...final });
const clases = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

/** Etiqueta visible; los campos opcionales lo dicen en palabras (no con asteriscos en los obligatorios). */
const textoEtiqueta = (p: Base, marcarOpcional = true) => [p.etiqueta, marcarOpcional && !p.requerido && h('span', { class: 'fc-campo__opcional' }, 'opcional')];

/** Ayuda y aviso de error. El aviso existe siempre (vacío) para que aria-live anuncie el error cuando aparece. */
const pie = (p: Base, id: string) => [
  p.ayuda && h('p', { class: 'fc-campo__ayuda', id: `${id}-ayuda` }, p.ayuda),
  h('div', { class: 'fc-campo__aviso' }, h('p', { class: 'fc-campo__error', id: `${id}-error`, 'aria-live': 'polite' })),
];
const describe = (p: Base, id: string) => (p.ayuda ? `${id}-ayuda ${id}-error` : `${id}-error`);

export function describirFormulario(p: PropsFormulario): VNodo {
  return h(
    'form',
    {
      id: p.id,
      class: clases('fc-formulario', p.clase),
      action: p.accion,
      method: p.metodo,
      novalidate: true,
      'aria-label': p.etiquetaAccesible,
      'aria-labelledby': p.tituladoPor,
    },
    h('div', { class: 'fc-formulario__campos', [RANURA]: true }),
    h('p', { class: 'fc-formulario__resumen', role: 'status' }),
  );
}

export function describirCampo(p: PropsCampo): VNodo {
  const id = idDe(p);
  const comun: Atributos = {
    class: 'fc-campo__control',
    id,
    required: p.requerido,
    disabled: p.deshabilitado,
    autocomplete: p.autocompletar,
    'aria-describedby': describe(p, id),
    'data-fc-mensaje': p.mensaje,
  };
  // En la variante flotante, el placeholder vacío (' ') permite saber con :placeholder-shown si el campo tiene texto.
  const marcador = p.marcador ?? (p.variante === 'flotante' ? ' ' : undefined);
  let control: VNodo;
  if (p.tipo === 'lista') {
    const elegida = p.valor ?? p.opciones.find((o) => o.seleccionada)?.valor;
    control = h(
      'select',
      { ...comun, name: p.nombre },
      // Primera opción vacía: obliga a elegir (valueMissing) y hace de marcador.
      h('option', { value: '', selected: elegida === undefined }, p.marcador ?? 'Elige una opción'),
      ...p.opciones.map((o) => h('option', { value: o.valor, selected: o.valor === elegida }, o.texto)),
    );
  } else if (p.tipo === 'area') {
    control = h('textarea', { ...comun, name: p.nombre, rows: p.filas, placeholder: marcador, minlength: p.largoMin, maxlength: p.largoMax }, p.valor ?? '');
  } else {
    control = h(
      'input',
      atributosInput(
        {
          ...comun,
          placeholder: p.tipo === 'fecha' ? undefined : marcador,
          minlength: p.largoMin,
          maxlength: p.largoMax,
          min: p.min,
          max: p.max,
          pattern: p.patron,
          inputmode: p.tipo === 'telefono' ? 'tel' : undefined,
        },
        { type: TIPO_INPUT[p.tipo], value: p.valor, name: p.nombre },
      ),
    );
  }
  return h(
    'div',
    { class: clases('fc-campo', `fc-campo--${p.variante}`, `fc-campo--${p.tipo}`, p.clase), 'data-fc-campo': p.tipo },
    h('label', { class: 'fc-campo__etiqueta', for: id }, ...textoEtiqueta(p)),
    h('div', { class: 'fc-campo__caja' }, control),
    ...pie(p, id),
  );
}

export function describirOpciones(p: PropsOpciones): VNodo {
  const id = idDe(p);
  const tipo = p.tipo === 'unica' ? 'radio' : 'checkbox';
  return h(
    'fieldset',
    {
      class: clases('fc-campo', 'fc-campo--opciones', `fc-campo--${p.tipo}`, p.clase),
      id,
      disabled: p.deshabilitado,
      'aria-describedby': describe(p, id),
      'data-fc-campo': 'opciones',
      // Un grupo de checkboxes no tiene "required" nativo: la validación lo lee de aquí.
      'data-fc-requerido': p.tipo === 'multiple' && p.requerido ? true : undefined,
      'data-fc-mensaje': p.mensaje,
    },
    h('legend', { class: 'fc-campo__etiqueta' }, ...textoEtiqueta(p)),
    h(
      'div',
      { class: 'fc-opciones' },
      ...p.opciones.map((o) =>
        h(
          'label',
          { class: 'fc-opcion' },
          h('input', atributosInput({ class: 'fc-opcion__control', required: tipo === 'radio' && p.requerido }, { type: tipo, value: o.valor, checked: o.seleccionada, name: p.nombre })),
          h('span', { class: 'fc-opcion__texto' }, o.texto),
        ),
      ),
    ),
    ...pie(p, id),
  );
}

export function describirInterruptor(p: PropsInterruptor): VNodo {
  const id = idDe(p);
  return h(
    'div',
    { class: clases('fc-campo', 'fc-campo--interruptor', p.clase), 'data-fc-campo': 'interruptor' },
    h(
      'label',
      { class: 'fc-interruptor' },
      // Un interruptor es opcional por naturaleza: no se marca "opcional".
      h('span', { class: 'fc-interruptor__texto' }, ...textoEtiqueta(p, false)),
      h(
        'input',
        atributosInput(
          {
            class: 'fc-interruptor__control',
            role: 'switch',
            id,
            required: p.requerido,
            disabled: p.deshabilitado,
            'aria-describedby': describe(p, id),
            'data-fc-mensaje': p.mensaje,
          },
          { type: 'checkbox', value: p.valor, checked: p.activo, name: p.nombre },
        ),
      ),
    ),
    ...pie(p, id),
  );
}

export const DESCRIPTORES = {
  formulario: { normalizar: normalizarFormulario, describir: describirFormulario },
  campo: { normalizar: normalizarCampo, describir: describirCampo },
  opciones: { normalizar: normalizarOpciones, describir: describirOpciones },
  interruptor: { normalizar: normalizarInterruptor, describir: describirInterruptor },
} as const;
export type TipoFormulario = keyof typeof DESCRIPTORES;
