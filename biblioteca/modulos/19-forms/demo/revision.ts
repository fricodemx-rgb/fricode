/**
 * Banco de revisión: cada pieza en sus estados, en los cinco estilos (adaptador HTML, API pública).
 * Columnas: reposo · hover · foco · lleno · error · deshabilitado · deshabilitado + hover.
 * Los estados estáticos (lleno, error, deshabilitado) se arman aquí; hover y foco los produce la QA con
 * ratón y teclado reales sobre su celda, y compone las hojas qa/revision/<estilo>.png.
 */
import '../html';
import { validarCampo } from '../core';
import { PANELES } from './datos';
import { iniciarRegistro } from '../../../nucleo/registro';

iniciarRegistro();

export const ESTADOS = ['reposo', 'hover', 'foco', 'lleno', 'error', 'deshabilitado', 'deshabilitado-hover'] as const;
type Estado = (typeof ESTADOS)[number];

type Attrs = Record<string, string | boolean | undefined>;
function el(tag: string, attrs: Attrs = {}, ...hijos: (Node | string)[]) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== false) e.setAttribute(k, v === true ? '' : v);
  e.append(...hijos);
  return e;
}
const opcion = (valor: string, texto: string, sel = false) => el('option', { value: valor, selected: sel }, texto);

interface Fila {
  id: string;
  nombre: string;
  crear: (id: string, e: Estado) => HTMLElement;
}
const deshab = (e: Estado) => e.startsWith('deshabilitado');
const correo = (variante: string) => (id: string, e: Estado) =>
  el('fc-campo', {
    id,
    nombre: 'correo',
    etiqueta: 'Correo',
    tipo: 'correo',
    variante,
    requerido: true,
    ayuda: 'Te respondemos aquí.',
    valor: e === 'lleno' ? 'ana@estudio.mx' : e === 'error' ? 'ana@' : undefined,
    deshabilitado: deshab(e),
  });

const FILAS: Fila[] = [
  { id: 'contorno', nombre: 'Campo · contorno', crear: correo('contorno') },
  { id: 'subrayado', nombre: 'Campo · subrayado', crear: correo('subrayado') },
  { id: 'flotante', nombre: 'Campo · etiqueta flotante', crear: correo('flotante') },
  {
    id: 'lista',
    nombre: 'Lista',
    crear: (id, e) =>
      el(
        'fc-campo',
        { id, nombre: 'servicio', etiqueta: 'Servicio', tipo: 'lista', requerido: true, deshabilitado: deshab(e) },
        opcion('web', 'Sitio web', e === 'lleno'),
        opcion('app', 'App móvil'),
      ),
  },
  {
    id: 'area',
    nombre: 'Área de texto',
    crear: (id, e) =>
      el('fc-campo', {
        id,
        nombre: 'mensaje',
        etiqueta: 'Mensaje',
        tipo: 'area',
        filas: '2',
        requerido: true,
        valor: e === 'lleno' ? 'Una tienda en línea para nuestra marca de café.' : undefined,
        deshabilitado: deshab(e),
      }),
  },
  {
    id: 'pildoras',
    nombre: 'Opciones · múltiple',
    crear: (id, e) =>
      el(
        'fc-opciones',
        { id, nombre: 'actividades', etiqueta: 'Actividades', tipo: 'multiple', requerido: true, deshabilitado: deshab(e) },
        opcion('kayak', 'Kayak', e === 'lleno'),
        opcion('rappel', 'Rappel'),
        opcion('ciclismo', 'Ciclismo', e === 'lleno'),
      ),
  },
  {
    id: 'interruptor',
    nombre: 'Interruptor',
    crear: (id, e) =>
      el('fc-interruptor', { id, nombre: 'boletin', etiqueta: 'Recibir el boletín', requerido: e === 'error', activo: e === 'lleno', deshabilitado: deshab(e) }),
  },
];

const main = document.querySelector('#revision')!;
for (const p of PANELES) {
  const sec = el('section', { class: 'rev-panel', 'data-estilo': p.slug, 'aria-label': p.nombre }, el('h2', {}, p.nombre));
  for (const f of FILAS) {
    const fila = el('div', { class: 'rev-fila' }, el('p', { class: 'rev-nombre' }, f.nombre));
    for (const e of ESTADOS) {
      const celda = el('div', { class: 'rev-celda', 'data-rev-fila': f.id, 'data-rev-estado': e }, f.crear(`${p.slug}-${f.id}-${e}`, e));
      fila.append(celda);
    }
    sec.append(fila);
  }
  main.append(sec);
}
// Estado de error: el mismo aviso que vería una persona (validarCampo del núcleo).
for (const c of document.querySelectorAll<HTMLElement>('[data-rev-estado="error"] [data-fc-campo]')) validarCampo(c);
