/**
 * Banco de revisión: cada capa sola y la combinación firma, en los cinco estilos.
 * Usa el adaptador HTML (<fc-fondo>) y su API pública. Los lienzos no llevan texto:
 * la QA mide sobre ellos el contraste que tendría el texto del estilo.
 */
import '../html';
import { CAPAS } from '../core';
import { PANELES } from './datos';
import { iniciarRegistro } from '../../../nucleo/registro';

iniciarRegistro();

const main = document.querySelector('#revision')!;
for (const p of PANELES) {
  const sec = document.createElement('section');
  sec.className = 'rev-panel';
  sec.dataset.estilo = p.slug;
  sec.setAttribute('aria-label', p.nombre);
  const h2 = document.createElement('h2');
  h2.textContent = p.nombre;
  const rejilla = document.createElement('div');
  rejilla.className = 'rev-rejilla';

  const casos: { id: string; nombre: string; capas: string; intensidad: string; mascara: string }[] = [
    ...CAPAS.map((c) => ({ id: c, nombre: c, capas: c, intensidad: 'media', mascara: 'radial' })),
    { id: 'firma', nombre: `firma: ${p.capas.join(' + ')} (${p.intensidad})`, capas: p.capas.join(' '), intensidad: p.intensidad, mascara: p.mascara },
    { id: 'firma-alta', nombre: `firma en intensidad alta`, capas: p.capas.join(' '), intensidad: 'alta', mascara: p.mascara },
  ];
  for (const c of casos) {
    const fig = document.createElement('figure');
    fig.className = 'rev-celda';
    fig.style.margin = '0';
    const lienzo = document.createElement('div');
    lienzo.className = 'rev-lienzo fc-fondo-contenedor';
    lienzo.dataset.revCaso = c.id;
    const f = document.createElement('fc-fondo');
    f.setAttribute('capas', c.capas);
    f.setAttribute('intensidad', c.intensidad);
    f.setAttribute('mascara', c.mascara);
    lienzo.append(f);
    const pie = document.createElement('figcaption');
    pie.textContent = c.nombre;
    fig.append(lienzo, pie);
    rejilla.append(fig);
  }
  sec.append(h2, rejilla);
  main.append(sec);
}
