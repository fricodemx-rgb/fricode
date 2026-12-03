/** Entrada del adaptador HTML: importa los estilos del núcleo y registra <fc-vidrio>. */
import '../core';
import { registrarFcVidrio } from './fc-vidrio';

export { FcVidrio, expandir, registrarFcVidrio } from './fc-vidrio';

registrarFcVidrio();
