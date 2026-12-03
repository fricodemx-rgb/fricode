/**
 * Contenido de la demo, compartido por la demo HTML y la React (así son comparables píxel a píxel).
 * Un formulario real por estilo, del nicho de ese estilo. Sin cifras, clientes ni promesas inventadas.
 * Los id de cada control llevan el estilo como prefijo para que no se repitan en la página.
 */
import type { Opcion, PropsCampo, PropsInterruptor, PropsOpciones } from '../core';

type Req = 'nombre' | 'etiqueta';
export type Pieza =
  | { pieza: 'campo'; ancho?: 'completo'; props: Partial<Omit<PropsCampo, Req>> & Pick<PropsCampo, Req> }
  | { pieza: 'opciones'; ancho?: 'completo'; props: Partial<Omit<PropsOpciones, Req | 'opciones'>> & Pick<PropsOpciones, Req | 'opciones'> }
  | { pieza: 'interruptor'; ancho?: 'completo'; props: Partial<Omit<PropsInterruptor, Req>> & Pick<PropsInterruptor, Req> };

export interface PanelDemo {
  slug: string;
  nombre: string;
  eyebrow: string;
  titulo: string;
  texto: string;
  boton: string;
  piezas: Pieza[];
}

const ops = (...textos: string[]): Opcion[] =>
  textos.map((t) => ({ valor: t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-'), texto: t }));

export const PANELES: PanelDemo[] = [
  {
    slug: 'corporativo-azul',
    nombre: 'Corporativo Azul',
    eyebrow: 'Consultoría fiscal y financiera',
    titulo: 'Agenda una primera conversación',
    texto: 'Cuéntanos el contexto de tu empresa y te contactamos para revisar tu caso con el especialista adecuado.',
    boton: 'Solicitar cita',
    piezas: [
      { pieza: 'campo', props: { nombre: 'nombre', etiqueta: 'Nombre completo', requerido: true, autocompletar: 'name' } },
      { pieza: 'campo', props: { nombre: 'empresa', etiqueta: 'Empresa', autocompletar: 'organization' } },
      { pieza: 'campo', props: { nombre: 'correo', etiqueta: 'Correo de trabajo', tipo: 'correo', requerido: true, marcador: 'nombre@empresa.com' } },
      { pieza: 'campo', props: { nombre: 'telefono', etiqueta: 'Teléfono', tipo: 'telefono', ayuda: 'Solo para confirmar la cita.' } },
      {
        pieza: 'campo',
        ancho: 'completo',
        props: { nombre: 'tema', etiqueta: 'Tema', tipo: 'lista', requerido: true, opciones: ops('Impuestos', 'Finanzas corporativas', 'Cumplimiento regulatorio', 'Otro') },
      },
      {
        pieza: 'campo',
        ancho: 'completo',
        props: { nombre: 'contexto', etiqueta: 'Contexto', tipo: 'area', requerido: true, largoMin: 20, marcador: 'Qué necesitas resolver y para cuándo.' },
      },
      { pieza: 'interruptor', ancho: 'completo', props: { nombre: 'boletin', etiqueta: 'Recibir el boletín fiscal mensual', ayuda: 'Un correo al mes. Puedes darte de baja cuando quieras.' } },
    ],
  },
  {
    slug: 'lujo-editorial',
    nombre: 'Lujo Editorial',
    eyebrow: 'Hotel boutique · Reservas',
    titulo: 'Reserva tu estancia',
    texto: 'Elige tus fechas y te confirmamos la disponibilidad por correo, con las habitaciones que mejor te quedan.',
    boton: 'Consultar disponibilidad',
    piezas: [
      { pieza: 'campo', props: { nombre: 'nombre', etiqueta: 'Nombre', variante: 'subrayado', requerido: true, autocompletar: 'name' } },
      { pieza: 'campo', props: { nombre: 'correo', etiqueta: 'Correo', variante: 'subrayado', tipo: 'correo', requerido: true } },
      { pieza: 'campo', props: { nombre: 'llegada', etiqueta: 'Llegada', variante: 'subrayado', tipo: 'fecha', requerido: true } },
      { pieza: 'campo', props: { nombre: 'noches', etiqueta: 'Noches', variante: 'subrayado', tipo: 'numero', requerido: true, valor: '2', min: '1', max: '30' } },
      {
        pieza: 'campo',
        ancho: 'completo',
        props: {
          nombre: 'huespedes',
          etiqueta: 'Huéspedes',
          variante: 'subrayado',
          tipo: 'lista',
          requerido: true,
          valor: '2',
          opciones: [
            { valor: '1', texto: '1 huésped' },
            { valor: '2', texto: '2 huéspedes' },
            { valor: '3', texto: '3 huéspedes' },
            { valor: '4', texto: '4 huéspedes' },
          ],
        },
      },
      { pieza: 'opciones', ancho: 'completo', props: { nombre: 'ocasion', etiqueta: 'Ocasión', opciones: ops('Descanso', 'Aniversario', 'Luna de miel', 'Trabajo') } },
    ],
  },
  {
    slug: 'aventura-bento',
    nombre: 'Aventura Bento',
    eyebrow: 'Tours de aventura',
    titulo: 'Arma tu expedición',
    texto: 'Elige qué quieres hacer y tu nivel. Un guía te escribe para ajustar la ruta a tu grupo.',
    boton: 'Enviar solicitud',
    piezas: [
      { pieza: 'campo', props: { nombre: 'nombre', etiqueta: 'Nombre', variante: 'flotante', requerido: true, autocompletar: 'name' } },
      { pieza: 'campo', props: { nombre: 'correo', etiqueta: 'Correo', variante: 'flotante', tipo: 'correo', requerido: true } },
      { pieza: 'opciones', ancho: 'completo', props: { nombre: 'actividades', etiqueta: 'Actividades', tipo: 'multiple', requerido: true, opciones: ops('Senderismo', 'Kayak', 'Rappel', 'Ciclismo de montaña') } },
      { pieza: 'opciones', ancho: 'completo', props: { nombre: 'nivel', etiqueta: 'Tu nivel', requerido: true, opciones: ops('Principiante', 'Intermedio', 'Avanzado') } },
      { pieza: 'campo', props: { nombre: 'fecha', etiqueta: 'Fecha tentativa', variante: 'flotante', tipo: 'fecha' } },
      { pieza: 'campo', props: { nombre: 'personas', etiqueta: 'Personas', variante: 'flotante', tipo: 'numero', requerido: true, valor: '2', min: '1', max: '12' } },
    ],
  },
  {
    slug: 'cinematico-surreal',
    nombre: 'Cinemático Surreal',
    eyebrow: 'Estudio creativo',
    titulo: 'Cuéntanos tu proyecto',
    texto: 'Trabajamos pocos proyectos a la vez. Escríbenos y te respondemos con preguntas, no con una plantilla.',
    boton: 'Enviar',
    piezas: [
      { pieza: 'campo', props: { nombre: 'nombre', etiqueta: 'Nombre', variante: 'subrayado', requerido: true, autocompletar: 'name' } },
      { pieza: 'campo', props: { nombre: 'correo', etiqueta: 'Correo', variante: 'subrayado', tipo: 'correo', requerido: true } },
      { pieza: 'opciones', ancho: 'completo', props: { nombre: 'disciplina', etiqueta: 'Disciplina', requerido: true, opciones: ops('Arquitectura', 'Fotografía', 'Película', 'Instalación') } },
      { pieza: 'campo', ancho: 'completo', props: { nombre: 'portafolio', etiqueta: 'Sitio o portafolio', variante: 'subrayado', tipo: 'url', marcador: 'https://' } },
      { pieza: 'campo', ancho: 'completo', props: { nombre: 'idea', etiqueta: 'La idea', variante: 'subrayado', tipo: 'area', requerido: true, largoMin: 30, filas: 3 } },
    ],
  },
  {
    slug: 'fricode',
    nombre: 'Fricode',
    eyebrow: 'Software a la medida',
    titulo: 'Cuéntanos qué quieres construir',
    texto: 'Sitios, apps y sistemas con IA. Te respondemos con una propuesta clara de alcance y tiempos.',
    boton: 'Enviar proyecto',
    piezas: [
      { pieza: 'campo', props: { nombre: 'nombre', etiqueta: 'Nombre', requerido: true, autocompletar: 'name' } },
      { pieza: 'campo', props: { nombre: 'correo', etiqueta: 'Correo', tipo: 'correo', requerido: true } },
      { pieza: 'campo', props: { nombre: 'whatsapp', etiqueta: 'WhatsApp', tipo: 'telefono', ayuda: 'Si prefieres que te escribamos por ahí.' } },
      { pieza: 'campo', props: { nombre: 'servicio', etiqueta: 'Servicio', tipo: 'lista', requerido: true, opciones: ops('Sitio web', 'App móvil', 'Sistema a la medida', 'Integración con IA') } },
      { pieza: 'campo', ancho: 'completo', props: { nombre: 'detalle', etiqueta: 'Qué necesitas', tipo: 'area', requerido: true, largoMin: 20, marcador: 'El problema, quién lo usa y para cuándo lo necesitas.' } },
      { pieza: 'interruptor', ancho: 'completo', props: { nombre: 'nda', etiqueta: 'Necesito firmar un acuerdo de confidencialidad' } },
    ],
  },
];

/** id único por estilo: <slug>-<nombre>. */
export const conId = <T extends { nombre: string }>(slug: string, p: T) => ({ ...p, id: `${slug}-${p.nombre}` });
