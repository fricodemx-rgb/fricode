/**
 * Efecto magnético sin dependencias (compartido por los adaptadores HTML y React).
 *
 * El elemento se desplaza hacia el puntero dentro de su zona de atracción y su etiqueta
 * se desplaza un poco más (paralaje), lo que da sensación de profundidad.
 *
 * Decisiones técnicas:
 * - Usa la propiedad CSS individual `translate` (no `transform`): así se compone con el
 *   `scale` del estado :active definido en CSS sin que una sobrescriba a la otra.
 * - Solo con puntero fino y hover real; respeta `prefers-reduced-motion` en vivo.
 * - Un solo listener pasivo global para todos los elementos y un bucle rAF que se detiene en reposo.
 * - Por frame: primero todas las lecturas (getBoundingClientRect) y luego todas las escrituras,
 *   para evitar layout thrashing. Solo escribe `translate`, que no provoca layout.
 * - La fuerza se lee de `data-magnetico` en cada frame, así se puede ajustar en vivo.
 */

export interface OpcionesMagnetico {
  /** Selector del hijo que recibe el paralaje extra. */
  selectorEtiqueta?: string;
  /** Multiplicador del desplazamiento de la etiqueta. */
  paralajeEtiqueta?: number;
  /** Margen en px alrededor del elemento donde empieza la atracción. */
  radio?: number;
  /** Suavizado por frame (0–1); más bajo = más sedoso. */
  suavizado?: number;
}

interface Estado {
  el: HTMLElement;
  etiqueta: HTMLElement | null;
  o: Required<OpcionesMagnetico>;
  x: number;
  y: number;
  objetivoX: number;
  objetivoY: number;
}

const POR_DEFECTO: Required<OpcionesMagnetico> = {
  selectorEtiqueta: '.fc-boton__label',
  paralajeEtiqueta: 0.5,
  radio: 40,
  suavizado: 0.15,
};

const estados = new Set<Estado>();
let punteroX = -1e5;
let punteroY = -1e5;
let raf = 0;
let escuchando = false;
let punteroFino: MediaQueryList | null = null;
let menosMovimiento: MediaQueryList | null = null;

const activo = () => Boolean(punteroFino?.matches && !menosMovimiento?.matches);
const inactivo = (el: HTMLElement) => el.matches(':disabled, [aria-disabled="true"]');

function escribir(e: Estado) {
  const reposo = e.x === 0 && e.y === 0;
  e.el.style.translate = reposo ? '' : `${e.x.toFixed(2)}px ${e.y.toFixed(2)}px`;
  if (e.etiqueta) {
    const k = e.o.paralajeEtiqueta;
    e.etiqueta.style.translate = reposo ? '' : `${(e.x * k).toFixed(2)}px ${(e.y * k).toFixed(2)}px`;
  }
}

function frame() {
  raf = 0;
  const on = activo();
  for (const e of estados) {
    const r = e.el.getBoundingClientRect();
    const cx = r.left - e.x + r.width / 2;
    const cy = r.top - e.y + r.height / 2;
    const dx = punteroX - cx;
    const dy = punteroY - cy;
    const dentro = Math.abs(dx) < r.width / 2 + e.o.radio && Math.abs(dy) < r.height / 2 + e.o.radio;
    const fuerza = Number(e.el.dataset.magnetico) || 0;
    const mover = on && dentro && fuerza > 0 && !inactivo(e.el);
    e.objetivoX = mover ? dx * fuerza : 0;
    e.objetivoY = mover ? dy * fuerza : 0;
  }
  let enMovimiento = false;
  for (const e of estados) {
    e.x += (e.objetivoX - e.x) * e.o.suavizado;
    e.y += (e.objetivoY - e.y) * e.o.suavizado;
    if (Math.abs(e.objetivoX - e.x) < 0.05 && Math.abs(e.objetivoY - e.y) < 0.05) {
      e.x = e.objetivoX;
      e.y = e.objetivoY;
    } else enMovimiento = true;
    escribir(e);
  }
  if (enMovimiento) pedirFrame();
}

function pedirFrame() {
  if (!raf) raf = requestAnimationFrame(frame);
}

function alMover(ev: PointerEvent) {
  if (ev.pointerType !== 'mouse' || !activo()) return;
  punteroX = ev.clientX;
  punteroY = ev.clientY;
  pedirFrame();
}

function alSalir() {
  punteroX = punteroY = -1e5;
  pedirFrame();
}

function alCambiarPreferencia() {
  if (activo()) return;
  for (const e of estados) {
    e.x = e.y = e.objetivoX = e.objetivoY = 0;
    escribir(e);
  }
}

function escuchar() {
  if (escuchando) return;
  punteroFino = window.matchMedia('(hover: hover) and (pointer: fine)');
  menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
  window.addEventListener('pointermove', alMover, { passive: true });
  document.documentElement.addEventListener('pointerleave', alSalir);
  punteroFino.addEventListener('change', alCambiarPreferencia);
  menosMovimiento.addEventListener('change', alCambiarPreferencia);
  escuchando = true;
}

function dejarDeEscuchar() {
  if (!escuchando || estados.size) return;
  window.removeEventListener('pointermove', alMover);
  document.documentElement.removeEventListener('pointerleave', alSalir);
  punteroFino?.removeEventListener('change', alCambiarPreferencia);
  menosMovimiento?.removeEventListener('change', alCambiarPreferencia);
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
  escuchando = false;
}

/** Activa el efecto en un elemento. La fuerza se toma de su `data-magnetico`. Devuelve la limpieza. */
export function aplicarMagnetico(el: HTMLElement, opciones: OpcionesMagnetico = {}): () => void {
  const e: Estado = { el, etiqueta: null, o: { ...POR_DEFECTO, ...opciones }, x: 0, y: 0, objetivoX: 0, objetivoY: 0 };
  e.etiqueta = el.querySelector<HTMLElement>(e.o.selectorEtiqueta);
  estados.add(e);
  escuchar();
  return () => {
    estados.delete(e);
    e.x = e.y = 0;
    escribir(e);
    dejarDeEscuchar();
  };
}

/** Conveniencia para marcado escrito a mano: activa el efecto en todos los [data-magnetico] de `raiz`. */
export function iniciarMagnetico(raiz: ParentNode = document, opciones: OpcionesMagnetico = {}): () => void {
  const limpiezas = Array.from(raiz.querySelectorAll<HTMLElement>('[data-magnetico]')).map((el) => aplicarMagnetico(el, opciones));
  return () => limpiezas.forEach((f) => f());
}
