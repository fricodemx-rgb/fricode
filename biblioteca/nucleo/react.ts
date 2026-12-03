/**
 * Adaptador VNodo → React. Es el único punto donde la biblioteca conoce React;
 * los componentes nunca escriben JSX de su anatomía: la toman del núcleo.
 */
import { createElement, type ReactElement, type ReactNode } from 'react';
import { valorDOM, type Hijo } from './vnodo';

/** Atributos HTML/SVG cuyo nombre difiere en React. */
const RENOMBRAR: Record<string, string> = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  viewbox: 'viewBox',
};
const BOOLEANOS = new Set(['disabled', 'hidden', 'required', 'checked', 'readOnly', 'multiple', 'open']);

const nombreReact = (k: string) => {
  if (RENOMBRAR[k]) return RENOMBRAR[k];
  if (k.startsWith('aria-') || k.startsWith('data-')) return k;
  // stroke-width → strokeWidth, stroke-linecap → strokeLinecap…
  return k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
};

/** Atributo que marca, en la anatomía del núcleo, dónde va el contenido del usuario (componentes contenedores). */
export const RANURA = 'data-fc-ranura';

/**
 * Convierte un VNodo en elemento React.
 * `extrasRaiz` se mezcla solo en el nodo raíz (ref, manejadores de eventos).
 * `ranura`: contenido (children) que se inserta en el nodo marcado con data-fc-ranura.
 */
export function aReact(n: Hijo, extrasRaiz?: Record<string, unknown>, key?: string | number, ranura?: ReactNode): ReactNode {
  if (typeof n === 'string') return n;
  const props: Record<string, unknown> = key === undefined ? {} : { key };
  for (const [k, v] of Object.entries(n.attrs)) {
    const valor = valorDOM(v);
    if (valor === null) continue;
    const nombre = nombreReact(k);
    props[nombre] = BOOLEANOS.has(nombre) ? true : valor;
  }
  if (extrasRaiz) Object.assign(props, extrasRaiz);
  const hijos = n.hijos.map((h, i) => aReact(h, undefined, i, ranura));
  if (ranura !== undefined && valorDOM(n.attrs[RANURA]) !== null) hijos.push(ranura);
  return createElement(n.tag, props, ...hijos) as ReactElement;
}
