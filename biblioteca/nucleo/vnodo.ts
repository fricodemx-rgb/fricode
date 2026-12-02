/**
 * Representación neutral de la anatomía de un componente.
 *
 * Cada componente describe su estructura UNA sola vez como un árbol de VNodo.
 * Los adaptadores lo convierten: `aDOM` (HTML independiente / Web Components) y
 * `aReact` (nucleo/react.ts). Así el marcado, las clases y los atributos ARIA
 * nunca se duplican entre implementaciones.
 */

export type ValorAtributo = string | number | boolean | undefined | null;
export type Atributos = Record<string, ValorAtributo>;
export type Hijo = VNodo | string;

export interface VNodo {
  tag: string;
  attrs: Atributos;
  hijos: Hijo[];
}

const SVG_NS = 'http://www.w3.org/2000/svg';
const TAGS_SVG = new Set(['svg', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'g']);

/** Crea un VNodo. Los hijos `false`/`null`/`undefined` se descartan (útil para condicionales). */
export function h(tag: string, attrs: Atributos = {}, ...hijos: (Hijo | false | null | undefined)[]): VNodo {
  return { tag, attrs, hijos: hijos.filter((x): x is Hijo => x !== false && x !== null && x !== undefined) };
}

/**
 * Normaliza un valor de atributo a su forma en el DOM:
 * `true` → '' (atributo booleano presente) · `false`/`null`/`undefined` → ausente.
 */
export function valorDOM(v: ValorAtributo): string | null {
  if (v === true) return '';
  if (v === false || v === null || v === undefined) return null;
  return String(v);
}

/** Renderiza un VNodo a nodos reales del DOM. */
export function aDOM(n: Hijo): Node {
  if (typeof n === 'string') return document.createTextNode(n);
  const el = TAGS_SVG.has(n.tag) ? document.createElementNS(SVG_NS, n.tag) : document.createElement(n.tag);
  for (const [k, v] of Object.entries(n.attrs)) {
    const valor = valorDOM(v);
    if (valor !== null) el.setAttribute(k, valor);
  }
  for (const hijo of n.hijos) el.appendChild(aDOM(hijo));
  return el;
}
