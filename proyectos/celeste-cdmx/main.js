// Celeste · CDMX: componentes de la biblioteca en versiones fijas + la poca interacción propia de la página.
import '../../biblioteca/versiones/14-premium-buttons/0.2.0/html.js';
import '../../biblioteca/versiones/15-responsive-layouts/0.1.0/html.js';
import '../../biblioteca/versiones/16-background-effects/0.1.0/html.js';
import { CREDITOS, PENDIENTES } from './fotos.js';

// Barrios: un solo chip activo (aria-pressed).
const chips = document.querySelector('.chips');
chips?.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  for (const c of chips.querySelectorAll('.chip')) c.setAttribute('aria-pressed', String(c === chip));
});

// Créditos de las fotos del usuario y aviso de las que faltan (los genera construir.mjs desde fotos.json).
const creditos = document.querySelector('#creditos');
if (creditos) {
  const partes = [];
  if (CREDITOS.length) partes.push(`Fotografías: ${CREDITOS.join(' · ')}.`);
  if (PENDIENTES.length) partes.push(`Imágenes pendientes: ${PENDIENTES.length} de 8 lugares.`);
  creditos.textContent = partes.join(' ');
}
