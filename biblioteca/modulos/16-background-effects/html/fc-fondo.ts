/**
 * Adaptador HTML: <fc-fondo>.
 *
 * Web Component sin shadow DOM, para que herede los tokens --fc-* del [data-estilo] ancestro.
 * Se coloca dentro de la sección que lo lleva; esa sección necesita la clase fc-fondo-contenedor
 * (o position: relative + isolation: isolate).
 *
 *   <section class="fc-fondo-contenedor" data-estilo="fricode">
 *     <fc-fondo capas="rejilla halo haz aurora"></fc-fondo>
 *     …contenido…
 *   </section>
 */
import { aDOM } from '../../../nucleo/vnodo';
import { describirFondo, normalizarProps, propsDesdeAtributos, vigilarVisibilidad } from '../core';

const ATRIBUTOS = ['capas', 'intensidad', 'mascara', 'animado'] as const;

export class FcFondo extends HTMLElement {
  static observedAttributes = [...ATRIBUTOS];
  #limpiar: (() => void) | null = null;

  /** El <div class="fc-fondo"> renderizado. */
  get fondo(): HTMLElement | null {
    return this.querySelector(':scope > .fc-fondo');
  }

  connectedCallback() {
    this.#renderizar();
  }

  disconnectedCallback() {
    this.#limpiar?.();
    this.#limpiar = null;
  }

  attributeChangedCallback() {
    if (this.isConnected) this.#renderizar();
  }

  #renderizar() {
    this.#limpiar?.();
    const nodo = aDOM(describirFondo(normalizarProps(propsDesdeAtributos((n) => this.getAttribute(n))))) as HTMLElement;
    this.replaceChildren(nodo);
    this.#limpiar = vigilarVisibilidad(nodo);
  }
}

/** Registra el elemento (idempotente). */
export function registrarFcFondo(nombre = 'fc-fondo') {
  if (!customElements.get(nombre)) customElements.define(nombre, class extends FcFondo {});
}

declare global {
  interface HTMLElementTagNameMap {
    'fc-fondo': FcFondo;
  }
}
