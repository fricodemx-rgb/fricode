// Pruebas propias del módulo 15 (layouts). Las ejecuta qa/run.mjs después de las pruebas generales.
//
//   1. Columnas por contenedor: en marcos de 360, 640 y 1040 px, Rejilla, Bento y Dividido tienen
//      exactamente las columnas esperadas en los 5 estilos (responden al contenedor, no a la pantalla).
//   2. Orden de lectura del dividido invertido: en ancho, B se ve a la izquierda; apilado, A va arriba;
//      el DOM (lectura y foco) no cambia nunca.
//   3. Sección: el contenido respeta --fc-ancho y --fc-margen, y data-fc-sangre ocupa todo el ancho.
//   4. Ritmo de sección de Fricode contra los datos de su CSS: 100 px a 390, 120 px a 700, 150 px a 1280.
//   5. Expansión del adaptador HTML: no queda ningún <fc-…> en la página; uno añadido después también se expande.
//   + Hojas de revisión por estilo (qa/revision/<estilo>.png).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Columnas esperadas por caso y ancho de marco (contenido = marco − 32 px de relleno).
//   rejilla m (16rem, máx 3):     328 → 1 · 608 → 2 · 1008 → 3
//   separadores s (13rem, máx 4): 328 → 1 · 608 → 2 · 1008 → 4
//   bento (34rem / 56rem):        328 → 1 · 608 → 2 · 1008 → 4
//   dividido (45rem):             328 → 1 · 608 → 1 · 1008 → 2
const ESPERADO = {
  rejilla: { 360: 1, 640: 2, 1040: 3 },
  separadores: { 360: 1, 640: 2, 1040: 4 },
  bento: { 360: 1, 640: 2, 1040: 4 },
  dividido: { 360: 1, 640: 1, 1040: 2 },
  invertido: { 360: 1, 640: 1, 1040: 2 },
};

export default async function pruebasPropias({ abrir, r, dirQa, url, revision }) {
  const resultados = [];
  const { ctx, page } = await abrir(revision, { ancho: 2400, alto: 1000 });

  // ── 1. Columnas por contenedor ─────────────────────────────────────────
  const medidas = await page.evaluate(() => {
    const pistas = (g) => getComputedStyle(g).gridTemplateColumns.split(' ').filter((t) => parseFloat(t) > 0).length;
    return [...document.querySelectorAll('[data-rev-caso]')].map((m) => {
      const caso = m.dataset.revCaso;
      const rejilla = m.querySelector('.fc-rejilla, .fc-bento__rejilla, .fc-dividido__rejilla');
      return {
        estilo: m.closest('[data-estilo]').dataset.estilo,
        caso,
        ancho: Number(m.dataset.revAncho),
        columnas: rejilla ? pistas(rejilla) : null,
      };
    });
  });
  const errCol = medidas.filter((x) => ESPERADO[x.caso] && x.columnas !== ESPERADO[x.caso][x.ancho]);
  const nCol = medidas.filter((x) => ESPERADO[x.caso]).length;
  resultados.push(
    r(
      'Columnas por contenedor',
      errCol.length ? 'falla' : 'ok',
      errCol.length
        ? errCol.map((x) => `${x.estilo} · ${x.caso} @${x.ancho}px: ${x.columnas} columnas (esperadas ${ESPERADO[x.caso][x.ancho]})`).join('; ')
        : `${nCol} mediciones (5 estilos × 5 casos × marcos de 360, 640 y 1040 px) con las columnas esperadas: rejilla 1/2/3, rejilla con separadores 1/2/4, bento 1/2/4, dividido apilado/apilado/2. La pantalla mide 2400 px en todas: solo cambia el contenedor.`,
      { medidas },
    ),
  );

  // ── 2. Orden de lectura del dividido invertido ─────────────────────────
  const orden = await page.evaluate(() =>
    [...document.querySelectorAll('[data-rev-caso="invertido"], [data-rev-caso="dividido"]')].map((m) => {
      const [a, b] = m.querySelectorAll('.fc-dividido__rejilla > *');
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      return {
        estilo: m.closest('[data-estilo]').dataset.estilo,
        caso: m.dataset.revCaso,
        ancho: Number(m.dataset.revAncho),
        domA: a.classList.contains('rev-celda--a'),
        aIzquierda: ra.left < rb.left - 1,
        aArriba: ra.bottom <= rb.top + 1,
      };
    }),
  );
  const errOrden = orden.filter((x) => {
    if (!x.domA) return true;
    if (x.ancho < 1040) return !x.aArriba;
    return x.caso === 'invertido' ? x.aIzquierda : !x.aIzquierda;
  });
  resultados.push(
    r(
      'Orden de lectura del dividido',
      errOrden.length ? 'falla' : 'ok',
      errOrden.length
        ? errOrden.map((x) => `${x.estilo} · ${x.caso} @${x.ancho}px: ${JSON.stringify(x)}`).join('; ')
        : `${orden.length} casos: A es siempre el primer hijo del DOM (orden de lectura y de foco). Apilado (360 y 640 px), A va arriba; en ancho (1040 px), A va a la izquierda y, invertido, a la derecha.`,
    ),
  );

  // ── 3. Sección: ancho de contenido y sangrado (marcos) ─────────────────
  const seccion = await page.evaluate(() =>
    [...document.querySelectorAll('[data-rev-caso="seccion"]')].map((m) => {
      const s = m.querySelector('.fc-seccion');
      const cs = getComputedStyle(s);
      const px = (v) => {
        const t = document.createElement('div');
        t.style.width = v;
        s.append(t);
        const w = t.getBoundingClientRect().width;
        t.remove();
        return w;
      };
      // Se resuelven los tokens del estilo en un hijo de la sección (los clamp dependen de la pantalla).
      const margen = px('var(--fc-margen)');
      const ancho = px('var(--fc-ancho)');
      const rs = s.getBoundingClientRect();
      const rc = s.querySelector('.rev-celda--contenido').getBoundingClientRect();
      const rg = s.querySelector('.rev-celda--sangre').getBoundingClientRect();
      return {
        estilo: m.closest('[data-estilo]').dataset.estilo,
        marco: Number(m.dataset.revAncho),
        seccion: rs.width,
        contenido: rc.width,
        izq: rc.left - rs.left,
        esperado: Math.min(rs.width - 2 * margen, ancho),
        sangre: rg.width,
        margen,
        padding: cs.paddingTop,
      };
    }),
  );
  const errSec = seccion.filter((x) => Math.abs(x.contenido - x.esperado) > 1 || Math.abs(x.sangre - x.seccion) > 1 || x.izq + 0.5 < x.margen);
  resultados.push(
    r(
      'Sección: ancho y sangrado',
      errSec.length ? 'falla' : 'ok',
      errSec.length
        ? errSec.map((x) => `${x.estilo} @${x.marco}px: ${JSON.stringify(x)}`).join('; ')
        : `${seccion.length} casos: el contenido mide min(ancho − 2 × margen, --fc-ancho) y deja al menos --fc-margen a cada lado; el hijo con data-fc-sangre mide todo el ancho de la sección.`,
      { seccion },
    ),
  );

  // Hojas de revisión
  const hojas = [];
  for (const slug of await page.$$eval('.rev-panel', (ps) => ps.map((p) => p.dataset.estilo))) {
    const destino = join(dirQa, 'revision', `${slug}.png`);
    writeFileSync(destino, await page.locator(`.rev-panel[data-estilo="${slug}"]`).screenshot());
    hojas.push(`revision/${slug}.png`);
  }
  await ctx.close();

  // ── 4. Ritmo de sección de Fricode contra los datos del sitio ──────────
  const ritmo = [];
  for (const [ancho, esperado] of [
    [390, 100],
    [700, 120],
    [1280, 150],
  ]) {
    const { ctx: c, page: p } = await abrir(url('demo.html'), { ancho, alto: 900 });
    const m = await p.evaluate(() => {
      const s = document.querySelector('#fricode .fc-seccion');
      const cs = getComputedStyle(s);
      const t = s.querySelector('.fc-dividido').getBoundingClientRect();
      const rs = s.getBoundingClientRect();
      return { padding: parseFloat(cs.paddingTop), margen: t.left - rs.left, contenido: t.width };
    });
    await c.close();
    ritmo.push({ ancho, esperado, ...m });
  }
  const errRitmo = ritmo.filter((x) => Math.abs(x.padding - x.esperado) > 1.5);
  resultados.push(
    r(
      'Ritmo de sección (datos de Fricode)',
      errRitmo.length ? 'falla' : 'ok',
      (errRitmo.length ? 'Fuera de los datos: ' : 'Coincide con el CSS del sitio (±1.5 px): ') +
        ritmo.map((x) => `${x.ancho}px → ${x.padding.toFixed(1)}px (dato ${x.esperado}), margen ${x.margen.toFixed(1)}px, contenido ${x.contenido.toFixed(0)}px`).join(' · ') +
        '. El 52px de tableta del sitio se ignora a propósito (ver tokens/semantica.json → _ritmo).',
      { ritmo },
    ),
  );

  // ── 5. Expansión del adaptador HTML ────────────────────────────────────
  {
    const { ctx: c, page: p } = await abrir(url('demo.html'));
    const res = await p.evaluate(() => {
      const restantes = document.querySelectorAll('fc-seccion, fc-rejilla, fc-bento, fc-dividido').length;
      const host = document.createElement('fc-rejilla');
      host.setAttribute('columnas', '2');
      host.innerHTML = '<div>a</div><div>b</div>';
      document.body.append(host);
      const nueva = document.body.lastElementChild;
      const ok = nueva.matches('div.fc-rejilla.fc-rejilla--2') && nueva.children.length === 2 && !document.querySelector('fc-rejilla');
      nueva.remove();
      return { restantes, ok, secciones: document.querySelectorAll('#demo .fc-seccion').length };
    });
    await c.close();
    resultados.push(
      r(
        'Expansión del adaptador HTML',
        res.restantes === 0 && res.ok ? 'ok' : 'falla',
        `Elementos <fc-…> que quedan tras cargar: ${res.restantes} (${res.secciones} secciones generadas). Un <fc-rejilla> añadido después ${res.ok ? 'también se expande a div.fc-rejilla con sus 2 hijos' : 'NO se expandió correctamente'}.`,
      ),
    );
  }

  resultados.push(r('Hojas de revisión', 'ok', `Generadas: ${hojas.join(', ')}`, { hojas }));
  return resultados;
}
