/**
 * Glassmorphism — definición única (props, validación y anatomía) del Vidrio: un contenedor translúcido
 * que desenfoca lo que tiene detrás y GARANTIZA que el texto encima se lea.
 *
 *   · Dos tonos por estilo (claro y oscuro) con opacidad mínima calculada para el peor fondo
 *     (negro detrás del vidrio claro, blanco detrás del oscuro): el texto mantiene AA siempre.
 *   · Dentro del vidrio se redefinen los tokens (--fc-ink, --fc-muted, --fc-line, --fc-strong, --fc-campo…):
 *     botones, campos y texto de la biblioteca se adaptan solos al tono del vidrio.
 *   · Respaldos: sin backdrop-filter, con transparencia reducida o con contraste alto, el vidrio se vuelve
 *     casi opaco; en colores forzados conserva su borde.
 *
 * Es un contenedor: la anatomía marca con data-fc-ranura el nodo donde va el contenido.
 * Adaptadores: HTML <fc-vidrio> (se expande una vez) y React <Vidrio>.
 */
import { h, type VNodo } from '../../../nucleo/vnodo';

export const RANURA = 'data-fc-ranura';

export const ETIQUETAS = ['div', 'section', 'nav', 'header', 'aside', 'article', 'form', 'figure'] as const;
export const TONOS = ['claro', 'oscuro'] as const;
export const FORMAS = ['tarjeta', 'pildora', 'control', 'recta'] as const;
export const RELLENOS = ['ninguno', 'compacto', 'normal', 'amplio'] as const;

type Etiqueta<T extends readonly string[]> = T[number];

export interface PropsVidrio {
  id?: string;
  clase?: string;
  /** aria-label. */
  etiquetaAccesible?: string;
  /** aria-labelledby. */
  tituladoPor?: string;
  etiqueta: Etiqueta<typeof ETIQUETAS>;
  /** claro: tinte blanco y texto oscuro · oscuro: tinte oscuro y texto claro. */
  tono: Etiqueta<typeof TONOS>;
  /** Radio: tarjeta (--fc-radius-card) · pildora (999px) · control (--fc-radius-control) · recta (0). */
  forma: Etiqueta<typeof FORMAS>;
  /** Espacio interior. */
  relleno: Etiqueta<typeof RELLENOS>;
  /** Textura de grano SVG muy sutil: rompe las bandas del desenfoque y da materia. */
  grano: boolean;
  /** Sombra larga y suave bajo el vidrio (elevación). */
  sombra: boolean;
}

export const PROPIEDADES = {
  id: { tipo: 'string', atributo: 'id', descripcion: 'id del elemento.' },
  clase: { tipo: 'string', atributo: 'clase', descripcion: 'Clases extra del proyecto.' },
  etiquetaAccesible: { tipo: 'string', atributo: 'etiqueta-accesible', descripcion: 'aria-label.' },
  tituladoPor: { tipo: 'string', atributo: 'titulado-por', descripcion: 'aria-labelledby (id del titular).' },
  etiqueta: { tipo: 'enum', valores: ETIQUETAS, defecto: 'div', atributo: 'etiqueta', descripcion: 'Elemento HTML.' },
  tono: { tipo: 'enum', valores: TONOS, defecto: 'claro', atributo: 'tono', descripcion: 'claro (texto oscuro) · oscuro (texto claro).' },
  forma: { tipo: 'enum', valores: FORMAS, defecto: 'tarjeta', atributo: 'forma', descripcion: 'Radio de las esquinas.' },
  relleno: { tipo: 'enum', valores: RELLENOS, defecto: 'normal', atributo: 'relleno', descripcion: 'Espacio interior.' },
  grano: { tipo: 'boolean', defecto: false, atributo: 'grano', descripcion: 'Textura de grano SVG.' },
  sombra: { tipo: 'boolean', defecto: false, atributo: 'sombra', descripcion: 'Sombra de elevación.' },
} as const;

const avisar = (campo: string, valor: unknown) =>
  console.warn(`[fc-vidrio] Valor inválido para "${campo}": ${JSON.stringify(valor)}. Se usa el valor por defecto.`);
const enumOk = <T extends string>(campo: string, lista: readonly T[], v: unknown, defecto: T): T => {
  if (v === undefined || v === null || v === '') return defecto;
  if (typeof v === 'string' && (lista as readonly string[]).includes(v)) return v as T;
  avisar(campo, v);
  return defecto;
};
const textoOk = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);

export function normalizarVidrio(p: { [K in keyof PropsVidrio]?: unknown }): PropsVidrio {
  return {
    id: textoOk(p.id),
    clase: textoOk(p.clase),
    etiquetaAccesible: textoOk(p.etiquetaAccesible),
    tituladoPor: textoOk(p.tituladoPor),
    etiqueta: enumOk('etiqueta', ETIQUETAS, p.etiqueta, 'div'),
    tono: enumOk('tono', TONOS, p.tono, 'claro'),
    forma: enumOk('forma', FORMAS, p.forma, 'tarjeta'),
    relleno: enumOk('relleno', RELLENOS, p.relleno, 'normal'),
    grano: Boolean(p.grano),
    sombra: Boolean(p.sombra),
  };
}

/** Lee props desde atributos HTML. Los booleanos valen por su presencia ("false" los apaga). */
export function propsDesdeAtributos(leer: (nombre: string) => string | null): Record<string, unknown> {
  const res: Record<string, unknown> = {};
  for (const [prop, def] of Object.entries(PROPIEDADES)) {
    const v = leer(def.atributo);
    if (v === null) continue;
    res[prop] = def.tipo === 'boolean' ? v !== 'false' : v;
  }
  return res;
}

export function describirVidrio(p: PropsVidrio): VNodo {
  const clase = [
    'fc-vidrio',
    `fc-vidrio--${p.tono}`,
    `fc-vidrio--${p.forma}`,
    `fc-vidrio--relleno-${p.relleno}`,
    p.grano && 'fc-vidrio--grano',
    p.sombra && 'fc-vidrio--sombra',
    p.clase,
  ]
    .filter(Boolean)
    .join(' ');
  return h(p.etiqueta, {
    id: p.id,
    class: clase,
    'aria-label': p.etiquetaAccesible,
    'aria-labelledby': p.tituladoPor,
    [RANURA]: true,
  });
}
