/** Núcleo del fondo premium: estilos, definición y pausa fuera de pantalla. Sin dependencias. */
import './fondo.css';

export { CAPAS, INTENSIDADES, MASCARAS, PROPIEDADES, normalizarProps, propsDesdeAtributos, describirFondo } from './fondo';
export type { PropsFondo, Capa, Intensidad, Mascara } from './fondo';
export { vigilarVisibilidad } from './visibilidad';
