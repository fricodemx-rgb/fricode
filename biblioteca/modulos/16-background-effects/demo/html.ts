/** Demo con el adaptador HTML: crea elementos <fc-fondo> usando solo su API pública (atributos). */
import '../html';
import { iniciarRegistro } from '../../../nucleo/registro';
import { PANELES } from './datos';

iniciarRegistro();

const main = document.querySelector('#demo')!;
for (const p of PANELES) {
  const sec = document.createElement('section');
  sec.className = 'demo-hero fc-fondo-contenedor';
  sec.dataset.estilo = p.slug;
  sec.id = p.slug;
  sec.setAttribute('aria-labelledby', `t-${p.slug}`);

  const fondo = document.createElement('fc-fondo');
  fondo.setAttribute('capas', p.capas.join(' '));
  fondo.setAttribute('intensidad', p.intensidad);
  fondo.setAttribute('mascara', p.mascara);

  const eyebrow = document.createElement('p');
  eyebrow.className = 'demo-hero__estilo';
  eyebrow.textContent = `${p.nombre} · ${p.capas.join(' + ')}`;
  const h2 = document.createElement('h2');
  h2.className = 'demo-hero__titulo';
  h2.id = `t-${p.slug}`;
  h2.textContent = p.titulo;
  const texto = document.createElement('p');
  texto.className = 'demo-hero__texto';
  texto.textContent = p.texto;
  const porque = document.createElement('p');
  porque.className = 'demo-hero__porque';
  porque.textContent = p.porque;

  sec.append(fondo, eyebrow, h2, texto, porque);
  main.append(sec);
}
