// Pausa v2 — la única interacción propia: el selector de motivos. Todo lo demás lo mueven system.js, motion.js,
// layout.js (design-taste-frontend) y los módulos de la biblioteca.
const FOTOS = { dolor: 'Paciente con dolor de muela en revisión', revision: 'Limpieza dental en el sillón', roto: 'Revisión de un diente roto', estetica: 'Sonrisa después de un tratamiento estético', ninos: 'Una niña o un niño en su revisión' };
const RESPUESTAS = {
  dolor: ['Primero quitamos el dolor', 'Revisamos la muela, tomamos una radiografía si hace falta y buscamos la causa. Antes de cualquier tratamiento te explicamos las opciones y lo que cuesta cada una.'],
  revision: ['Revisión completa y limpieza', 'Revisamos dientes y encías, quitamos el sarro y te decimos si hay algo que atender. Si todo está bien, te decimos cuándo volver.'],
  roto: ['Vemos qué tan profundo es', 'Revisamos el diente para saber si basta con una resina o si necesita una corona. Si hay dolor o un filo que lastima, lo resolvemos en esa cita.'],
  estetica: ['Hablamos de lo que quieres cambiar', 'Color, forma o posición: revisamos tus dientes y te mostramos las opciones, como blanqueamiento, resinas o alineadores, con el costo de cada una.'],
  ninos: ['Una primera visita tranquila', 'Les explicamos todo con palabras sencillas y dejamos que vean y pregunten. Revisamos sus dientes y te damos consejos para cuidarlos en casa.'],
};

const grupo = document.querySelector('.motivos');
const panel = document.querySelector('.respuesta');
const titulo = document.querySelector('#r-titulo');
const texto = document.querySelector('#r-texto');
const reducido = matchMedia('(prefers-reduced-motion: reduce)');
const lista = () => document.querySelector('select[name="motivo"]');
let elegido = 'dolor';

function elegir(clave) {
  if (!RESPUESTAS[clave] || clave === elegido) return;
  elegido = clave;
  for (const b of grupo.querySelectorAll('.motivo')) b.setAttribute('aria-pressed', String(b.dataset.motivo === clave));
  const foto = document.querySelector('#r-foto');
  const poner = () => {
    [titulo.textContent, texto.textContent] = RESPUESTAS[clave];
    foto.dataset.foto = `motivo-${clave}`;
    foto.setAttribute('aria-label', FOTOS[clave]);
  };
  if (reducido.matches) poner();
  else {
    panel.classList.add('cambiando');
    setTimeout(() => { poner(); panel.classList.remove('cambiando'); }, 160);
  }
  if (lista()) lista().value = clave;
}
grupo?.addEventListener('click', (e) => {
  const b = e.target.closest('.motivo');
  if (b) elegir(b.dataset.motivo);
});
// El motivo elegido llega puesto al formulario (que la biblioteca expande al cargar).
customElements.whenDefined('fc-campo').then(() => { if (lista()) lista().value = elegido; });
