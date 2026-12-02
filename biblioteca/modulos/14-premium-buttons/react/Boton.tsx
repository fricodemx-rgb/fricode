/**
 * Adaptador React: <Boton>.
 *
 * No contiene marcado propio: renderiza la anatomía del núcleo (describirBoton) con
 * nucleo/react.ts y aplica el mismo comportamiento magnético del núcleo en un efecto.
 *
 *   <Boton variante="solido" etiqueta="Reservar viaje" magnetico={0.3} onClick={…} />
 */
import { useCallback, useEffect, useRef, type MouseEventHandler, type Ref } from 'react';
import { aReact } from '../../../nucleo/react';
import { describirBoton, normalizarProps, aplicarMagnetico, type PropsBoton } from '../core';

export interface BotonProps extends Partial<Omit<PropsBoton, 'etiqueta'>> {
  etiqueta: string;
  onClick?: MouseEventHandler<HTMLElement>;
  ref?: Ref<HTMLElement>;
}

export function Boton({ onClick, ref, ...resto }: BotonProps) {
  const props = normalizarProps(resto);
  const interno = useRef<HTMLElement | null>(null);

  // Une la ref interna (para el efecto) con la ref del consumidor.
  const unirRefs = useCallback(
    (el: HTMLElement | null) => {
      interno.current = el;
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as { current: HTMLElement | null }).current = el;
    },
    [ref],
  );

  const activo = props.magnetico > 0 && !props.deshabilitado;
  useEffect(() => {
    if (!activo || !interno.current) return;
    return aplicarMagnetico(interno.current);
  }, [activo]);

  // Un <a aria-disabled> sigue recibiendo clics (un <button disabled> no): en deshabilitado no se llama a onClick.
  const alClic: MouseEventHandler<HTMLElement> | undefined = props.deshabilitado
    ? (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      }
    : onClick;

  return aReact(describirBoton(props), { ref: unirRefs, onClick: alClic });
}
