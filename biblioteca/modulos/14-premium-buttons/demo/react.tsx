/** Demo con el adaptador React: mismo contenido y mismo resultado que la demo HTML. */
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Boton } from '../react';
import { PANELES } from './datos';
import { iniciarDemo } from './comun';

function Demo() {
  return (
    <>
      {PANELES.map((panel) => (
        <section key={panel.slug} className="demo-panel" data-estilo={panel.slug} id={panel.slug} aria-labelledby={`t-${panel.slug}`}>
          <h2 className="demo-panel__titulo" id={`t-${panel.slug}`}>
            {panel.nombre}
          </h2>
          {panel.filas.map((fila) => (
            <div key={fila.titulo} className="demo-fila" aria-label={fila.titulo} role="group">
              {fila.botones.map((b) => (
                <Boton key={b.etiqueta} {...b} />
              ))}
            </div>
          ))}
        </section>
      ))}
    </>
  );
}

const raiz = createRoot(document.querySelector('#demo')!);
flushSync(() => raiz.render(<Demo />));
iniciarDemo();
