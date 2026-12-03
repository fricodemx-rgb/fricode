/**
 * Fondo premium — definición única (props, validación y anatomía).
 * Los adaptadores HTML (<fc-fondo>) y React (<Fondo>) consumen exactamente estas funciones.
 *
 * Es decorativo: va detrás del contenido, con aria-hidden y sin eventos de puntero.
 */
import { h, type VNodo } from '../../../nucleo/vnodo';

/** Capas en el orden en que se apilan (de atrás hacia delante). */
export const CAPAS = ['aurora', 'halo', 'rejilla', 'puntos', 'haz', 'grano'] as const;
export const INTENSIDADES = ['sutil', 'media', 'alta'] as const;
export const MASCARAS = ['radial', 'superior', 'ninguna'] as const;

export type Capa = (typeof CAPAS)[number];
export type Intensidad = (typeof INTENSIDADES)[number];
export type Mascara = (typeof MASCARAS)[number];

export interface PropsFondo {
  /** Capas activas. Se apilan siempre en el orden de CAPAS, sin importar el orden recibido. */
  capas: Capa[];
  intensidad: Intensidad;
  /** Máscara de la rejilla y los puntos: se desvanecen hacia los bordes. */
  mascara: Mascara;
  /** Movimiento ambiental. Con prefers-reduced-motion se detiene siempre. */
  animado: boolean;
}

export const PROPIEDADES = {
  capas: { tipo: 'lista', valores: CAPAS, defecto: 'aurora grano', atributo: 'capas', descripcion: 'Capas separadas por espacios; se apilan en orden fijo.' },
  intensidad: { tipo: 'enum', valores: INTENSIDADES, defecto: 'media', atributo: 'intensidad', descripcion: 'Cuánto se notan las capas.' },
  mascara: { tipo: 'enum', valores: MASCARAS, defecto: 'radial', atributo: 'mascara', descripcion: 'Desvanecido de rejilla y puntos hacia los bordes.' },
  animado: { tipo: 'boolean', defecto: true, atributo: 'animado', descripcion: 'Movimiento ambiental; "false" lo apaga. Se detiene con movimiento reducido y fuera de pantalla.' },
} as const;

const CAPAS_DEFECTO: Capa[] = ['aurora', 'grano'];
const incluye = <T extends string>(lista: readonly T[], v: unknown): v is T => typeof v === 'string' && (lista as readonly string[]).includes(v);

/** Aplica valores por defecto y valida. Lo inválido cae al defecto con un aviso; nunca rompe la página. */
export function normalizarProps(p: Partial<Omit<PropsFondo, 'capas'>> & { capas?: Capa[] | string }): PropsFondo {
  const avisar = (campo: string, valor: unknown) => console.warn(`[fc-fondo] Valor inválido para "${campo}": ${JSON.stringify(valor)}. Se ignora.`);

  let capas = CAPAS_DEFECTO;
  if (p.capas !== undefined) {
    const lista = typeof p.capas === 'string' ? p.capas.split(/[\s,]+/).filter(Boolean) : p.capas;
    const validas = new Set<Capa>();
    for (const c of lista) incluye(CAPAS, c) ? validas.add(c) : avisar('capas', c);
    capas = CAPAS.filter((c) => validas.has(c));
  }

  let intensidad: Intensidad = 'media';
  if (p.intensidad !== undefined) incluye(INTENSIDADES, p.intensidad) ? (intensidad = p.intensidad) : avisar('intensidad', p.intensidad);

  let mascara: Mascara = 'radial';
  if (p.mascara !== undefined) incluye(MASCARAS, p.mascara) ? (mascara = p.mascara) : avisar('mascara', p.mascara);

  return { capas, intensidad, mascara, animado: p.animado === undefined ? true : Boolean(p.animado) };
}

/** Lee las props desde atributos HTML (adaptador <fc-fondo>). */
export function propsDesdeAtributos(leer: (nombre: string) => string | null): Partial<Omit<PropsFondo, 'capas'>> & { capas?: string } {
  const animado = leer('animado');
  return {
    capas: leer('capas') ?? undefined,
    intensidad: (leer('intensidad') ?? undefined) as Intensidad | undefined,
    mascara: (leer('mascara') ?? undefined) as Mascara | undefined,
    animado: animado === null ? undefined : animado !== 'false',
  };
}

/** Anatomía del fondo. Única fuente de marcado para todos los adaptadores. */
export function describirFondo(p: PropsFondo): VNodo {
  const capa = (c: Capa) => {
    const clase = `fc-fondo__capa fc-fondo__capa--${c}`;
    // La aurora son dos manchas con ritmos distintos (24 s y 31 s): nunca se repite igual.
    if (c === 'aurora') return h('span', { class: clase }, h('span', { class: 'fc-fondo__mancha' }), h('span', { class: 'fc-fondo__mancha' }));
    // El halo lleva una línea de luz horizontal debajo, como un horizonte.
    if (c === 'halo') return h('span', { class: clase }, h('span', { class: 'fc-fondo__linea' }));
    return h('span', { class: clase });
  };
  return h(
    'div',
    {
      class: `fc-fondo fc-fondo--${p.intensidad} fc-fondo--mascara-${p.mascara}`,
      'aria-hidden': 'true',
      'data-animado': p.animado ? 'true' : 'false',
    },
    ...p.capas.map(capa),
  );
}
