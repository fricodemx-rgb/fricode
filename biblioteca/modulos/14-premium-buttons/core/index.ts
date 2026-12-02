/** Núcleo del botón premium: estilos, definición y comportamiento. Sin dependencias. */
import './boton.css';

export { VARIANTES, ICONOS, TIPOS, PROPIEDADES, normalizarProps, propsDesdeAtributos, describirBoton } from './boton';
export type { PropsBoton, Variante, Icono, TipoBoton } from './boton';
export { aplicarMagnetico, iniciarMagnetico } from './magnetico';
export type { OpcionesMagnetico } from './magnetico';
