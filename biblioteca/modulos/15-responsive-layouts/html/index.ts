/** Entrada del adaptador HTML: importa los estilos del núcleo y registra los cuatro elementos. */
import '../core';
import { registrarFcLayouts } from './fc-layout';

export { FcSeccion, FcRejilla, FcBento, FcDividido, expandir, registrarFcLayouts } from './fc-layout';

registrarFcLayouts();
