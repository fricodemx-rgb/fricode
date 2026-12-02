/**
 * Adaptador HTML: <fc-boton>.
 *
 * Web Component SIN shadow DOM (light DOM), para que herede los tokens --fc-* del
 * [data-estilo] ancestro y para que el botón real (<button>/<a>) quede en el DOM del
 * documento: formularios, lectores de pantalla y estilos globales funcionan igual que
 * con un botón nativo. Toda la anatomía y la validación vienen del núcleo.
 *
 *   <fc-boton variante="solido" magnetico>Reservar viaje</fc-boton>
 */
import { aDOM } from '../../../nucleo/vnodo';
import { describirBoton, normalizarProps, propsDesdeAtributos, aplicarMagnetico } from '../core';

const ATRIBUTOS = ['variante', 'icono', 'href', 'deshabilitado', 'magnetico', 'tipo', 'etiqueta', 'etiqueta-accesible'] as const;

export class FcBoton extends HTMLElement {
  static observedAttributes = [...ATRIBUTOS];
  #texto: string | null = null;
  #limpiar: (() => void) | null = null;

  /** El <button> o <a> real renderizado. */
  get control(): HTMLElement | null {
    return this.querySelector(':scope > .fc-boton');
  }

  connectedCallback() {
    // El texto inicial del elemento es la etiqueta (se lee una sola vez, antes de renderizar).
    this.#texto ??= (this.textContent ?? '').trim();
    this.#renderizar();
  }

  disconnectedCallback() {
    this.#limpiar?.();
    this.#limpiar = null;
  }

  attributeChangedCallback() {
    if (this.isConnected && this.#texto !== null) this.#renderizar();
  }

  #renderizar() {
    this.#limpiar?.();
    this.#limpiar = null;
    const props = normalizarProps(propsDesdeAtributos((n) => this.getAttribute(n), this.#texto ?? ''));
    const nodo = aDOM(describirBoton(props)) as HTMLElement;
    // Un <a aria-disabled> sigue recibiendo clics (un <button disabled> no): se bloquean aquí para que
    // ningún listener del proyecto se ejecute sobre un control deshabilitado.
    if (props.deshabilitado) nodo.addEventListener('click', bloquearClic);
    this.replaceChildren(nodo);
    if (props.magnetico > 0 && !props.deshabilitado) this.#limpiar = aplicarMagnetico(nodo);
  }
}

function bloquearClic(ev: Event) {
  ev.preventDefault();
  ev.stopImmediatePropagation();
}

/** Registra el elemento (idempotente). */
export function registrarFcBoton(nombre = 'fc-boton') {
  if (!customElements.get(nombre)) customElements.define(nombre, class extends FcBoton {});
}

declare global {
  interface HTMLElementTagNameMap {
    'fc-boton': FcBoton;
  }
}
