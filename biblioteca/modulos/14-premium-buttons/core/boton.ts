/**
 * Botón premium — definición única (props, validación y anatomía).
 * Los adaptadores HTML (<fc-boton>) y React (<Boton>) consumen exactamente estas funciones.
 */
import { h, type VNodo } from '../../../nucleo/vnodo';

export const VARIANTES = ['solido', 'fantasma', 'enlace', 'orbita'] as const;
export const ICONOS = ['ninguno', 'flecha', 'abajo', 'reproducir'] as const;
export const TIPOS = ['button', 'submit', 'reset'] as const;

export type Variante = (typeof VARIANTES)[number];
export type Icono = (typeof ICONOS)[number];
export type TipoBoton = (typeof TIPOS)[number];

export interface PropsBoton {
  /** Texto visible del botón. */
  etiqueta: string;
  variante: Variante;
  /** Icono. Por defecto: 'flecha' en enlace y órbita, 'ninguno' en el resto. */
  icono: Icono;
  /** Si se indica, se renderiza un <a>; si no, un <button>. */
  href?: string;
  deshabilitado: boolean;
  /** Fuerza del efecto magnético (0 = apagado, máximo 1). */
  magnetico: number;
  /** Atributo type del <button>. */
  tipo: TipoBoton;
  /** Nombre accesible alternativo (aria-label) cuando el texto visible no basta. */
  etiquetaAccesible?: string;
}

/**
 * Esquema público de propiedades: fuente de verdad para la validación, la documentación,
 * el contrato de versión (api.json) y los atributos del elemento HTML.
 */
export const PROPIEDADES = {
  etiqueta: { tipo: 'string', requerido: true, atributo: '(contenido de texto) o etiqueta', descripcion: 'Texto visible.' },
  variante: { tipo: 'enum', valores: VARIANTES, defecto: 'solido', atributo: 'variante', descripcion: 'Estilo visual del botón.' },
  icono: { tipo: 'enum', valores: ICONOS, defecto: 'según variante', atributo: 'icono', descripcion: 'Icono al final (o dentro del círculo en órbita).' },
  href: { tipo: 'string', atributo: 'href', descripcion: 'Convierte el botón en enlace <a>.' },
  deshabilitado: { tipo: 'boolean', defecto: false, atributo: 'deshabilitado', descripcion: 'Estado deshabilitado (disabled o aria-disabled).' },
  magnetico: { tipo: 'number', min: 0, max: 1, defecto: 0, atributo: 'magnetico', descripcion: 'Fuerza del efecto magnético; 0 lo apaga.' },
  tipo: { tipo: 'enum', valores: TIPOS, defecto: 'button', atributo: 'tipo', descripcion: 'type del <button> (sin efecto con href).' },
  etiquetaAccesible: { tipo: 'string', atributo: 'etiqueta-accesible', descripcion: 'aria-label alternativo.' },
} as const;

const incluye = <T extends string>(lista: readonly T[], v: unknown): v is T => typeof v === 'string' && (lista as readonly string[]).includes(v);

/** Aplica valores por defecto y valida. Valores inválidos caen al defecto con un aviso en consola (nunca rompen la página). */
export function normalizarProps(p: Partial<PropsBoton> & { etiqueta?: string }): PropsBoton {
  const avisar = (campo: string, valor: unknown) => console.warn(`[fc-boton] Valor inválido para "${campo}": ${JSON.stringify(valor)}. Se usa el valor por defecto.`);

  let variante: Variante = 'solido';
  if (p.variante !== undefined) incluye(VARIANTES, p.variante) ? (variante = p.variante) : avisar('variante', p.variante);

  let icono: Icono = variante === 'enlace' || variante === 'orbita' ? 'flecha' : 'ninguno';
  if (p.icono !== undefined) incluye(ICONOS, p.icono) ? (icono = p.icono) : avisar('icono', p.icono);

  let tipo: TipoBoton = 'button';
  if (p.tipo !== undefined) incluye(TIPOS, p.tipo) ? (tipo = p.tipo) : avisar('tipo', p.tipo);

  let magnetico = 0;
  if (p.magnetico !== undefined) {
    const n = Number(p.magnetico);
    Number.isFinite(n) ? (magnetico = Math.min(1, Math.max(0, n))) : avisar('magnetico', p.magnetico);
  }

  const etiqueta = (p.etiqueta ?? '').trim();
  if (!etiqueta && !p.etiquetaAccesible) console.warn('[fc-boton] Botón sin etiqueta ni etiquetaAccesible: no tendrá nombre accesible.');

  return {
    etiqueta,
    variante,
    icono,
    href: p.href || undefined,
    deshabilitado: Boolean(p.deshabilitado),
    magnetico,
    tipo,
    etiquetaAccesible: p.etiquetaAccesible || undefined,
  };
}

/** Lee las props desde atributos HTML (adaptador <fc-boton>). */
export function propsDesdeAtributos(leer: (nombre: string) => string | null, textoPorDefecto: string): Partial<PropsBoton> {
  const v = (n: string) => leer(n) ?? undefined;
  const deshabilitado = leer('deshabilitado');
  return {
    etiqueta: v('etiqueta') ?? textoPorDefecto,
    variante: v('variante') as Variante | undefined,
    icono: v('icono') as Icono | undefined,
    href: v('href'),
    deshabilitado: deshabilitado !== null && deshabilitado !== 'false',
    magnetico: leer('magnetico') === null ? undefined : leer('magnetico') === '' ? 0.3 : Number(leer('magnetico')),
    tipo: v('tipo') as TipoBoton | undefined,
    etiquetaAccesible: v('etiqueta-accesible'),
  };
}

const TRAZOS: Record<Exclude<Icono, 'ninguno'>, VNodo> = {
  flecha: h('path', { d: 'M5 12h14M13 6l6 6-6 6' }),
  abajo: h('path', { d: 'M12 4v14M6 12l6 6 6-6' }),
  reproducir: h('path', { d: 'M9 7l8 5-8 5z', fill: 'currentColor', stroke: 'none' }),
};

function icono(nombre: Icono): VNodo | null {
  if (nombre === 'ninguno') return null;
  return h(
    'svg',
    { class: 'fc-boton__icono', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' },
    TRAZOS[nombre],
  );
}

/** Anatomía del botón. Única fuente de marcado para todos los adaptadores. */
export function describirBoton(p: PropsBoton): VNodo {
  const esEnlace = Boolean(p.href);
  const roll = p.variante === 'solido' || p.variante === 'fantasma';
  const etiqueta = h('span', { class: 'fc-boton__label' }, h('span', roll ? { 'data-text': p.etiqueta } : {}, p.etiqueta));

  const attrs = {
    class: `fc-boton fc-boton--${p.variante}`,
    ...(esEnlace
      ? { href: p.deshabilitado ? undefined : p.href, 'aria-disabled': p.deshabilitado ? 'true' : undefined, role: p.deshabilitado ? 'link' : undefined }
      : { type: p.tipo, disabled: p.deshabilitado }),
    'aria-label': p.etiquetaAccesible,
    'data-magnetico': p.magnetico > 0 && !p.deshabilitado ? p.magnetico : undefined,
  };

  if (p.variante === 'orbita') {
    // El círculo lleva el icono dos veces: el de reposo y una copia invertida dentro de un disco que se revela
    // con clip-path. Disco e icono invertido aparecen juntos en cada frame, con cualquier curva de easing.
    return h(
      esEnlace ? 'a' : 'button',
      attrs,
      h('span', { class: 'fc-boton__circulo' }, icono(p.icono), h('span', { class: 'fc-boton__revelado', 'aria-hidden': 'true' }, icono(p.icono))),
      etiqueta,
    );
  }
  return h(esEnlace ? 'a' : 'button', attrs, etiqueta, icono(p.icono));
}
