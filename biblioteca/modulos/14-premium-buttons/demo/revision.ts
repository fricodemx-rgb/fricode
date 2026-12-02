/**
 * Banco de revisión: todas las variantes, habilitadas y deshabilitadas, en los cuatro estilos.
 * Usa el adaptador HTML (<fc-boton>) y su API pública. La QA captura aquí cada estado.
 */
import '../html';
import { VARIANTES } from '../core';
import { PANELES } from './datos';
import { iniciarRegistro } from '../../../nucleo/registro';

iniciarRegistro();

const ETIQUETAS: Record<(typeof VARIANTES)[number], string> = {
  solido: 'Agenda una reunión',
  fantasma: 'Conoce la firma',
  enlace: 'Ver casos de éxito',
  orbita: 'Ver el proyecto',
};

const main = document.querySelector('#revision')!;
for (const { slug, nombre } of PANELES) {
  const sec = document.createElement('section');
  sec.className = 'rev-panel';
  sec.dataset.estilo = slug;
  sec.setAttribute('aria-label', nombre);
  const h2 = document.createElement('h2');
  h2.textContent = nombre;
  const rejilla = document.createElement('div');
  rejilla.className = 'rev-rejilla';
  for (const estado of ['normal', 'deshabilitado'] as const) {
    for (const variante of VARIANTES) {
      const celda = document.createElement('div');
      celda.className = 'rev-celda';
      celda.dataset.revVariante = variante;
      celda.dataset.revEstado = estado;
      const b = document.createElement('fc-boton');
      b.setAttribute('variante', variante);
      if (variante === 'enlace') b.setAttribute('href', `#${slug}`);
      if (variante !== 'enlace') b.setAttribute('magnetico', '0.3');
      if (estado === 'deshabilitado') b.setAttribute('deshabilitado', '');
      b.textContent = ETIQUETAS[variante];
      celda.append(b);
      rejilla.append(celda);
    }
  }
  sec.append(h2, rejilla);
  main.append(sec);
}
