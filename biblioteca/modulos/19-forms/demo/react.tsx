/** Demo con el adaptador React: mismo contenido y mismo resultado que la demo HTML. */
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import type { FormEvent } from 'react';
import { Formulario, Campo, Opciones, Interruptor } from '../react';
import { Boton } from '../../14-premium-buttons/react';
import { iniciarRegistro } from '../../../nucleo/registro';
import { PANELES, conId, type Pieza } from './datos';

iniciarRegistro();
window.__fcEnvios = 0;

function Pieza({ slug, x }: { slug: string; x: Pieza }) {
  const clase = x.ancho === 'completo' ? 'demo-completo' : undefined;
  if (x.pieza === 'interruptor') return <Interruptor {...conId(slug, x.props)} clase={clase} />;
  if (x.pieza === 'opciones') return <Opciones {...conId(slug, x.props)} clase={clase} />;
  return <Campo {...conId(slug, x.props)} clase={clase} />;
}

// En la demo nada se envía de verdad. onSubmit solo se llama con el formulario válido.
const alEnviar = (ev: FormEvent<HTMLFormElement>) => {
  ev.preventDefault();
  window.__fcEnvios!++;
  const resumen = ev.currentTarget.querySelector('.fc-formulario__resumen');
  if (resumen) resumen.textContent = 'Todo correcto. En un sitio real, aquí se enviaría.';
};

function Demo() {
  return (
    <>
      {PANELES.map((p) => (
        <section className="demo-estilo" data-estilo={p.slug} id={p.slug} aria-labelledby={`t-${p.slug}`} key={p.slug}>
          <div className="demo-presentacion">
            <p className="demo-eyebrow">{`${p.nombre} · ${p.eyebrow}`}</p>
            <h2 className="demo-titulo" id={`t-${p.slug}`}>
              {p.titulo}
            </h2>
            <p className="demo-texto">{p.texto}</p>
          </div>
          <div className="demo-tarjeta">
            <Formulario tituladoPor={`t-${p.slug}`} clase="demo-formulario" onSubmit={alEnviar}>
              {p.piezas.map((x) => (
                <Pieza key={x.props.nombre} slug={p.slug} x={x} />
              ))}
              <div className="demo-acciones demo-completo">
                <Boton variante="solido" icono="flecha" tipo="submit" etiqueta={p.boton} />
              </div>
            </Formulario>
          </div>
        </section>
      ))}
    </>
  );
}

const raiz = createRoot(document.querySelector('#demo')!);
flushSync(() => raiz.render(<Demo />));
