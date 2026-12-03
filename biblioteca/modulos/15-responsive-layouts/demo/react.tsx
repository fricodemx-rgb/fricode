/** Demo con el adaptador React: mismo contenido y mismo resultado que la demo HTML. */
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Seccion, Dividido, Rejilla, Bento } from '../react';
import { iniciarRegistro } from '../../../nucleo/registro';
import { PANELES, type Item } from './datos';

iniciarRegistro();

const Celda = ({ it, clase }: { it: Item; clase: string }) => (
  <li className={clase} data-fc-tam={it.tam}>
    <h3 className="demo-celda__titulo">{it.titulo}</h3>
    <p className="demo-celda__texto">{it.texto}</p>
  </li>
);

function Demo() {
  return (
    <>
      {PANELES.map((p) => (
        <div className="demo-estilo" data-estilo={p.slug} id={p.slug} key={p.slug}>
          <Seccion clase="demo-seccion demo-seccion--hero" tituladoPor={`h-${p.slug}`} alto={p.hero.pantalla ? 'pantalla' : undefined}>
            <Dividido proporcion={p.hero.proporcion} invertir={p.hero.invertir}>
              <div className="demo-presentacion">
                <p className="demo-eyebrow">{`${p.nombre} · ${p.hero.eyebrow}`}</p>
                <h2 className="demo-titulo" id={`h-${p.slug}`}>
                  {p.hero.titulo}
                </h2>
                <p className="demo-texto">{p.hero.texto}</p>
              </div>
              <div className="demo-medio" role="img" aria-label={`Espacio para: ${p.hero.medio}`}>
                <span className="demo-medio__nota" aria-hidden="true">{`Imagen: ${p.hero.medio}`}</span>
              </div>
            </Dividido>
          </Seccion>
          <Seccion clase="demo-seccion" tituladoPor={`p-${p.slug}`}>
            <h2 className="demo-subtitulo" id={`p-${p.slug}`}>
              {p.proceso.titulo}
            </h2>
            <Rejilla etiqueta="ul" columnas={p.proceso.columnas} minimo={p.proceso.minimo} separadores={p.proceso.separadores}>
              {p.proceso.items.map((it) => (
                <Celda key={it.titulo} it={it} clase="demo-celda" />
              ))}
            </Rejilla>
          </Seccion>
          <Seccion clase="demo-seccion" tituladoPor={`s-${p.slug}`}>
            <h2 className="demo-subtitulo" id={`s-${p.slug}`}>
              {p.servicios.titulo}
            </h2>
            <Bento etiqueta="ul">
              {p.servicios.items.map((it) => (
                <Celda key={it.titulo} it={it} clase="demo-celda demo-celda--bento" />
              ))}
            </Bento>
          </Seccion>
        </div>
      ))}
    </>
  );
}

const raiz = createRoot(document.querySelector('#demo')!);
flushSync(() => raiz.render(<Demo />));
