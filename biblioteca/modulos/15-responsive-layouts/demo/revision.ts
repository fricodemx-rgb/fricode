/**
 * Banco de revisión: las cuatro primitivas dentro de MARCOS de ancho fijo (360, 640 y 1040 px),
 * en los cinco estilos. Los marcos son contenedores, no pantallas: así se ve que Rejilla, Bento y
 * Dividido responden al espacio que tienen. Usa el adaptador HTML y su API pública.
 * La QA mide aquí columnas, apilado y orden de lectura, y compone las hojas por estilo.
 */
import '../html';
import { PANELES } from './datos';
import { iniciarRegistro } from '../../../nucleo/registro';

iniciarRegistro();

export const MARCOS = [360, 640, 1040];

type Attrs = Record<string, string | boolean | undefined>;
function el(tag: string, attrs: Attrs = {}, ...hijos: (Node | string)[]) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== false) e.setAttribute(k, v === true ? '' : v);
  e.append(...hijos);
  return e;
}
const celda = (texto: string, tam?: string) => el('li', { class: 'rev-celda', 'data-fc-tam': tam }, texto);

const casos: { id: string; nombre: string; crear: () => HTMLElement }[] = [
  {
    id: 'rejilla',
    nombre: 'Rejilla · máx. 3 columnas, mínimo m (16rem)',
    crear: () => el('fc-rejilla', { etiqueta: 'ul', columnas: '3', minimo: 'm' }, ...['1', '2', '3', '4', '5', '6'].map((t) => celda(t))),
  },
  {
    id: 'separadores',
    nombre: 'Rejilla con separadores · máx. 4, mínimo s (13rem)',
    crear: () => el('fc-rejilla', { etiqueta: 'ul', columnas: '4', minimo: 's', separadores: true }, ...['1', '2', '3', '4'].map((t) => celda(t))),
  },
  {
    id: 'bento',
    nombre: 'Bento · grande, normal, alto, normal, ancho, ancho',
    crear: () =>
      el('fc-bento', { etiqueta: 'ul', fila: 'baja' }, celda('1 grande', 'grande'), celda('2'), celda('3 alto', 'alto'), celda('4'), celda('5 ancho', 'ancho'), celda('6 ancho', 'ancho')),
  },
  {
    id: 'dividido',
    nombre: 'Dividido 5:7',
    crear: () => el('fc-dividido', { proporcion: '5:7' }, el('div', { class: 'rev-celda rev-celda--a' }, 'A · primero en el DOM'), el('div', { class: 'rev-celda rev-celda--b' }, 'B')),
  },
  {
    id: 'invertido',
    nombre: 'Dividido 5:7 invertido',
    crear: () =>
      el('fc-dividido', { proporcion: '5:7', invertir: true }, el('div', { class: 'rev-celda rev-celda--a' }, 'A · primero en el DOM'), el('div', { class: 'rev-celda rev-celda--b' }, 'B')),
  },
  {
    id: 'seccion',
    nombre: 'Sección · contenido y sangrado (data-fc-sangre)',
    crear: () =>
      el(
        'fc-seccion',
        { etiqueta: 'div', clase: 'rev-seccion' },
        el('div', { class: 'rev-celda rev-celda--contenido' }, 'contenido'),
        el('div', { class: 'rev-celda rev-celda--sangre', 'data-fc-sangre': true }, 'sangrado'),
      ),
  },
];

const main = document.querySelector('#revision')!;
for (const p of PANELES) {
  const sec = el('section', { class: 'rev-panel', 'data-estilo': p.slug, 'aria-label': p.nombre }, el('h2', {}, p.nombre));
  for (const c of casos) {
    const fila = el('div', { class: 'rev-fila' }, el('p', { class: 'rev-nombre' }, c.nombre));
    for (const w of MARCOS) {
      const marco = el('div', { class: 'rev-marco', 'data-rev-caso': c.id, 'data-rev-ancho': String(w) }, c.crear());
      marco.style.width = `${w}px`;
      fila.append(el('figure', { class: 'rev-figura' }, marco, el('figcaption', {}, `${w} px`)));
    }
    sec.append(fila);
  }
  main.append(sec);
}
