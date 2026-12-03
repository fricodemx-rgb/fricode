/**
 * Adaptador React: <Seccion>, <Rejilla>, <Bento>, <Dividido>.
 *
 * Renderizan la anatomía del núcleo y colocan children en la ranura (data-fc-ranura).
 *
 *   <Seccion tituladoPor="t-servicios">
 *     <h2 id="t-servicios">Servicios</h2>
 *     <Rejilla columnas={3}>…</Rejilla>
 *   </Seccion>
 */
import type { ReactNode, Ref } from 'react';
import { aReact } from '../../../nucleo/react';
import {
  describirBento,
  describirDividido,
  describirRejilla,
  describirSeccion,
  normalizarBento,
  normalizarDividido,
  normalizarRejilla,
  normalizarSeccion,
  type PropsBento,
  type PropsDividido,
  type PropsRejilla,
  type PropsSeccion,
} from '../core';

interface Base {
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}
export type SeccionProps = Partial<PropsSeccion> & Base;
export type RejillaProps = Partial<PropsRejilla> & Base;
export type BentoProps = Partial<PropsBento> & Base;
export type DivididoProps = Partial<PropsDividido> & Base;

const extras = (ref?: Ref<HTMLElement>) => (ref ? { ref } : undefined);

export function Seccion({ children, ref, ...p }: SeccionProps) {
  return aReact(describirSeccion(normalizarSeccion(p)), extras(ref), undefined, children);
}
export function Rejilla({ children, ref, ...p }: RejillaProps) {
  return aReact(describirRejilla(normalizarRejilla(p)), extras(ref), undefined, children);
}
export function Bento({ children, ref, ...p }: BentoProps) {
  return aReact(describirBento(normalizarBento(p)), extras(ref), undefined, children);
}
export function Dividido({ children, ref, ...p }: DivididoProps) {
  return aReact(describirDividido(normalizarDividido(p)), extras(ref), undefined, children);
}
