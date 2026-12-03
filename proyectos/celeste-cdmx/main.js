// Celeste · CDMX: componentes de la biblioteca en versiones fijas + la poca interacción propia de la página.
import '../../biblioteca/versiones/14-premium-buttons/0.2.0/html.js';
import '../../biblioteca/versiones/15-responsive-layouts/0.1.0/html.js';
import '../../biblioteca/versiones/16-background-effects/0.1.0/html.js';
import { CREDITOS } from './fotos.js';

// Barrios: un solo chip activo (aria-pressed).
const chips = document.querySelector('.chips');
chips?.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  for (const c of chips.querySelectorAll('.chip')) c.setAttribute('aria-pressed', String(c === chip));
});

// Créditos de las fotografías que existen (los genera construir.mjs desde fotos.json).
const creditos = document.querySelector('#creditos');
if (creditos) creditos.textContent = CREDITOS.length ? `Fotografías: ${CREDITOS.join(' · ')}.` : 'Fotografías pendientes: las ranuras muestran el lugar que va en cada una.';
