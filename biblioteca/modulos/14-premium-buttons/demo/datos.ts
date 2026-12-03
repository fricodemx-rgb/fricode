/** Contenido de la demo, compartido por la demo HTML y la demo React (así son comparables píxel a píxel). */
import type { PropsBoton } from '../core';

type Boton = Partial<PropsBoton> & { etiqueta: string };

export interface PanelDemo {
  slug: string;
  nombre: string;
  filas: { titulo: string; botones: Boton[] }[];
}

const m = 0.3;

export const PANELES: PanelDemo[] = [
  {
    slug: 'corporativo-azul',
    nombre: 'Corporativo Azul',
    filas: [
      { titulo: 'Acciones', botones: [{ variante: 'solido', etiqueta: 'Agenda una reunión', magnetico: m }, { variante: 'fantasma', etiqueta: 'Conoce la firma', magnetico: m }] },
      { titulo: 'Navegación', botones: [{ variante: 'enlace', etiqueta: 'Ver casos de éxito', href: '#corporativo-azul' }, { variante: 'orbita', etiqueta: 'Descargar informe', icono: 'abajo', magnetico: m }] },
      { titulo: 'Deshabilitado', botones: [{ variante: 'solido', etiqueta: 'Agenda llena', deshabilitado: true }, { variante: 'fantasma', etiqueta: 'No disponible', deshabilitado: true }] },
    ],
  },
  {
    slug: 'lujo-editorial',
    nombre: 'Lujo Editorial',
    filas: [
      { titulo: 'Acciones', botones: [{ variante: 'solido', etiqueta: 'Reservar viaje', icono: 'flecha', magnetico: m }, { variante: 'fantasma', etiqueta: 'Explorar destinos', magnetico: m }] },
      { titulo: 'Navegación', botones: [{ variante: 'enlace', etiqueta: 'Leer la guía', href: '#lujo-editorial' }, { variante: 'orbita', etiqueta: 'Ver la película', icono: 'reproducir', magnetico: m }] },
      { titulo: 'Deshabilitado', botones: [{ variante: 'solido', etiqueta: 'Fechas agotadas', deshabilitado: true }, { variante: 'enlace', etiqueta: 'Guía en preparación', href: '#lujo-editorial', deshabilitado: true }] },
    ],
  },
  {
    slug: 'aventura-bento',
    nombre: 'Aventura Bento',
    filas: [
      { titulo: 'Acciones', botones: [{ variante: 'solido', etiqueta: 'Arma tu viaje', magnetico: m }, { variante: 'fantasma', etiqueta: 'Ver tours', magnetico: m }] },
      { titulo: 'Navegación', botones: [{ variante: 'enlace', etiqueta: 'Conoce la ruta', href: '#aventura-bento' }, { variante: 'orbita', etiqueta: 'Siguiente tour', magnetico: m }] },
      { titulo: 'Deshabilitado', botones: [{ variante: 'solido', etiqueta: 'Sin cupo', deshabilitado: true }, { variante: 'orbita', etiqueta: 'Último tour', deshabilitado: true }] },
    ],
  },
  {
    slug: 'cinematico-surreal',
    nombre: 'Cinemático Surreal',
    filas: [
      { titulo: 'Acciones', botones: [{ variante: 'solido', etiqueta: 'Iniciar un proyecto', magnetico: m }, { variante: 'fantasma', etiqueta: 'Estudio', magnetico: m }] },
      { titulo: 'Navegación', botones: [{ variante: 'enlace', etiqueta: 'Proceso', href: '#cinematico-surreal' }, { variante: 'orbita', etiqueta: 'Ver nuestro trabajo', magnetico: m }] },
      { titulo: 'Deshabilitado', botones: [{ variante: 'solido', etiqueta: 'Agenda cerrada', deshabilitado: true }, { variante: 'fantasma', etiqueta: 'Pronto', deshabilitado: true }] },
    ],
  },
  {
    slug: 'fricode',
    nombre: 'Fricode',
    filas: [
      { titulo: 'Acciones', botones: [{ variante: 'solido', etiqueta: 'Empieza tu proyecto', icono: 'flecha', magnetico: m }, { variante: 'fantasma', etiqueta: 'Cotiza por WhatsApp', magnetico: m }] },
      { titulo: 'Navegación', botones: [{ variante: 'enlace', etiqueta: 'Ver proyectos', href: '#fricode' }, { variante: 'orbita', etiqueta: 'Cómo trabajamos', magnetico: m }] },
      { titulo: 'Deshabilitado', botones: [{ variante: 'solido', etiqueta: 'Agenda completa', deshabilitado: true }, { variante: 'fantasma', etiqueta: 'Próximamente', deshabilitado: true }] },
    ],
  },
];
