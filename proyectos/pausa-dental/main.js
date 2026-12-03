// Pausa: componentes de la biblioteca en versiones fijas + la poca interacción propia de la página.
import '../../biblioteca/versiones/14-premium-buttons/0.2.0/html.js';
import '../../biblioteca/versiones/15-responsive-layouts/0.1.0/html.js';
import '../../biblioteca/versiones/19-forms/0.1.0/html.js';
import { PENDIENTES, TOTAL } from './fotos.js';

// Lo que pasa en la primera cita según el motivo. Texto general de práctica dental, sin precios ni tiempos inventados.
const RESPUESTAS = {
  dolor: {
    titulo: 'Primero quitamos el dolor',
    texto: 'Revisamos la muela, tomamos una radiografía si hace falta y buscamos la causa. Antes de hacer cualquier tratamiento te explicamos las opciones y lo que cuesta cada una.',
  },
  revision: {
    titulo: 'Revisión completa y limpieza',
    texto: 'Revisamos dientes y encías, quitamos el sarro y te decimos si hay algo que atender. Si todo está bien, solo te recordamos cuándo volver.',
  },
  roto: {
    titulo: 'Vemos qué tan profundo es',
    texto: 'Revisamos el diente para saber si basta con una resina o si necesita una corona. Si hay dolor o filo que lastima, lo resolvemos en esa misma cita.',
  },
  estetica: {
    titulo: 'Hablamos de lo que te gustaría cambiar',
    texto: 'Color, forma o posición: revisamos tus dientes y te mostramos qué opciones tienes, como blanqueamiento, resinas o alineadores, con el costo de cada una.',
  },
  ninos: {
    titulo: 'Una primera visita tranquila',
    texto: 'Les explicamos todo con palabras sencillas y dejamos que toquen y pregunten. Revisamos sus dientes y te damos consejos de cuidado en casa.',
  },
};

const motivos = document.querySelector('.motivos');
const cuerpo = document.querySelector('.respuesta__cuerpo');
const titulo = document.querySelector('#t-respuesta');
const texto = document.querySelector('#r-texto');
const lista = () => document.querySelector('select[name="motivo"]');
const reducido = matchMedia('(prefers-reduced-motion: reduce)');
let elegido = 'dolor';

function elegir(clave) {
  if (!RESPUESTAS[clave] || clave === elegido) return;
  elegido = clave;
  for (const b of motivos.querySelectorAll('.motivo')) b.setAttribute('aria-pressed', String(b.dataset.motivo === clave));
  const poner = () => {
    titulo.textContent = RESPUESTAS[clave].titulo;
    texto.textContent = RESPUESTAS[clave].texto;
  };
  if (reducido.matches) poner();
  else {
    // Fundido corto: sale en 100 ms, entra en 200 ms. Responde a la acción; nada se mueve solo.
    cuerpo.classList.add('cambiando');
    setTimeout(() => { poner(); cuerpo.classList.remove('cambiando'); }, 100);
  }
  const sel = lista();
  if (sel) sel.value = clave;
}
motivos?.addEventListener('click', (e) => {
  const b = e.target.closest('.motivo');
  if (b) elegir(b.dataset.motivo);
});
// El motivo del hero ya llega puesto en el formulario.
if (lista()) lista().value = elegido;

// En el ejemplo nada se envía: si el formulario es válido (la biblioteca detiene el envío si no), se dice con claridad.
document.querySelector('#formulario')?.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const resumen = ev.target.querySelector('.fc-formulario__resumen');
  if (resumen) {
    resumen.classList.add('enviado');
    resumen.textContent = 'Formulario completo. Esta es una página de ejemplo: la solicitud no se envió a ningún consultorio.';
  }
});

const nota = document.querySelector('#creditos');
if (nota) {
  nota.textContent = PENDIENTES.length
    ? `Imágenes pendientes: ${PENDIENTES.length} de ${TOTAL}. Textos de ejemplo, por validar con el consultorio.`
    : 'Textos de ejemplo, por validar con el consultorio.';
}
