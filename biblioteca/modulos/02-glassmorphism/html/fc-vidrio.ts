/**
 * Adaptador HTML: <fc-vidrio>.
 *
 * Elemento que SE EXPANDE UNA VEZ: al conectarse construye la anatomía del núcleo, mueve su contenido
 * a ella y se reemplaza. La página queda con HTML semántico normal (div, nav, aside…), idéntico al del
 * adaptador React, sin JS en marcha. Cambiar atributos después no tiene efecto: se cambian las clases
 * del elemento resultante (ver README §7).
 *
 *   <fc-vidrio etiqueta="nav" tono="oscuro" forma="pildora" relleno="compacto" etiqueta-accesible="Principal">
 *     <a href="#inicio">Inicio</a> …
 *   </fc-vidrio>
 */
import { aDOM } from '../../../nucleo/vnodo';
import { RANURA, describirVidrio, normalizarVidrio, propsDesdeAtributos } from '../core';

/** Expande un <fc-vidrio> en su marcado final. Devuelve el elemento resultante. */
export function expandir(host: HTMLElement): HTMLElement | null {
  if (!host.isConnected || !host.parentNode) return null;
  const el = aDOM(describirVidrio(normalizarVidrio(propsDesdeAtributos((n) => host.getAttribute(n))))) as HTMLElement;
  const ranura = el.hasAttribute(RANURA) ? el : (el.querySelector(`[${RANURA}]`) as HTMLElement);
  ranura.append(...host.childNodes);
  host.replaceWith(el);
  return el;
}

export class FcVidrio extends HTMLElement {
  connectedCallback() {
    expandir(this);
  }
}

/** Registra <fc-vidrio> (idempotente). */
export function registrarFcVidrio() {
  if (!customElements.get('fc-vidrio')) customElements.define('fc-vidrio', class extends FcVidrio {});
}
