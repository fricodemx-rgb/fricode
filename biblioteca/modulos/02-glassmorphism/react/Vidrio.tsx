/**
 * Adaptador React: <Vidrio>.
 *
 * Renderiza la anatomía del núcleo y coloca children en la ranura (data-fc-ranura).
 *
 *   <Vidrio etiqueta="aside" tono="claro" grano sombra tituladoPor="t-reserva">
 *     <h2 id="t-reserva">Reserva</h2> …
 *   </Vidrio>
 */
import type { ReactNode, Ref } from 'react';
import { aReact } from '../../../nucleo/react';
import { describirVidrio, normalizarVidrio, type PropsVidrio } from '../core';

export type VidrioProps = Partial<PropsVidrio> & { children?: ReactNode; ref?: Ref<HTMLElement> };

export function Vidrio({ children, ref, ...p }: VidrioProps) {
  return aReact(describirVidrio(normalizarVidrio(p)), ref ? { ref } : undefined, undefined, children);
}
