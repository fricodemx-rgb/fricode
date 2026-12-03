/** Núcleo de los formularios: estilos, definición de Formulario, Campo, Opciones e Interruptor y su comportamiento. Sin dependencias. */
import './formulario.css';

export {
  RANURA,
  TIPOS_CAMPO,
  VARIANTES,
  TIPOS_OPCIONES,
  METODOS,
  PROPIEDADES,
  DESCRIPTORES,
  normalizarFormulario,
  normalizarCampo,
  normalizarOpciones,
  normalizarInterruptor,
  propsDesdeAtributos,
  describirFormulario,
  describirCampo,
  describirOpciones,
  describirInterruptor,
} from './formulario';
export type { Opcion, PropsFormulario, PropsCampo, PropsOpciones, PropsInterruptor, TipoFormulario } from './formulario';
export { conectarFormulario, validarCampo, mensajeDe } from './validacion';
