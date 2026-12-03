/**
 * Adaptador React: <Formulario>, <Campo>, <Opciones>, <Interruptor>.
 *
 * Renderizan la anatomía del núcleo. Los controles son NO controlados (valor inicial con `valor`,
 * lectura con FormData en onSubmit): así el marcado es idéntico al del adaptador HTML y la validación
 * nativa funciona igual. <Formulario> conecta el comportamiento de validación en un efecto;
 * su onSubmit solo se llama cuando todos los campos son válidos.
 *
 *   <Formulario tituladoPor="t-contacto" onSubmit={(e) => { e.preventDefault(); enviar(new FormData(e.currentTarget)); }}>
 *     <Campo nombre="correo" etiqueta="Correo" tipo="correo" requerido />
 *     <Opciones nombre="nivel" etiqueta="Nivel" opciones={[{ valor: 'inicial', texto: 'Inicial' }]} />
 *     <Boton tipo="submit" etiqueta="Enviar" />
 *   </Formulario>
 */
import { useCallback, useEffect, useRef, type FormEventHandler, type ReactNode, type Ref } from 'react';
import { aReact } from '../../../nucleo/react';
import { noControlado } from './noControlado';
import {
  conectarFormulario,
  describirCampo,
  describirFormulario,
  describirInterruptor,
  describirOpciones,
  normalizarCampo,
  normalizarFormulario,
  normalizarInterruptor,
  normalizarOpciones,
  type PropsCampo,
  type PropsFormulario,
  type PropsInterruptor,
  type PropsOpciones,
} from '../core';

export type FormularioProps = Partial<PropsFormulario> & {
  children?: ReactNode;
  ref?: Ref<HTMLFormElement>;
  onSubmit?: FormEventHandler<HTMLFormElement>;
};
type Requeridos = 'nombre' | 'etiqueta';
export type CampoProps = Partial<Omit<PropsCampo, Requeridos>> & Pick<PropsCampo, Requeridos> & { ref?: Ref<HTMLDivElement> };
export type OpcionesProps = Partial<Omit<PropsOpciones, Requeridos | 'opciones'>> & Pick<PropsOpciones, Requeridos | 'opciones'> & { ref?: Ref<HTMLFieldSetElement> };
export type InterruptorProps = Partial<Omit<PropsInterruptor, Requeridos>> & Pick<PropsInterruptor, Requeridos> & { ref?: Ref<HTMLDivElement> };

export function Formulario({ children, ref, onSubmit, ...p }: FormularioProps) {
  const interno = useRef<HTMLFormElement | null>(null);
  useEffect(() => (interno.current ? conectarFormulario(interno.current) : undefined), []);
  const unir = useCallback(
    (n: HTMLFormElement | null) => {
      interno.current = n;
      if (typeof ref === 'function') ref(n);
      else if (ref) (ref as { current: HTMLFormElement | null }).current = n;
    },
    [ref],
  );
  return aReact(describirFormulario(normalizarFormulario(p)), { ref: unir, onSubmit }, undefined, children, noControlado);
}

const extras = (ref?: unknown) => (ref ? { ref } : undefined);

export function Campo({ ref, ...p }: CampoProps) {
  return aReact(describirCampo(normalizarCampo(p)), extras(ref), undefined, undefined, noControlado);
}
export function Opciones({ ref, ...p }: OpcionesProps) {
  return aReact(describirOpciones(normalizarOpciones(p)), extras(ref), undefined, undefined, noControlado);
}
export function Interruptor({ ref, ...p }: InterruptorProps) {
  return aReact(describirInterruptor(normalizarInterruptor(p)), extras(ref), undefined, undefined, noControlado);
}
