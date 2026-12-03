/**
 * Contenido de la demo, compartido por la demo HTML y la React (así son comparables píxel a píxel).
 * Cada estilo arma el esqueleto de una landing SOLO con las cuatro primitivas:
 * Sección + Dividido (presentación) · Sección + Rejilla (proceso) · Sección + Bento (servicios).
 * Texto de ejemplo del nicho de cada estilo: sin cifras ni clientes inventados.
 */
import type { PropsDividido, PropsRejilla } from '../core';

export type Tam = 'normal' | 'ancho' | 'alto' | 'grande';
export interface Item {
  titulo: string;
  texto: string;
  tam?: Tam;
}
export interface PanelDemo {
  slug: string;
  nombre: string;
  hero: { eyebrow: string; titulo: string; texto: string; proporcion: PropsDividido['proporcion']; invertir: boolean; medio: string; pantalla?: boolean };
  proceso: { titulo: string; columnas: number; minimo: PropsRejilla['minimo']; separadores: boolean; items: Item[] };
  servicios: { titulo: string; items: Item[] };
}

export const PANELES: PanelDemo[] = [
  {
    slug: 'corporativo-azul',
    nombre: 'Corporativo Azul',
    hero: {
      eyebrow: 'Consultoría fiscal y financiera',
      titulo: 'Estrategia que se sostiene en el tiempo',
      texto: 'Impuestos, finanzas y cumplimiento con un solo equipo, para empresas que planean a largo plazo.',
      proporcion: '7:5',
      invertir: false,
      medio: 'Fotografía de ciudad al atardecer',
    },
    proceso: {
      titulo: 'Cómo trabajamos',
      columnas: 4,
      minimo: 's',
      separadores: true,
      items: [
        { titulo: 'Diagnóstico', texto: 'Revisamos tu situación fiscal y financiera actual.' },
        { titulo: 'Plan', texto: 'Definimos prioridades, riesgos y calendario.' },
        { titulo: 'Ejecución', texto: 'Un responsable por área, con reportes mensuales.' },
        { titulo: 'Seguimiento', texto: 'Ajustamos el plan cuando cambia la ley o tu negocio.' },
      ],
    },
    servicios: {
      titulo: 'Servicios',
      items: [
        { titulo: 'Planeación fiscal', texto: 'Estructura tus impuestos antes de que lleguen las fechas límite.', tam: 'grande' },
        { titulo: 'Auditoría', texto: 'Estados financieros revisados y listos para tu consejo.' },
        { titulo: 'Nómina', texto: 'Cálculo, timbrado y obligaciones patronales.', tam: 'alto' },
        { titulo: 'Cumplimiento', texto: 'Declaraciones y avisos en tiempo.' },
        { titulo: 'Finanzas corporativas', texto: 'Flujo de efectivo, presupuestos y financiamiento.', tam: 'ancho' },
        { titulo: 'Asesoría patrimonial', texto: 'Protege lo que construiste y planea la sucesión.', tam: 'ancho' },
      ],
    },
  },
  {
    slug: 'lujo-editorial',
    nombre: 'Lujo Editorial',
    hero: {
      eyebrow: 'Viajes privados',
      titulo: 'El viaje empieza antes de llegar',
      texto: 'Itinerarios por la costa diseñados alrededor de tus fechas, con una sola persona que te acompaña de principio a fin.',
      proporcion: '5:7',
      invertir: true,
      medio: 'Fotografía de costa a la hora dorada',
    },
    proceso: {
      titulo: 'Lo que incluye cada viaje',
      columnas: 3,
      minimo: 'm',
      separadores: false,
      items: [
        { titulo: 'Itinerario a la medida', texto: 'Ritmo, lugares y tiempos pensados para ti.' },
        { titulo: 'Hoteles boutique', texto: 'Pocas habitaciones, mucho cuidado.' },
        { titulo: 'Concierge', texto: 'Mesas, traslados y reservas resueltos antes de pedirlos.' },
      ],
    },
    servicios: {
      titulo: 'Destinos de temporada',
      items: [
        { titulo: 'Costa del Pacífico', texto: 'Atardeceres largos y villas frente al mar.', tam: 'grande' },
        { titulo: 'Valle de vino', texto: 'Catas privadas y cocina de temporada.' },
        { titulo: 'Ciudades coloniales', texto: 'Arquitectura, mercados y talleres de oficio.', tam: 'alto' },
        { titulo: 'Spa y bienestar', texto: 'Días sin agenda.' },
        { titulo: 'Bodas de destino', texto: 'Una sola coordinación para invitados, sede y logística.', tam: 'ancho' },
        { titulo: 'Escapadas de fin de semana', texto: 'Tres días, todo resuelto.', tam: 'ancho' },
      ],
    },
  },
  {
    slug: 'aventura-bento',
    nombre: 'Aventura Bento',
    hero: {
      eyebrow: 'Tours de aventura',
      titulo: 'Descubre nuestros tours más populares',
      texto: 'Rutas de montaña, selva y costa para grupos pequeños, con guía local y equipo incluido.',
      proporcion: '1:1',
      invertir: false,
      medio: 'Fotografía de montaña con cielo despejado',
    },
    proceso: {
      titulo: 'Elige tu terreno',
      columnas: 3,
      minimo: 'm',
      separadores: false,
      items: [
        { titulo: 'Montaña', texto: 'Ascensos de un día y travesías con campamento.' },
        { titulo: 'Selva', texto: 'Cenotes, ríos y senderos interpretativos.' },
        { titulo: 'Costa', texto: 'Kayak, snorkel y rutas en bicicleta.' },
      ],
    },
    servicios: {
      titulo: 'Todo en la app',
      items: [
        { titulo: 'Arma tu viaje', texto: 'Combina tours, fechas y hospedaje en un solo itinerario.', tam: 'grande' },
        { titulo: 'Guías locales', texto: 'Personas de la zona, certificadas.' },
        { titulo: 'Clima y ruta', texto: 'Pronóstico y mapa sin conexión para cada salida.', tam: 'alto' },
        { titulo: 'Equipo incluido', texto: 'Casco, chaleco y lo que pida la ruta.' },
        { titulo: 'Grupos pequeños', texto: 'Salidas con cupo limitado para que la experiencia no se pierda.', tam: 'ancho' },
        { titulo: 'Cambios sin costo', texto: 'Mueve tu fecha hasta un día antes.', tam: 'ancho' },
      ],
    },
  },
  {
    slug: 'cinematico-surreal',
    nombre: 'Cinemático Surreal',
    hero: {
      eyebrow: 'Estudio de visualización',
      titulo: 'Imaginando más allá de la realidad.',
      texto: 'Dirección de arte, visualización arquitectónica y animación para marcas que quieren una imagen propia.',
      proporcion: '4:8',
      invertir: false,
      medio: 'Render surrealista de arquitectura sobre agua',
    },
    proceso: {
      titulo: 'Disciplinas',
      columnas: 3,
      minimo: 'm',
      separadores: false,
      items: [
        { titulo: 'Visualización', texto: 'Espacios que todavía no existen, con luz real.' },
        { titulo: 'Dirección de arte', texto: 'Un lenguaje visual coherente de la idea a la pieza final.' },
        { titulo: 'Animación', texto: 'Recorridos y piezas cortas para lanzamiento.' },
      ],
    },
    servicios: {
      titulo: 'Proyectos',
      items: [
        { titulo: 'Pabellón sobre el lago', texto: 'Visualización y película de presentación.', tam: 'grande' },
        { titulo: 'Identidad de galería', texto: 'Dirección de arte.' },
        { titulo: 'Torre residencial', texto: 'Renders de venta y recorrido nocturno.', tam: 'alto' },
        { titulo: 'Campaña de perfume', texto: 'Escenarios imposibles.' },
        { titulo: 'Museo de sitio', texto: 'Reconstrucción de espacios para la museografía.', tam: 'ancho' },
        { titulo: 'Hotel en el desierto', texto: 'Imagen de preventa.', tam: 'ancho' },
      ],
    },
  },
  {
    slug: 'fricode',
    nombre: 'Fricode',
    hero: {
      eyebrow: 'Estudio de software',
      titulo: 'Tu idea, nuestro código',
      texto: 'Diseñamos y programamos sitios, sistemas y apps para negocios en México.',
      proporcion: '5:7',
      invertir: false,
      medio: 'Interfaz de producto sobre rejilla técnica',
      pantalla: true,
    },
    proceso: {
      titulo: 'Qué construimos',
      columnas: 3,
      minimo: 'm',
      separadores: false,
      items: [
        { titulo: 'Sitios web', texto: 'Rápidos, medibles y fáciles de actualizar.' },
        { titulo: 'Sistemas', texto: 'Inventarios, citas y procesos internos a tu medida.' },
        { titulo: 'Apps', texto: 'iOS y Android con un solo código.' },
      ],
    },
    servicios: {
      titulo: 'Cómo lo hacemos',
      items: [
        { titulo: 'Diseño a la medida', texto: 'Nada de plantillas: cada interfaz parte de tu negocio.', tam: 'grande' },
        { titulo: 'Rendimiento', texto: 'Medido en un teléfono real.' },
        { titulo: 'IA donde suma', texto: 'Asistentes y automatizaciones que ahorran trabajo, no que decoran.', tam: 'alto' },
        { titulo: 'Soporte', texto: 'Por WhatsApp, con la persona que lo programó.' },
        { titulo: 'Entregas por etapas', texto: 'Ves avances funcionando cada semana, no al final.', tam: 'ancho' },
        { titulo: 'Tu código es tuyo', texto: 'Repositorio y accesos a tu nombre.', tam: 'ancho' },
      ],
    },
  },
];
