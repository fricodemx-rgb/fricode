/**
 * Contenido de la demo: una escena por estilo con navegación, tarjeta principal y etiquetas de vidrio.
 * Textos de ejemplo de cada nicho, sin cifras inventadas. Las escenas de fondo son ilustraciones del
 * estudio (demo/escenas.py), no fotografías: bancos de prueba con zonas muy claras, muy oscuras y detalle fino.
 */
export type Tono = 'claro' | 'oscuro';

export interface Panel {
  slug: string;
  nombre: string;
  escena: 'ciudad' | 'costa' | 'montana' | 'surreal' | 'neon';
  /** Para el texto alternativo del fondo. */
  escenaTexto: string;
  nav: { tono: Tono; marca: string; enlaces: string[]; boton: string };
  tarjeta: { tono: Tono; grano: boolean; eyebrow: string; titulo: string; texto: string; botones: [string, string] };
  etiquetas: { tono: Tono; items: string[] };
  /** Solo Lujo: barra de búsqueda de disponibilidad hecha con campos del módulo 19 dentro del vidrio. */
  busqueda?: { tono: Tono; etiqueta: string; boton: string };
}

export const PANELES: Panel[] = [
  {
    slug: 'corporativo-azul',
    nombre: 'Corporativo Azul',
    escena: 'ciudad',
    escenaTexto: 'Ilustración: avenida de torres de oficinas al anochecer, con ventanas encendidas.',
    nav: { tono: 'oscuro', marca: 'Arcos & Vega', enlaces: ['Servicios', 'Equipo', 'Casos'], boton: 'Contacto' },
    tarjeta: {
      tono: 'claro',
      grano: false,
      eyebrow: 'Despacho fiscal y corporativo',
      titulo: 'Decisiones financieras con un equipo senior a su lado',
      texto: 'Planeación fiscal, gobierno corporativo y auditoría para empresas medianas. Una primera reunión para entender su caso, sin compromiso.',
      botones: ['Agendar reunión', 'Ver servicios'],
    },
    etiquetas: { tono: 'oscuro', items: ['Planeación fiscal', 'Auditoría', 'Gobierno corporativo'] },
  },
  {
    slug: 'lujo-editorial',
    nombre: 'Lujo Editorial',
    escena: 'costa',
    escenaTexto: 'Ilustración: costa al atardecer, con el sol sobre el mar y la playa clara.',
    nav: { tono: 'claro', marca: 'Casa Marea', enlaces: ['Habitaciones', 'Spa', 'Cocina'], boton: 'Reservar' },
    tarjeta: {
      tono: 'claro',
      grano: true,
      eyebrow: 'Hotel boutique frente al mar',
      titulo: 'Despertar con el mar enfrente',
      texto: 'Habitaciones con terraza, cocina de temporada y un spa que mira al horizonte.',
      botones: ['Ver habitaciones', 'Conocer el spa'],
    },
    etiquetas: { tono: 'oscuro', items: ['Terraza privada', 'Desayuno incluido', 'Traslado'] },
    busqueda: { tono: 'claro', etiqueta: 'Buscar disponibilidad', boton: 'Ver disponibilidad' },
  },
  {
    slug: 'aventura-bento',
    nombre: 'Aventura Bento',
    escena: 'montana',
    escenaTexto: 'Ilustración: cordillera de día, con picos nevados, nubes blancas y bosque oscuro.',
    nav: { tono: 'claro', marca: 'Cumbre Norte', enlaces: ['Rutas', 'Guías', 'Equipo'], boton: 'Reservar' },
    tarjeta: {
      tono: 'oscuro',
      grano: false,
      eyebrow: 'Expediciones guiadas',
      titulo: 'Sube con guías que conocen cada sendero',
      texto: 'Rutas de un día y travesías de varios días, en grupos pequeños y con el equipo técnico incluido.',
      botones: ['Ver rutas', 'Hablar con un guía'],
    },
    etiquetas: { tono: 'claro', items: ['Senderismo', 'Escalada', 'Campamento'] },
  },
  {
    slug: 'cinematico-surreal',
    nombre: 'Cinemático Surreal',
    escena: 'surreal',
    escenaTexto: 'Ilustración: horizonte surreal con una esfera durazno, un arco negro y un suelo casi blanco.',
    nav: { tono: 'oscuro', marca: 'Estudio Umbral', enlaces: ['Proyectos', 'Estudio', 'Prensa'], boton: 'Escribir' },
    tarjeta: {
      tono: 'oscuro',
      grano: true,
      eyebrow: 'Estudio de arquitectura',
      titulo: 'Espacios que se recuerdan como una escena',
      texto: 'Proyecto arquitectónico, interiorismo y visualización para residencias y espacios culturales.',
      botones: ['Ver proyectos', 'Conocer el estudio'],
    },
    etiquetas: { tono: 'claro', items: ['Residencial', 'Cultural', 'Visualización'] },
  },
  {
    slug: 'fricode',
    nombre: 'Fricode',
    escena: 'neon',
    escenaTexto: 'Ilustración: fondo negro con resplandores violeta, cian y blanco, rejilla técnica y puntos de luz.',
    nav: { tono: 'oscuro', marca: 'Fricode', enlaces: ['Servicios', 'Proyectos', 'Proceso'], boton: 'Cotizar' },
    tarjeta: {
      tono: 'oscuro',
      grano: false,
      eyebrow: 'Software a la medida',
      titulo: 'Producto digital, de la idea al lanzamiento',
      texto: 'Diseño, desarrollo web y de apps, e integración de IA para equipos que necesitan llegar a producción.',
      botones: ['Cotizar proyecto', 'Ver proyectos'],
    },
    etiquetas: { tono: 'claro', items: ['Web', 'Apps', 'Inteligencia artificial'] },
  },
];

/** Campos de la barra de búsqueda (módulo 19). */
export const BUSQUEDA = {
  llegada: { nombre: 'llegada', etiqueta: 'Llegada', tipo: 'fecha' as const },
  salida: { nombre: 'salida', etiqueta: 'Salida', tipo: 'fecha' as const },
  huespedes: {
    nombre: 'huespedes',
    etiqueta: 'Huéspedes',
    tipo: 'lista' as const,
    opciones: [
      { valor: '1', texto: '1 adulto' },
      { valor: '2', texto: '2 adultos' },
      { valor: 'familia', texto: '2 adultos y 2 menores' },
    ],
  },
};
