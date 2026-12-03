/**
 * Adaptador HTML: <fc-seccion>, <fc-rejilla>, <fc-bento>, <fc-dividido>.
 *
 * Elementos que SE EXPANDEN UNA VEZ: al conectarse construyen la anatomía del núcleo, mueven su
 * contenido a la ranura (data-fc-ranura) y se reemplazan por ella. La página queda con HTML semántico
 * normal (section, ul, div), idéntico al del adaptador React, sin JS en marcha ni envolturas que
 * rompan la rejilla del padre. Cambiar atributos después no tiene efecto: se cambian las clases del
 * elemento resultante (ver README §7).
 *
 *   <fc-seccion titulado-por="t-servicios">
 *     <h2 id="t-servicios">Servicios</h2>
 *     <fc-rejilla columnas="3"> … </fc-rejilla>
 *   </fc-seccion>
 */
import { aDOM } from '../../../nucleo/vnodo';
import { DESCRIPTORES, RANURA, propsDesdeAtributos, type TipoLayout } from '../core';

/** Expande un elemento <fc-…> en su marcado final. Devuelve el elemento resultante. */
export function expandir(host: HTMLElement, tipo: TipoLayout): HTMLElement | null {
  if (!host.isConnected || !host.parentNode) return null;
  const d = DESCRIPTORES[tipo];
  const props = (d.normalizar as (p: Record<string, unknown>) => never)(propsDesdeAtributos(tipo, (n) => host.getAttribute(n)));
  const el = aDOM((d.describir as (p: never) => Parameters<typeof aDOM>[0])(props)) as HTMLElement;
  const ranura = el.hasAttribute(RANURA) ? el : (el.querySelector(`[${RANURA}]`) as HTMLElement);
  ranura.append(...host.childNodes);
  host.replaceWith(el);
  return el;
}

const clase = (tipo: TipoLayout) =>
  class extends HTMLElement {
    connectedCallback() {
      expandir(this, tipo);
    }
  };

export const FcSeccion = clase('seccion');
export const FcRejilla = clase('rejilla');
export const FcBento = clase('bento');
export const FcDividido = clase('dividido');

/** Registra los cuatro elementos (idempotente). */
export function registrarFcLayouts() {
  const pares: [string, CustomElementConstructor][] = [
    ['fc-seccion', FcSeccion],
    ['fc-rejilla', FcRejilla],
    ['fc-bento', FcBento],
    ['fc-dividido', FcDividido],
  ];
  for (const [nombre, c] of pares) if (!customElements.get(nombre)) customElements.define(nombre, class extends c {});
}
