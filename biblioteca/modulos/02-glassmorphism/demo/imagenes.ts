/**
 * Imágenes del usuario para las demos: imagenes/<giro>/<seccion>.<ext> en la raíz del repositorio
 * (ver imagenes/README.md). Nada se genera: si falta, la demo muestra el hueco marcado como «Imagen pendiente».
 */
const ARCHIVOS = import.meta.glob('../../../../imagenes/*/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const PRIORIDAD = ['jpg', 'jpeg', 'png', 'webp', 'avif'];

/** URL de la imagen `seccion` del `giro`, o undefined si el usuario todavía no la mandó. */
export function imagen(giro: string, seccion: string): string | undefined {
  for (const ext of PRIORIDAD) {
    const url = ARCHIVOS[`../../../../imagenes/${giro}/${seccion}.${ext}`];
    if (url) return url;
  }
  return undefined;
}

/** Ruta donde va la imagen, para el aviso de «Imagen pendiente». */
export const rutaImagen = (giro: string, seccion: string) => `imagenes/${giro}/${seccion}.jpg`;
