/** Demo con el adaptador HTML: cada formulario se arma con <fc-formulario>, <fc-campo>, <fc-opciones> y <fc-interruptor> (solo atributos públicos). */
import '../html';
import '../../14-premium-buttons/html';
import { iniciarRegistro } from '../../../nucleo/registro';
import { PANELES, conId, type Pieza } from './datos';

iniciarRegistro();

type Attrs = Record<string, string | boolean | undefined>;
function el(tag: string, attrs: Attrs = {}, ...hijos: (Node | string)[]) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== false) e.setAttribute(k, v === true ? '' : v);
  e.append(...hijos);
  return e;
}
const opcion = (o: { valor: string; texto: string; seleccionada?: boolean }) => el('option', { value: o.valor, selected: o.seleccionada }, o.texto);

/** Traduce las props de la demo a atributos HTML públicos (los mismos nombres que documenta el README). */
function pieza(slug: string, x: Pieza): HTMLElement {
  const p = conId(slug, x.props) as Record<string, unknown>;
  const s = (k: string) => (p[k] === undefined ? undefined : String(p[k]));
  const comunes: Attrs = {
    id: s('id'),
    nombre: s('nombre'),
    etiqueta: s('etiqueta'),
    ayuda: s('ayuda'),
    requerido: Boolean(p.requerido),
    clase: x.ancho === 'completo' ? 'demo-completo' : undefined,
  };
  if (x.pieza === 'interruptor') return el('fc-interruptor', { ...comunes, activo: Boolean(p.activo) });
  if (x.pieza === 'opciones') return el('fc-opciones', { ...comunes, tipo: s('tipo') }, ...x.props.opciones.map(opcion));
  return el(
    'fc-campo',
    {
      ...comunes,
      tipo: s('tipo'),
      variante: s('variante'),
      marcador: s('marcador'),
      valor: s('valor'),
      autocompletar: s('autocompletar'),
      'largo-min': s('largoMin'),
      min: s('min'),
      max: s('max'),
      filas: s('filas'),
    },
    ...(x.props.opciones ?? []).map(opcion),
  );
}

const main = document.querySelector('#demo')!;
for (const p of PANELES) {
  const form = el(
    'fc-formulario',
    { 'titulado-por': `t-${p.slug}`, clase: 'demo-formulario' },
    ...p.piezas.map((x) => pieza(p.slug, x)),
    el('div', { class: 'demo-acciones demo-completo' }, el('fc-boton', { variante: 'solido', icono: 'flecha', tipo: 'submit' }, p.boton)),
  );
  main.append(
    el(
      'section',
      { class: 'demo-estilo', 'data-estilo': p.slug, id: p.slug, 'aria-labelledby': `t-${p.slug}` },
      el(
        'div',
        { class: 'demo-presentacion' },
        el('p', { class: 'demo-eyebrow' }, `${p.nombre} · ${p.eyebrow}`),
        el('h2', { class: 'demo-titulo', id: `t-${p.slug}` }, p.titulo),
        el('p', { class: 'demo-texto' }, p.texto),
      ),
      el('div', { class: 'demo-tarjeta' }, form),
    ),
  );
}

// En la demo nada se envía de verdad: si el formulario es válido, se dice en su línea de estado.
// (Este listener solo se ejecuta con formularios válidos: la validación detiene el evento cuando hay errores.)
window.__fcEnvios = 0;
document.addEventListener('submit', (ev) => {
  ev.preventDefault();
  window.__fcEnvios!++;
  const resumen = (ev.target as HTMLFormElement).querySelector('.fc-formulario__resumen');
  if (resumen) resumen.textContent = 'Todo correcto. En un sitio real, aquí se enviaría.';
});
declare global {
  interface Window {
    __fcEnvios?: number;
  }
}
