/** Núcleo de los layouts responsivos: estilos y definición de Sección, Rejilla, Bento y Dividido. Sin dependencias. */
import './layout.css';

export {
  RANURA,
  ETIQUETAS_SECCION,
  ANCHOS_SECCION,
  ALTOS_SECCION,
  ETIQUETAS_LISTA,
  PROPORCIONES,
  ALINEACIONES,
  MINIMOS,
  FILAS,
  TAMANOS_BENTO,
  PROPIEDADES,
  DESCRIPTORES,
  normalizarSeccion,
  normalizarRejilla,
  normalizarBento,
  normalizarDividido,
  propsDesdeAtributos,
  describirSeccion,
  describirRejilla,
  describirBento,
  describirDividido,
} from './layout';
export type { PropsComunes, PropsSeccion, PropsRejilla, PropsBento, PropsDividido, TipoLayout } from './layout';
