/**
 * Adaptador React: <Fondo>.
 *
 * Renderiza la anatomía del núcleo (describirFondo) y vigila su visibilidad con el mismo
 * IntersectionObserver compartido que el adaptador HTML.
 *
 *   <section className="fc-fondo-contenedor" data-estilo="fricode">
 *     <Fondo capas={['rejilla', 'halo', 'haz', 'aurora']} />
 *     …
 *   </section>
 */
import { useCallback, useEffect, useRef, type Ref } from 'react';
import { aReact } from '../../../nucleo/react';
import { describirFondo, normalizarProps, vigilarVisibilidad, type Capa, type PropsFondo } from '../core';

export interface FondoProps extends Partial<Omit<PropsFondo, 'capas'>> {
  capas?: Capa[] | string;
  ref?: Ref<HTMLElement>;
}

export function Fondo({ ref, ...resto }: FondoProps) {
  const props = normalizarProps(resto);
  const interno = useRef<HTMLElement | null>(null);

  const unirRefs = useCallback(
    (el: HTMLElement | null) => {
      interno.current = el;
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as { current: HTMLElement | null }).current = el;
    },
    [ref],
  );

  useEffect(() => {
    if (!interno.current) return;
    return vigilarVisibilidad(interno.current);
  }, []);

  return aReact(describirFondo(props), { ref: unirRefs });
}
