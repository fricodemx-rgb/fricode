/**
 * Pausa las animaciones de los fondos que no están en pantalla.
 *
 * Un solo IntersectionObserver para todos los fondos de la página. Escribe data-visible="true|false"
 * y el CSS hace el resto (animation-play-state). Sin bucle de rAF y sin lecturas de layout.
 */
let observador: IntersectionObserver | null = null;
const observados = new Set<Element>();

function obtenerObservador(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null;
  observador ??= new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) (e.target as HTMLElement).dataset.visible = e.isIntersecting ? 'true' : 'false';
    },
    { rootMargin: '120px 0px' },
  );
  return observador;
}

/** Empieza a vigilar un fondo. Devuelve la función que lo deja de vigilar. */
export function vigilarVisibilidad(el: HTMLElement): () => void {
  const io = obtenerObservador();
  if (!io) return () => {};
  io.observe(el);
  observados.add(el);
  return () => {
    io.unobserve(el);
    observados.delete(el);
    if (!observados.size) {
      io.disconnect();
      observador = null;
    }
  };
}
