/** Contenido de la demo, compartido por la demo HTML y la React (así son comparables píxel a píxel). */
import type { Capa, Intensidad, Mascara } from '../core';

export interface PanelDemo {
  slug: string;
  nombre: string;
  /** La combinación "firma" del estilo. */
  capas: Capa[];
  intensidad: Intensidad;
  mascara: Mascara;
  titulo: string;
  texto: string;
  porque: string;
}

export const PANELES: PanelDemo[] = [
  {
    slug: 'corporativo-azul',
    nombre: 'Corporativo Azul',
    capas: ['aurora', 'rejilla'],
    intensidad: 'sutil',
    mascara: 'radial',
    titulo: 'Estrategia que se sostiene en el tiempo',
    texto: 'Consultoría fiscal y financiera para empresas que planean a largo plazo.',
    porque: 'Rejilla de plano técnico y una luz azul acero muy baja: orden y método, sin color que distraiga.',
  },
  {
    slug: 'lujo-editorial',
    nombre: 'Lujo Editorial',
    capas: ['aurora', 'grano'],
    intensidad: 'media',
    mascara: 'radial',
    titulo: 'El viaje empieza antes de llegar',
    texto: 'Itinerarios privados por la costa, diseñados alrededor de tus fechas.',
    porque: 'Luz dorada de atardecer y grano de papel: calidez de revista impresa.',
  },
  {
    slug: 'aventura-bento',
    nombre: 'Aventura Bento',
    capas: ['puntos', 'aurora'],
    intensidad: 'sutil',
    mascara: 'superior',
    titulo: 'Descubre nuestros tours más populares',
    texto: 'Rutas de montaña para grupos pequeños, con guía local.',
    porque: 'Puntos que se desvanecen hacia abajo y una luz azul fresca: limpio y con energía.',
  },
  {
    slug: 'cinematico-surreal',
    nombre: 'Cinemático Surreal',
    capas: ['halo', 'haz', 'grano'],
    intensidad: 'media',
    mascara: 'ninguna',
    titulo: 'Imaginando más allá de la realidad.',
    texto: 'Estudio de visualización y dirección de arte.',
    porque: 'Horizonte de luz, un haz que cruza y grano de película. Sin rejillas: la imagen manda.',
  },
  {
    slug: 'fricode',
    nombre: 'Fricode',
    capas: ['aurora', 'halo', 'rejilla', 'haz'],
    intensidad: 'media',
    mascara: 'radial',
    titulo: 'Tu idea, nuestro código',
    texto: 'Diseñamos y programamos sitios, sistemas y apps para negocios en México.',
    porque: 'La firma del sitio: rejilla técnica de 72 px, halo, línea de luz, haz diagonal y aurora morada.',
  },
];
