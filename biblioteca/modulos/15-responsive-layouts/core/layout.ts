/**
 * Layouts responsivos — definición única (props, validación y anatomía) de las cuatro primitivas:
 *
 *   Sección   · ritmo vertical del estilo + rejilla de "sangrado" (contenido centrado, hijos que pueden ir a todo lo ancho)
 *   Rejilla   · columnas intrínsecas: tantas como quepan con un ancho mínimo, sin pasar de un máximo
 *   Bento     · 4 → 2 → 1 columnas según el ancho de SU contenedor (container queries), celdas anchas, altas o grandes
 *   Dividido  · dos columnas con proporción fija que se apilan cuando el contenedor es estrecho
 *
 * Son contenedores: la anatomía marca con data-fc-ranura el nodo donde va el contenido del usuario.
 * Los adaptadores HTML (<fc-seccion>, <fc-rejilla>, <fc-bento>, <fc-dividido>) y React
 * (<Seccion>, <Rejilla>, <Bento>, <Dividido>) consumen exactamente estas funciones.
 */
import { h, type Atributos, type VNodo } from '../../../nucleo/vnodo';

export const RANURA = 'data-fc-ranura';

export const ETIQUETAS_SECCION = ['section', 'div', 'header', 'footer', 'article', 'aside'] as const;
export const ANCHOS_SECCION = ['normal', 'estrecho', 'amplio'] as const;
export const ALTOS_SECCION = ['auto', 'pantalla'] as const;
export const ETIQUETAS_LISTA = ['div', 'ul', 'ol'] as const;
export const PROPORCIONES = ['1:1', '5:7', '7:5', '4:8', '8:4'] as const;
export const ALINEACIONES = ['centro', 'inicio', 'estirar'] as const;
/** Ancho mínimo de columna de la rejilla: s 13rem · m 16rem · l 20rem · xl 24rem. */
export const MINIMOS = ['s', 'm', 'l', 'xl'] as const;
/** Alto mínimo de fila del bento: baja 9rem · media 11rem · alta 14rem. */
export const FILAS = ['baja', 'media', 'alta'] as const;
/** Tamaños de celda del bento: se ponen en cada hijo con el atributo data-fc-tam. */
export const TAMANOS_BENTO = ['normal', 'ancho', 'alto', 'grande'] as const;

type Etiqueta<T extends readonly string[]> = T[number];

/** Props comunes: identidad y accesibilidad que los adaptadores pasan al elemento real. */
export interface PropsComunes {
  id?: string;
  /** Clases extra del proyecto. */
  clase?: string;
  /** aria-label. */
  etiquetaAccesible?: string;
  /** aria-labelledby: id del titular que nombra la región. */
  tituladoPor?: string;
}

export interface PropsSeccion extends PropsComunes {
  etiqueta: Etiqueta<typeof ETIQUETAS_SECCION>;
  /** normal = --fc-ancho · estrecho = 46rem (lectura) · amplio = --fc-ancho + 12rem. */
  ancho: Etiqueta<typeof ANCHOS_SECCION>;
  /** pantalla = al menos el alto visible (100svh), contenido centrado en vertical. */
  alto: Etiqueta<typeof ALTOS_SECCION>;
}
export interface PropsRejilla extends PropsComunes {
  etiqueta: Etiqueta<typeof ETIQUETAS_LISTA>;
  /** Máximo de columnas (1–6). */
  columnas: number;
  /** Ancho mínimo de cada columna (s 13rem · m 16rem · l 20rem · xl 24rem). Por debajo, la rejilla pierde una columna. */
  minimo: Etiqueta<typeof MINIMOS>;
  /** Líneas finas entre celdas (--fc-line) en lugar de hueco. */
  separadores: boolean;
}
export interface PropsBento extends PropsComunes {
  etiqueta: Etiqueta<typeof ETIQUETAS_LISTA>;
  /** Alto mínimo de una fila (baja 9rem · media 11rem · alta 14rem). */
  fila: Etiqueta<typeof FILAS>;
}
export interface PropsDividido extends PropsComunes {
  /** Proporción de columnas en una rejilla de 12 (5:7 = 5 y 7 columnas). */
  proporcion: Etiqueta<typeof PROPORCIONES>;
  /** Muestra el segundo hijo a la izquierda en pantallas anchas. El orden de lectura (DOM) no cambia. */
  invertir: boolean;
  alinear: Etiqueta<typeof ALINEACIONES>;
}

const comunes = {
  id: { tipo: 'string', atributo: 'id', descripcion: 'id del elemento.' },
  clase: { tipo: 'string', atributo: 'clase', descripcion: 'Clases extra del proyecto.' },
  etiquetaAccesible: { tipo: 'string', atributo: 'etiqueta-accesible', descripcion: 'aria-label.' },
  tituladoPor: { tipo: 'string', atributo: 'titulado-por', descripcion: 'aria-labelledby (id del titular).' },
} as const;

export const PROPIEDADES = {
  seccion: {
    ...comunes,
    etiqueta: { tipo: 'enum', valores: ETIQUETAS_SECCION, defecto: 'section', atributo: 'etiqueta', descripcion: 'Elemento HTML.' },
    ancho: { tipo: 'enum', valores: ANCHOS_SECCION, defecto: 'normal', atributo: 'ancho', descripcion: 'Ancho del contenido.' },
    alto: { tipo: 'enum', valores: ALTOS_SECCION, defecto: 'auto', atributo: 'alto', descripcion: '"pantalla": al menos 100svh.' },
  },
  rejilla: {
    ...comunes,
    etiqueta: { tipo: 'enum', valores: ETIQUETAS_LISTA, defecto: 'div', atributo: 'etiqueta', descripcion: 'Elemento HTML (ul/ol exigen hijos li).' },
    columnas: { tipo: 'number', min: 1, max: 6, defecto: 3, atributo: 'columnas', descripcion: 'Máximo de columnas.' },
    minimo: { tipo: 'enum', valores: MINIMOS, defecto: 'm', atributo: 'minimo', descripcion: 'Ancho mínimo de columna: s 13rem · m 16rem · l 20rem · xl 24rem.' },
    separadores: { tipo: 'boolean', defecto: false, atributo: 'separadores', descripcion: 'Líneas finas entre celdas.' },
  },
  bento: {
    ...comunes,
    etiqueta: { tipo: 'enum', valores: ETIQUETAS_LISTA, defecto: 'div', atributo: 'etiqueta', descripcion: 'Elemento HTML (ul/ol exigen hijos li).' },
    fila: { tipo: 'enum', valores: FILAS, defecto: 'media', atributo: 'fila', descripcion: 'Alto mínimo de fila: baja 9rem · media 11rem · alta 14rem.' },
  },
  dividido: {
    ...comunes,
    proporcion: { tipo: 'enum', valores: PROPORCIONES, defecto: '1:1', atributo: 'proporcion', descripcion: 'Proporción de las dos columnas.' },
    invertir: { tipo: 'boolean', defecto: false, atributo: 'invertir', descripcion: 'Segundo hijo a la izquierda (solo visual).' },
    alinear: { tipo: 'enum', valores: ALINEACIONES, defecto: 'centro', atributo: 'alinear', descripcion: 'Alineación vertical.' },
  },
} as const;

// ── Validación ──────────────────────────────────────────────────────────────
const avisar = (comp: string, campo: string, valor: unknown) =>
  console.warn(`[fc-${comp}] Valor inválido para "${campo}": ${JSON.stringify(valor)}. Se usa el valor por defecto.`);
const enumOk = <T extends string>(comp: string, campo: string, lista: readonly T[], v: unknown, defecto: T): T => {
  if (v === undefined || v === null || v === '') return defecto;
  if (typeof v === 'string' && (lista as readonly string[]).includes(v)) return v as T;
  avisar(comp, campo, v);
  return defecto;
};
const numOk = (comp: string, campo: string, v: unknown, min: number, max: number, defecto: number) => {
  if (v === undefined || v === null || v === '') return defecto;
  const n = Number(v);
  if (Number.isFinite(n) && n >= min && n <= max) return n;
  avisar(comp, campo, v);
  return defecto;
};
const textoOk = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
const comunesOk = (p: Partial<PropsComunes>): PropsComunes => ({
  id: textoOk(p.id),
  clase: textoOk(p.clase),
  etiquetaAccesible: textoOk(p.etiquetaAccesible),
  tituladoPor: textoOk(p.tituladoPor),
});

type Entrada<T> = { [K in keyof T]?: unknown };

export function normalizarSeccion(p: Entrada<PropsSeccion>): PropsSeccion {
  return {
    ...comunesOk(p as Partial<PropsComunes>),
    etiqueta: enumOk('seccion', 'etiqueta', ETIQUETAS_SECCION, p.etiqueta, 'section'),
    ancho: enumOk('seccion', 'ancho', ANCHOS_SECCION, p.ancho, 'normal'),
    alto: enumOk('seccion', 'alto', ALTOS_SECCION, p.alto, 'auto'),
  };
}
export function normalizarRejilla(p: Entrada<PropsRejilla>): PropsRejilla {
  return {
    ...comunesOk(p as Partial<PropsComunes>),
    etiqueta: enumOk('rejilla', 'etiqueta', ETIQUETAS_LISTA, p.etiqueta, 'div'),
    columnas: Math.round(numOk('rejilla', 'columnas', p.columnas, 1, 6, 3)),
    minimo: enumOk('rejilla', 'minimo', MINIMOS, p.minimo, 'm'),
    separadores: Boolean(p.separadores),
  };
}
export function normalizarBento(p: Entrada<PropsBento>): PropsBento {
  return {
    ...comunesOk(p as Partial<PropsComunes>),
    etiqueta: enumOk('bento', 'etiqueta', ETIQUETAS_LISTA, p.etiqueta, 'div'),
    fila: enumOk('bento', 'fila', FILAS, p.fila, 'media'),
  };
}
export function normalizarDividido(p: Entrada<PropsDividido>): PropsDividido {
  return {
    ...comunesOk(p as Partial<PropsComunes>),
    proporcion: enumOk('dividido', 'proporcion', PROPORCIONES, p.proporcion, '1:1'),
    invertir: Boolean(p.invertir),
    alinear: enumOk('dividido', 'alinear', ALINEACIONES, p.alinear, 'centro'),
  };
}

/** Lee props desde atributos HTML. Los booleanos valen por su presencia ("false" los apaga). */
export function propsDesdeAtributos(tipo: keyof typeof PROPIEDADES, leer: (nombre: string) => string | null): Record<string, unknown> {
  const res: Record<string, unknown> = {};
  for (const [prop, def] of Object.entries(PROPIEDADES[tipo])) {
    const v = leer(def.atributo);
    if (v === null) continue;
    res[prop] = def.tipo === 'boolean' ? v !== 'false' : v;
  }
  return res;
}

// ── Anatomía ────────────────────────────────────────────────────────────────
const raiz = (base: string, p: PropsComunes, extra: Atributos = {}): Atributos => ({
  id: p.id,
  class: p.clase ? `${base} ${p.clase}` : base,
  'aria-label': p.etiquetaAccesible,
  'aria-labelledby': p.tituladoPor,
  ...extra,
});

export function describirSeccion(p: PropsSeccion): VNodo {
  return h(p.etiqueta, raiz(`fc-seccion fc-seccion--${p.ancho}${p.alto === 'pantalla' ? ' fc-seccion--pantalla' : ''}`, p, { [RANURA]: true }));
}

export function describirRejilla(p: PropsRejilla): VNodo {
  return h(
    p.etiqueta,
    raiz(`fc-rejilla fc-rejilla--${p.columnas} fc-rejilla--min-${p.minimo}${p.separadores ? ' fc-rejilla--separadores' : ''}`, p, { [RANURA]: true }),
  );
}

/** El bento necesita dos nodos: el exterior es el contenedor de las container queries; el interior, la rejilla. */
export function describirBento(p: PropsBento): VNodo {
  return h('div', raiz(`fc-bento fc-bento--fila-${p.fila}`, p), h(p.etiqueta, { class: 'fc-bento__rejilla', [RANURA]: true }));
}

export function describirDividido(p: PropsDividido): VNodo {
  return h(
    'div',
    raiz(`fc-dividido fc-dividido--${p.proporcion.replace(':', '-')} fc-dividido--${p.alinear}${p.invertir ? ' fc-dividido--invertido' : ''}`, p),
    h('div', { class: 'fc-dividido__rejilla', [RANURA]: true }),
  );
}

export const DESCRIPTORES = {
  seccion: { normalizar: normalizarSeccion, describir: describirSeccion },
  rejilla: { normalizar: normalizarRejilla, describir: describirRejilla },
  bento: { normalizar: normalizarBento, describir: describirBento },
  dividido: { normalizar: normalizarDividido, describir: describirDividido },
} as const;
export type TipoLayout = keyof typeof DESCRIPTORES;
