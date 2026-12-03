/** Demo con el adaptador React: mismo contenido y mismo resultado que la demo HTML. */
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Fondo } from '../react';
import { iniciarRegistro } from '../../../nucleo/registro';
import { PANELES } from './datos';

iniciarRegistro();

function Demo() {
  return (
    <>
      {PANELES.map((p) => (
        <section key={p.slug} className="demo-hero fc-fondo-contenedor" data-estilo={p.slug} id={p.slug} aria-labelledby={`t-${p.slug}`}>
          <Fondo capas={p.capas} intensidad={p.intensidad} mascara={p.mascara} />
          <p className="demo-hero__estilo">{`${p.nombre} · ${p.capas.join(' + ')}`}</p>
          <h2 className="demo-hero__titulo" id={`t-${p.slug}`}>
            {p.titulo}
          </h2>
          <p className="demo-hero__texto">{p.texto}</p>
          <p className="demo-hero__porque">{p.porque}</p>
        </section>
      ))}
    </>
  );
}

const raiz = createRoot(document.querySelector('#demo')!);
flushSync(() => raiz.render(<Demo />));
