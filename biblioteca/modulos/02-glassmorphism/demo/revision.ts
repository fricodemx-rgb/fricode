/**
 * Banco de revisión: por estilo, una tabla de 4 variantes (claro, claro con grano, oscuro, oscuro con grano)
 * × 5 fondos difíciles (blanco, negro, rayas, cuadros y la escena del estilo). Usa el adaptador HTML y su API pública.
 * La QA mide aquí el contraste real del texto con píxeles y compone las hojas por estilo.
 */
import '../html';
import { PANELES } from './datos';
import { iniciarRegistro } from '../../../nucleo/registro';
import ciudad from './escenas/ciudad.svg';
import costa from './escenas/costa.svg';
import montana from './escenas/montana.svg';
import surreal from './escenas/surreal.svg';
import neon from './escenas/neon.svg';

iniciarRegistro();

const ESCENAS: Record<string, string> = { ciudad, costa, montana, surreal, neon };
export const FONDOS = ['blanco', 'negro', 'rayas', 'cuadros', 'escena'] as const;
export const VARIANTES = [
  { id: 'claro', tono: 'claro', grano: false },
  { id: 'claro-grano', tono: 'claro', grano: true },
  { id: 'oscuro', tono: 'oscuro', grano: false },
  { id: 'oscuro-grano', tono: 'oscuro', grano: true },
] as const;

type Attrs = Record<string, string | boolean | undefined>;
function el(tag: string, attrs: Attrs = {}, ...hijos: (Node | string)[]) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== false) e.setAttribute(k, v === true ? '' : v);
  e.append(...hijos);
  return e;
}

const main = document.querySelector('#revision')!;
for (const p of PANELES) {
  const tabla = el('div', { class: 'rev-tabla' }, el('span'), ...FONDOS.map((f) => el('p', { class: 'rev-cab' }, f)));
  for (const v of VARIANTES) {
    tabla.append(el('p', { class: 'rev-cab' }, v.id.replace('-', ' + ')));
    for (const f of FONDOS) {
      const marco = el(
        'div',
        { class: `rev-marco rev-marco--${f}`, 'data-rev-fondo': f, 'data-rev-variante': v.id },
        el('fc-vidrio', { tono: v.tono, grano: v.grano, relleno: 'normal' }, el('p', { class: 'rev-tinta' }, 'Texto principal'), el('p', { class: 'rev-sec' }, 'Texto secundario sobre el vidrio')),
      );
      if (f === 'escena') marco.style.backgroundImage = `url("${ESCENAS[p.escena]}")`;
      tabla.append(marco);
    }
  }
  main.append(el('section', { class: 'rev-panel', 'data-estilo': p.slug, id: `rev-${p.slug}` }, el('h2', {}, p.nombre), tabla));
}
