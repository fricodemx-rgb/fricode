/** Entrada del adaptador HTML: importa los estilos del núcleo y registra los cuatro elementos. */
import '../core';
import { registrarFcFormularios } from './fc-formulario';

export { FcFormulario, FcCampo, FcOpciones, FcInterruptor, expandir, registrarFcFormularios } from './fc-formulario';
export { conectarFormulario } from '../core';

registrarFcFormularios();
