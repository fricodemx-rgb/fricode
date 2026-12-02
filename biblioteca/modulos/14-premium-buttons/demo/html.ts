/** Demo con el adaptador HTML: crea elementos <fc-boton> usando solo su API pública (atributos + texto). */
import '../html';
import { PANELES } from './datos';
import { iniciarDemo } from './comun';

const ATRIBUTO: Record<string, string> = { etiquetaAccesible: 'etiqueta-accesible' };

const main = document.querySelector('#demo')!;
for (const panel of PANELES) {
  const sec = document.createElement('section');
  sec.className = 'demo-panel';
  sec.dataset.estilo = panel.slug;
  sec.id = panel.slug;
  sec.setAttribute('aria-labelledby', `t-${panel.slug}`);
  const h2 = document.createElement('h2');
  h2.className = 'demo-panel__titulo';
  h2.id = `t-${panel.slug}`;
  h2.textContent = panel.nombre;
  sec.append(h2);
  for (const fila of panel.filas) {
    const div = document.createElement('div');
    div.className = 'demo-fila';
    div.setAttribute('aria-label', fila.titulo);
    div.setAttribute('role', 'group');
    for (const { etiqueta, ...props } of fila.botones) {
      const b = document.createElement('fc-boton');
      for (const [k, v] of Object.entries(props)) {
        if (v === false || v === undefined) continue;
        b.setAttribute(ATRIBUTO[k] ?? k, v === true ? '' : String(v));
      }
      b.textContent = etiqueta;
      div.append(b);
    }
    sec.append(div);
  }
  main.append(sec);
}

iniciarDemo();
