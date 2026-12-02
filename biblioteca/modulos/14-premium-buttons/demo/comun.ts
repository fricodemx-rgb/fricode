/** Comportamiento común de ambas demos: registro de errores, control de magnetismo y aviso de clic. */
import { iniciarRegistro } from '../../../nucleo/registro';

export function iniciarDemo() {
  iniciarRegistro();

  // Control en vivo: el núcleo lee data-magnetico en cada frame.
  const rango = document.querySelector<HTMLInputElement>('#fuerza');
  const salida = document.querySelector<HTMLOutputElement>('#fuerza-valor');
  rango?.addEventListener('input', () => {
    const v = Number(rango.value);
    if (salida) salida.value = v.toFixed(2);
    document.querySelectorAll<HTMLElement>('.fc-boton[data-magnetico]').forEach((el) => (el.dataset.magnetico = String(v)));
  });

  // Los botones de la demo funcionan: anuncian su acción (visible y para lectores de pantalla).
  const aviso = document.querySelector<HTMLElement>('#aviso');
  let t = 0;
  document.addEventListener('click', (ev) => {
    const b = (ev.target as Element).closest<HTMLElement>('button.fc-boton');
    if (!b || !aviso) return;
    const estilo = b.closest<HTMLElement>('[data-estilo]')?.querySelector('h2')?.textContent ?? '';
    aviso.textContent = `${estilo}: «${b.textContent?.trim()}»`;
    aviso.classList.add('visible');
    clearTimeout(t);
    t = window.setTimeout(() => aviso.classList.remove('visible'), 1800);
  });
}
