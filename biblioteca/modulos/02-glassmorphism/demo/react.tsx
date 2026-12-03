/** Demo con el adaptador React: mismo contenido y mismo resultado que la demo HTML. */
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Vidrio } from '../react';
import { Boton } from '../../14-premium-buttons/react';
import { Campo, Formulario } from '../../19-forms/react';
import { iniciarRegistro } from '../../../nucleo/registro';
import { BUSQUEDA, PANELES, type Panel } from './datos';
import { imagen, rutaImagen } from './imagenes';

iniciarRegistro();

// En la demo nada se envía de verdad.
document.addEventListener('submit', (e) => e.preventDefault());

function Escena({ p }: { p: Panel }) {
  const url = imagen(p.giro, 'hero');
  return (
    <section className={`demo-escena${url ? '' : ' demo-escena--pendiente'}`} data-estilo={p.slug} id={p.slug} aria-labelledby={`t-${p.slug}`}>
      {url ? <img className="demo-fondo" src={url} alt="" decoding="async" /> : <p className="demo-pendiente">{`Imagen pendiente · ${rutaImagen(p.giro, 'hero')}`}</p>}
      <Vidrio etiqueta="nav" tono={p.nav.tono} forma="pildora" relleno="compacto" etiquetaAccesible={`Navegación de ejemplo · ${p.nombre}`} clase="demo-nav">
        <span className="demo-marca">{p.nav.marca}</span>
        <ul className="demo-enlaces">
          {p.nav.enlaces.map((t) => (
            <li key={t}>
              <a href={`#${p.slug}`}>{t}</a>
            </li>
          ))}
        </ul>
        <Boton variante="solido" icono="ninguno" href={`#${p.slug}`} etiqueta={p.nav.boton} />
      </Vidrio>
      <div className="demo-cuerpo">
        <Vidrio etiqueta="article" tono={p.tarjeta.tono} grano={p.tarjeta.grano} sombra relleno="amplio" tituladoPor={`t-${p.slug}`} clase="demo-tarjeta">
          <p className="demo-eyebrow">{`${p.nombre} · ${p.tarjeta.eyebrow}`}</p>
          <h2 className="demo-titulo" id={`t-${p.slug}`}>
            {p.tarjeta.titulo}
          </h2>
          <p className="demo-texto">{p.tarjeta.texto}</p>
          <div className="demo-acciones">
            <Boton variante="solido" icono="flecha" href={`#${p.slug}`} etiqueta={p.tarjeta.botones[0]} />
            <Boton variante="fantasma" icono="ninguno" href={`#${p.slug}`} etiqueta={p.tarjeta.botones[1]} />
          </div>
        </Vidrio>
        <ul className="demo-etiquetas" aria-label="Especialidades">
          {p.etiquetas.items.map((t) => (
            <li key={t}>
              <Vidrio tono={p.etiquetas.tono} forma="pildora" relleno="compacto" clase="demo-etiqueta">
                {t}
              </Vidrio>
            </li>
          ))}
        </ul>
        {p.busqueda && (
          <Vidrio tono={p.busqueda.tono} relleno="normal" sombra clase="demo-busqueda">
            <Formulario etiquetaAccesible={p.busqueda.etiqueta}>
              <Campo {...BUSQUEDA.llegada} requerido />
              <Campo {...BUSQUEDA.salida} requerido />
              <Campo {...BUSQUEDA.huespedes} requerido />
              <div className="demo-busqueda__accion">
                <Boton variante="solido" icono="flecha" tipo="submit" etiqueta={p.busqueda.boton} />
              </div>
            </Formulario>
          </Vidrio>
        )}
      </div>
    </section>
  );
}

const raiz = createRoot(document.querySelector('#demo')!);
flushSync(() =>
  raiz.render(
    <>
      {PANELES.map((p) => (
        <Escena p={p} key={p.slug} />
      ))}
    </>,
  ),
);
