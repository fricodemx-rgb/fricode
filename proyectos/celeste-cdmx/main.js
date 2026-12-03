// Celeste · CDMX: componentes de la biblioteca en versiones fijas + la poca interacción propia de la página.
import '../../biblioteca/versiones/14-premium-buttons/0.2.0/html.js';
import '../../biblioteca/versiones/15-responsive-layouts/0.1.0/html.js';
import '../../biblioteca/versiones/16-background-effects/0.1.0/html.js';
import { CREDITOS, ILUSTRADAS } from './fotos.js';

// Barrios: un solo chip activo (aria-pressed).
const chips = document.querySelector('.chips');
chips?.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  for (const c of chips.querySelectorAll('.chip')) c.setAttribute('aria-pressed', String(c === chip));
});

// Honestidad de imagen: donde aún no hay fotografía se usa una ilustración del estudio,
// y así lo dicen el texto alternativo y el pie (ambos los genera construir.mjs desde fotos.json).
for (const id of ILUSTRADAS) {
  for (const el of document.querySelectorAll(`[data-foto='${id}']`)) el.setAttribute('aria-label', `Ilustración: ${el.getAttribute('aria-label')}`);
}
const creditos = document.querySelector('#creditos');
if (creditos) {
  const partes = [];
  if (CREDITOS.length) partes.push(`Fotografías: ${CREDITOS.join(' · ')}.`);
  if (ILUSTRADAS.length) partes.push(`Imágenes: ilustraciones vectoriales del estudio, no fotografías (${ILUSTRADAS.length} de 8 lugares).`);
  creditos.textContent = partes.join(' ') || 'Fotografías pendientes: las ranuras muestran el lugar que va en cada una.';
}
