/** Entrada del adaptador HTML: importa los estilos del núcleo y registra <fc-fondo>. */
import '../core';
import { registrarFcFondo } from './fc-fondo';

export { FcFondo, registrarFcFondo } from './fc-fondo';

registrarFcFondo();
