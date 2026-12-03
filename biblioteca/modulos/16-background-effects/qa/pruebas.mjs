// Pruebas propias del módulo 16 (fondos). Las ejecuta qa/run.mjs después de las pruebas generales.
//
//   1. Contraste del texto: el fondo nunca debe dejar ilegible el texto del estilo. Se mide sobre la zona
//      donde va el texto de un hero, en 4 cuadros congelados de la animación, con el color real de ink y muted.
//   2. Pausa fuera de pantalla: un fondo que salió de la vista no anima; uno visible sí.
//   3. Solo compositor: las animaciones solo tocan transform, opacity, translate, scale o rotate.
//   + Hojas de revisión por estilo (qa/revision/<estilo>.png) con todos los casos y cuadros.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FRACCIONES = [0, 0.25, 0.5, 0.75];
const AA = 4.5;
const TOLERANCIA = 0.05; // si el estilo ya falla sin fondo, el fondo no puede empeorarlo más de un 5 %
const PROPIEDADES_COMPOSITOR = new Set(['transform', 'opacity', 'translate', 'scale', 'rotate']);

const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminancia = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contraste = (l1, l2) => (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

/** Luminancias promedio por bloques de 4×4 px de la zona de texto (12–88 % de ancho, 20–75 % de alto). */
function bloques(png) {
  const { width: w, height: h, data } = png;
  const x0 = Math.round(w * 0.12), x1 = Math.round(w * 0.88), y0 = Math.round(h * 0.2), y1 = Math.round(h * 0.75);
  const res = [];
  for (let y = y0; y + 4 <= y1; y += 4)
    for (let x = x0; x + 4 <= x1; x += 4) {
      let r = 0, g = 0, b = 0;
      for (let dy = 0; dy < 4; dy++)
        for (let dx = 0; dx < 4; dx++) {
          const i = ((y + dy) * w + (x + dx)) * 4;
          r += data[i]; g += data[i + 1]; b += data[i + 2];
        }
      res.push(luminancia([r / 16, g / 16, b / 16]));
    }
  return res;
}

const congelar = (page, frac) =>
  page.evaluate((f) => {
    for (const a of document.getAnimations()) {
      a.pause();
      const d = Number(a.effect?.getComputedTiming().duration) || 0;
      a.currentTime = f * d;
    }
  }, frac);

export default async function pruebasPropias({ abrir, r, leerPng, dirQa, url, revision }) {
  const resultados = [];

  // ── 1 y hojas: contraste en cada estilo × caso × cuadro ──────────────────
  const { ctx, page } = await abrir(revision, { ancho: 1800, alto: 1000 });
  const estilos = await page.evaluate(() =>
    [...document.querySelectorAll('.rev-panel')].map((sec) => {
      const color = (v) => {
        const t = document.createElement('span');
        t.style.color = `var(${v})`;
        sec.append(t);
        const c = getComputedStyle(t).color.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
        t.remove();
        return c;
      };
      const fondo = getComputedStyle(sec.querySelector('.rev-lienzo')).backgroundColor.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
      return {
        slug: sec.dataset.estilo,
        nombre: sec.getAttribute('aria-label'),
        ink: color('--fc-ink'),
        muted: color('--fc-muted'),
        ground: fondo,
        casos: [...sec.querySelectorAll('.rev-celda')].map((f) => ({ id: f.querySelector('[data-rev-caso]').dataset.revCaso, nombre: f.querySelector('figcaption').textContent })),
      };
    }),
  );

  // capturas[slug][caso][frac] = png
  const capturas = {};
  for (const e of estilos) capturas[e.slug] = Object.fromEntries(e.casos.map((c) => [c.id, {}]));
  for (const f of FRACCIONES) {
    await congelar(page, f);
    for (const e of estilos)
      for (const c of e.casos) {
        const el = page.locator(`.rev-panel[data-estilo="${e.slug}"] [data-rev-caso="${c.id}"]`);
        capturas[e.slug][c.id][f] = await el.screenshot({ animations: 'allow' });
      }
  }
  await ctx.close();
  // Movimiento reducido: el estado estático que ve quien lo pide.
  const red = await abrir(revision, { ancho: 1800, alto: 1000, movimiento: 'reduce' });
  for (const e of estilos)
    for (const c of e.casos)
      capturas[e.slug][c.id].reducido = await red.page.locator(`.rev-panel[data-estilo="${e.slug}"] [data-rev-caso="${c.id}"]`).screenshot();
  await red.ctx.close();

  const problemas = [];
  const avisos = [];
  const tabla = {};
  for (const e of estilos) {
    const lg = luminancia(e.ground);
    const base = { ink: contraste(luminancia(e.ink), lg), muted: contraste(luminancia(e.muted), lg) };
    for (const rol of ['ink', 'muted'])
      if (base[rol] < AA) avisos.push(`${e.nombre}: "${rol}" ya da ${base[rol].toFixed(2)}:1 sobre su fondo liso, sin capas (problema del estilo, no del módulo)`);
    tabla[e.slug] = {};
    for (const c of e.casos) {
      const peor = { ink: Infinity, muted: Infinity };
      for (const k of [...FRACCIONES, 'reducido']) {
        const bl = bloques(leerPng(capturas[e.slug][c.id][k]));
        for (const rol of ['ink', 'muted']) {
          const lt = luminancia(e[rol]);
          for (const l of bl) peor[rol] = Math.min(peor[rol], contraste(lt, l));
        }
      }
      tabla[e.slug][c.id] = peor;
      // En intensidad alta solo se exige el texto principal (titulares): así lo documenta el README.
      const roles = c.id === 'firma-alta' ? ['ink'] : ['ink', 'muted'];
      for (const rol of roles) {
        const minimo = base[rol] >= AA ? AA : base[rol] * (1 - TOLERANCIA);
        if (peor[rol] < minimo) problemas.push(`${e.nombre} · ${c.nombre} · ${rol}: ${peor[rol].toFixed(2)}:1 (mínimo ${minimo.toFixed(2)}; sin fondo ${base[rol].toFixed(2)})`);
      }
    }
  }
  const n = estilos.reduce((s, e) => s + e.casos.length, 0);
  resultados.push(
    r(
      'Contraste del texto sobre el fondo',
      problemas.length ? 'falla' : 'ok',
      (problemas.length
        ? problemas.join('; ')
        : `${n} casos (5 estilos × 6 capas, firma y firma alta) en 4 cuadros de la animación + movimiento reducido: ink y muted mantienen AA (4.5:1) en la zona de texto, o no empeoran más de un 5 % donde el estilo ya fallaba sin fondo. En intensidad alta solo se exige ink.`) +
        (avisos.length ? ` Avisos: ${avisos.join('; ')}.` : ''),
      { tabla, avisos },
    ),
  );

  // Hojas de revisión
  const aUri = (png) => `data:image/png;base64,${png.toString('base64')}`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const hojas = [];
  for (const e of estilos) {
    const cols = [...FRACCIONES.map((f) => `${Math.round(f * 100)} % del ciclo`), 'Movimiento reducido'];
    const filas = e.casos
      .map((c) => {
        const t = tabla[e.slug][c.id];
        const celdas = [...FRACCIONES, 'reducido'].map((k) => `<td><img src="${aUri(capturas[e.slug][c.id][k])}"></td>`).join('');
        return `<tr><th>${esc(c.nombre)}<small>peor contraste · ink ${t.ink.toFixed(1)}:1 · muted ${t.muted.toFixed(1)}:1</small></th>${celdas}</tr>`;
      })
      .join('');
    const html = `<!doctype html><meta charset="utf-8"><style>
      body{margin:0;padding:32px 40px;background:#EDEDEA;font:13px/1.4 system-ui,sans-serif;color:#16181D;width:1720px}
      h1{margin:0;font-size:22px;font-weight:600}p{margin:4px 0 20px;color:#5A5F6A}
      table{border-collapse:separate;border-spacing:8px 10px}th{text-align:left;font-weight:600;width:230px;vertical-align:middle}
      th small{display:block;font-weight:400;color:#5A5F6A;margin-top:4px}thead th{font-weight:500;color:#5A5F6A;text-align:center;width:auto}
      img{width:280px;height:157px;display:block;border-radius:2px}</style>
      <h1>16 Background Effects · ${esc(e.nombre)}</h1>
      <p>Hoja de revisión visual. Cada capa sola (intensidad media) y la combinación firma, congeladas en fracciones exactas de su ciclo. Contraste medido en la zona de texto (bloques de 4×4 px).</p>
      <table><thead><tr><th></th>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${filas}</tbody></table>`;
    const h = await abrir('about:blank', { ancho: 1800, alto: 800, escala: 1 });
    await h.page.setContent(html);
    const destino = join(dirQa, 'revision', `${e.slug}.png`);
    writeFileSync(destino, await h.page.screenshot({ fullPage: true }));
    await h.ctx.close();
    hojas.push(`revision/${e.slug}.png`);
  }

  // ── 2. Pausa fuera de pantalla ──────────────────────────────────────────
  {
    const { ctx: c2, page: p2 } = await abrir(url('demo.html'), { ancho: 1280, alto: 900 });
    const estado = () =>
      p2.evaluate(() =>
        [...document.querySelectorAll('#demo .fc-fondo')].map((f) => ({
          visible: f.dataset.visible,
          corriendo: f.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length,
          total: f.getAnimations({ subtree: true }).length,
        })),
      );
    await p2.waitForTimeout(300);
    const arriba = await estado();
    await p2.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await p2.waitForTimeout(400);
    const abajo = await estado();
    await c2.close();
    const fallas = [];
    if (!(arriba[0].visible === 'true' && arriba[0].corriendo > 0)) fallas.push(`el primer fondo, visible al cargar, no anima (${JSON.stringify(arriba[0])})`);
    if (!(abajo[0].visible === 'false' && abajo[0].corriendo === 0)) fallas.push(`el primer fondo, fuera de pantalla, sigue animando (${JSON.stringify(abajo[0])})`);
    const ult = abajo.at(-1);
    if (!(ult.visible === 'true' && ult.corriendo > 0)) fallas.push(`el último fondo, visible al bajar, no anima (${JSON.stringify(ult)})`);
    const fuera = arriba.filter((x) => x.visible === 'false');
    resultados.push(
      r(
        'Pausa fuera de pantalla',
        fallas.length ? 'falla' : 'ok',
        fallas.length
          ? fallas.join('; ')
          : `Al cargar: ${arriba.filter((x) => x.corriendo > 0).length} fondo(s) animando y ${fuera.length} pausado(s) fuera de la vista (${fuera.reduce((s, x) => s + x.total, 0)} animaciones detenidas). Al bajar, el primero se pausa (0 de ${abajo[0].total} corriendo) y el último arranca (${ult.corriendo}).`,
      ),
    );
  }

  // ── 3. Solo compositor ──────────────────────────────────────────────────
  {
    const { ctx: c3, page: p3 } = await abrir(url('demo.html'));
    const props = await p3.evaluate(() => {
      const s = new Set();
      for (const a of document.getAnimations())
        for (const k of a.effect.getKeyframes()) for (const p of Object.keys(k)) if (!['offset', 'computedOffset', 'easing', 'composite'].includes(p)) s.add(p);
      return [...s];
    });
    await c3.close();
    const malas = props.filter((p) => !PROPIEDADES_COMPOSITOR.has(p));
    resultados.push(
      r('Solo compositor', malas.length ? 'falla' : 'ok', malas.length ? `Animan propiedades que repintan: ${malas.join(', ')}` : `Las animaciones solo tocan: ${props.join(', ')} (compositor, sin layout ni repintado por cuadro)`),
    );
  }

  resultados.push(r('Hojas de revisión', 'ok', `Generadas: ${hojas.join(', ')}`, { hojas }));
  return resultados;
}
