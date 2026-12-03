/** Demo con el adaptador HTML: arma cada landing con <fc-seccion>, <fc-dividido>, <fc-rejilla> y <fc-bento> (solo atributos públicos). */
import '../html';
import { iniciarRegistro } from '../../../nucleo/registro';
import { PANELES, type Item } from './datos';

iniciarRegistro();

type Attrs = Record<string, string | boolean | undefined>;
function el(tag: string, attrs: Attrs = {}, ...hijos: (Node | string)[]) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== false) e.setAttribute(k, v === true ? '' : v);
  e.append(...hijos);
  return e;
}
const celda = (it: Item, clase: string) =>
  el('li', { class: clase, 'data-fc-tam': it.tam }, el('h3', { class: 'demo-celda__titulo' }, it.titulo), el('p', { class: 'demo-celda__texto' }, it.texto));

const main = document.querySelector('#demo')!;
for (const p of PANELES) {
  const hero = el(
    'fc-seccion',
    { clase: 'demo-seccion demo-seccion--hero', 'titulado-por': `h-${p.slug}`, alto: p.hero.pantalla ? 'pantalla' : undefined },
    el(
      'fc-dividido',
      { proporcion: p.hero.proporcion, invertir: p.hero.invertir },
      el(
        'div',
        { class: 'demo-presentacion' },
        el('p', { class: 'demo-eyebrow' }, `${p.nombre} · ${p.hero.eyebrow}`),
        el('h2', { class: 'demo-titulo', id: `h-${p.slug}` }, p.hero.titulo),
        el('p', { class: 'demo-texto' }, p.hero.texto),
      ),
      el('div', { class: 'demo-medio', role: 'img', 'aria-label': `Espacio para: ${p.hero.medio}` }, el('span', { class: 'demo-medio__nota', 'aria-hidden': 'true' }, `Imagen: ${p.hero.medio}`)),
    ),
  );
  const proceso = el(
    'fc-seccion',
    { clase: 'demo-seccion', 'titulado-por': `p-${p.slug}` },
    el('h2', { class: 'demo-subtitulo', id: `p-${p.slug}` }, p.proceso.titulo),
    el(
      'fc-rejilla',
      { etiqueta: 'ul', columnas: String(p.proceso.columnas), minimo: p.proceso.minimo, separadores: p.proceso.separadores },
      ...p.proceso.items.map((it) => celda(it, 'demo-celda')),
    ),
  );
  const servicios = el(
    'fc-seccion',
    { clase: 'demo-seccion', 'titulado-por': `s-${p.slug}` },
    el('h2', { class: 'demo-subtitulo', id: `s-${p.slug}` }, p.servicios.titulo),
    el('fc-bento', { etiqueta: 'ul' }, ...p.servicios.items.map((it) => celda(it, 'demo-celda demo-celda--bento'))),
  );
  main.append(el('div', { class: 'demo-estilo', 'data-estilo': p.slug, id: p.slug }, hero, proceso, servicios));
}
