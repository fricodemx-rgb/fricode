/** Demo con el adaptador HTML: cada escena se arma con <fc-vidrio> (y botones y campos de los módulos 14 y 19). */
import '../html';
import '../../14-premium-buttons/html';
import '../../19-forms/html';
import { iniciarRegistro } from '../../../nucleo/registro';
import { BUSQUEDA, PANELES } from './datos';
import { imagen, rutaImagen } from './imagenes';

iniciarRegistro();

type Attrs = Record<string, string | boolean | undefined>;
function el(tag: string, attrs: Attrs = {}, ...hijos: (Node | string)[]) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== false) e.setAttribute(k, v === true ? '' : v);
  e.append(...hijos);
  return e;
}

const main = document.querySelector('#demo')!;
for (const p of PANELES) {
  const nav = el(
    'fc-vidrio',
    { etiqueta: 'nav', tono: p.nav.tono, forma: 'pildora', relleno: 'compacto', 'etiqueta-accesible': `Navegación de ejemplo · ${p.nombre}`, clase: 'demo-nav' },
    el('span', { class: 'demo-marca' }, p.nav.marca),
    el('ul', { class: 'demo-enlaces' }, ...p.nav.enlaces.map((t) => el('li', {}, el('a', { href: `#${p.slug}` }, t)))),
    el('fc-boton', { variante: 'solido', icono: 'ninguno', href: `#${p.slug}` }, p.nav.boton),
  );
  const tarjeta = el(
    'fc-vidrio',
    { etiqueta: 'article', tono: p.tarjeta.tono, grano: p.tarjeta.grano, sombra: true, relleno: 'amplio', 'titulado-por': `t-${p.slug}`, clase: 'demo-tarjeta' },
    el('p', { class: 'demo-eyebrow' }, `${p.nombre} · ${p.tarjeta.eyebrow}`),
    el('h2', { class: 'demo-titulo', id: `t-${p.slug}` }, p.tarjeta.titulo),
    el('p', { class: 'demo-texto' }, p.tarjeta.texto),
    el(
      'div',
      { class: 'demo-acciones' },
      el('fc-boton', { variante: 'solido', icono: 'flecha', href: `#${p.slug}` }, p.tarjeta.botones[0]),
      el('fc-boton', { variante: 'fantasma', icono: 'ninguno', href: `#${p.slug}` }, p.tarjeta.botones[1]),
    ),
  );
  const etiquetas = el(
    'ul',
    { class: 'demo-etiquetas', 'aria-label': 'Especialidades' },
    ...p.etiquetas.items.map((t) => el('li', {}, el('fc-vidrio', { tono: p.etiquetas.tono, forma: 'pildora', relleno: 'compacto', clase: 'demo-etiqueta' }, t))),
  );
  const cuerpo = el('div', { class: 'demo-cuerpo' }, tarjeta, etiquetas);
  if (p.busqueda) {
    const huespedes = el('fc-campo', { nombre: BUSQUEDA.huespedes.nombre, etiqueta: BUSQUEDA.huespedes.etiqueta, tipo: 'lista', requerido: true }, ...BUSQUEDA.huespedes.opciones.map((o) => el('option', { value: o.valor }, o.texto)));
    const form = el(
      'fc-vidrio',
      { tono: p.busqueda.tono, relleno: 'normal', sombra: true, clase: 'demo-busqueda' },
      el(
        'fc-formulario',
        { 'etiqueta-accesible': p.busqueda.etiqueta },
        el('fc-campo', { nombre: BUSQUEDA.llegada.nombre, etiqueta: BUSQUEDA.llegada.etiqueta, tipo: 'fecha', requerido: true }),
        el('fc-campo', { nombre: BUSQUEDA.salida.nombre, etiqueta: BUSQUEDA.salida.etiqueta, tipo: 'fecha', requerido: true }),
        huespedes,
        el('div', { class: 'demo-busqueda__accion' }, el('fc-boton', { variante: 'solido', icono: 'flecha', tipo: 'submit' }, p.busqueda.boton)),
      ),
    );
    cuerpo.append(form);
  }
  const url = imagen(p.giro, 'hero');
  const fondo = url
    ? el('img', { class: 'demo-fondo', src: url, alt: '', decoding: 'async' })
    : el('p', { class: 'demo-pendiente' }, `Imagen pendiente · ${rutaImagen(p.giro, 'hero')}`);
  main.append(
    el(
      'section',
      { class: `demo-escena${url ? '' : ' demo-escena--pendiente'}`, 'data-estilo': p.slug, id: p.slug, 'aria-labelledby': `t-${p.slug}` },
      fondo,
      nav,
      cuerpo,
    ),
  );
}
// En la demo nada se envía de verdad.
document.addEventListener('submit', (e) => e.preventDefault());
