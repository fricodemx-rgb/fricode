/**
 * Ajuste de aReact para formularios. En el DOM, los atributos value/checked/selected y el texto de un
 * <textarea> son el valor INICIAL de un control. En React eso se escribe defaultValue/defaultChecked
 * (control no controlado); con value/checked React lo trataría como controlado y advertiría que falta
 * onChange. Así los dos adaptadores producen exactamente el mismo DOM.
 * También pone el nombre React de los atributos de formulario que el núcleo común no traduce
 * (se quedan aquí para que los módulos sin formularios no paguen su peso).
 */
import type { VNodo } from '../../../nucleo/vnodo';
import { valorDOM } from '../../../nucleo/vnodo';
import type { AjusteReact } from '../../../nucleo/react';

const NOMBRES: Record<string, string> = { minlength: 'minLength', autocomplete: 'autoComplete', inputmode: 'inputMode', novalidate: 'noValidate' };

export const noControlado: AjusteReact = (n: VNodo, props) => {
  // Renombrar conservando el ORDEN de los atributos (React los escribe en ese orden: prueba de paridad).
  if (Object.keys(props).some((k) => k in NOMBRES)) {
    const entradas = Object.entries(props).map(([k, v]) => [NOMBRES[k] ?? k, k === 'novalidate' ? true : v] as const);
    for (const k of Object.keys(props)) delete props[k];
    for (const [k, v] of entradas) props[k] = v;
  }
  if (n.tag === 'input' || n.tag === 'textarea') {
    if ('value' in props) {
      props.defaultValue = props.value;
      delete props.value;
    }
    if ('checked' in props) {
      props.defaultChecked = true;
      delete props.checked;
    }
    if (n.tag === 'textarea') {
      props.defaultValue = n.hijos.filter((x): x is string => typeof x === 'string').join('');
      return true; // el texto ya va en defaultValue: sin hijos
    }
  } else if (n.tag === 'option') {
    delete props.selected;
  } else if (n.tag === 'select') {
    const elegida = n.hijos.find((x): x is VNodo => typeof x !== 'string' && x.tag === 'option' && valorDOM(x.attrs.selected) !== null);
    if (elegida) props.defaultValue = String(elegida.attrs.value ?? '');
  }
};
