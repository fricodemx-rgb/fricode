// Pruebas propias del módulo 02 (glassmorphism). Las ejecuta qa/run.mjs después de las pruebas generales.
//
//   1. Contraste medido en el banco: cada tono (con y sin grano) sobre patrones de prueba (blanco, negro, rayas,
//      cuadros) y sobre la imagen del usuario de ese giro cuando ya existe. Se fotografía el fondo REAL que queda detrás de cada línea de texto (texto transparente) y se
//      compone píxel a píxel con el color real del texto (incluida su transparencia). Se exige ≥ 4.5:1 en el PEOR píxel.
//   2. Contraste en las secciones de la demo (sobre la imagen del usuario o, si falta, sobre el fondo del estilo): lo mismo con todo el texto que va sobre vidrio (titular, texto,
//      antetítulo, marca, enlaces, etiquetas y rótulos de campos), a 1280 y 390 px.
//   3. Tokens redefinidos dentro del vidrio: ink, strong, accent y foco = tinta del vidrio; muted = tinta al 80 %;
//      los botones de la biblioteca dentro del vidrio dan ≥ 4.5:1 entre su texto y su relleno.
//   4. Respaldos de accesibilidad: con transparencia reducida y con contraste alto el vidrio es opaco y sin desenfoque;
//      con colores forzados conserva el borde en CanvasText.
//   5. Objetivos táctiles del contenido: a 390 px táctil, lo interactivo dentro del vidrio mide ≥ 44 × 44 px.
//   6. Expansión del adaptador HTML.
//   7. Imágenes del usuario: cuántas secciones de la demo ya tienen su imagen (pendiente mientras falte alguna).
//   + Hojas de revisión por estilo (qa/revision/<estilo>.png).
import { join } from 'node:path';
import { writeFileSync } from 'node:fs';

const AA = 4.5;
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminancia = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contraste = (a, b) => {
  const [l1, l2] = [luminancia(a), luminancia(b)];
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};
/** "rgb(…)", "rgba(…)" o "color(srgb r g b / a)" → [r, g, b, a] en 0–255 y 0–1. */
function parsearColor(txt) {
  const n = txt.match(/-?\d*\.?\d+(e-?\d+)?/g).map(Number);
  if (txt.startsWith('color(')) return [n[0] * 255, n[1] * 255, n[2] * 255, n[3] ?? 1];
  return [n[0], n[1], n[2], n[3] ?? 1];
}

/**
 * En la página abierta: devuelve las cajas de línea (coordenadas de documento) y el color de cada texto
 * que coincide con `selector`. Las cajas salen de Range.getClientRects (una por línea), no del bloque.
 */
const medirTextos = (page, selector) =>
  page.evaluate((sel) => {
    const res = [];
    for (const el of document.querySelectorAll(sel)) {
      const vidrio = el.closest('.fc-vidrio');
      if (!vidrio || !el.offsetParent) continue;
      const rango = document.createRange();
      rango.selectNodeContents(el);
      const cajas = [...rango.getClientRects()]
        .filter((c) => c.width > 2 && c.height > 2)
        .map((c) => ({ x: c.left + scrollX, y: c.top + scrollY, w: c.width, h: c.height }));
      if (!cajas.length) continue;
      const marco = el.closest('[data-rev-fondo]');
      res.push({
        estilo: el.closest('[data-estilo]').dataset.estilo,
        tono: vidrio.classList.contains('fc-vidrio--oscuro') ? 'oscuro' : 'claro',
        grano: vidrio.classList.contains('fc-vidrio--grano'),
        fondo: marco?.dataset.revFondo ?? 'seccion',
        texto: (el.textContent || '').trim().slice(0, 28),
        clase: el.className || el.tagName.toLowerCase(),
        color: getComputedStyle(el).color,
        cajas,
      });
    }
    return res;
  }, selector);

/** Peor contraste entre el color del texto (compuesto sobre cada píxel) y el fondo real en sus cajas. */
function peorContraste(png, t) {
  const [tr, tg, tb, ta] = parsearColor(t.color);
  const { width: w, height: h, data } = png;
  let peor = Infinity;
  for (const c of t.cajas) {
    const x0 = Math.max(0, Math.floor(c.x)), x1 = Math.min(w, Math.ceil(c.x + c.w));
    const y0 = Math.max(0, Math.floor(c.y)), y1 = Math.min(h, Math.ceil(c.y + c.h));
    for (let y = y0; y < y1; y++)
      for (let x = x0; x < x1; x++) {
        const i = (y * w + x) * 4;
        const fondo = [data[i], data[i + 1], data[i + 2]];
        const txt = [tr * ta + fondo[0] * (1 - ta), tg * ta + fondo[1] * (1 - ta), tb * ta + fondo[2] * (1 - ta)];
        const k = contraste(txt, fondo);
        if (k < peor) peor = k;
      }
  }
  return peor;
}

/**
 * Alarga la ventana hasta el alto de la página y espera a que la geometría se estabilice. Sin esto, la captura
 * de página completa redimensiona la ventana DESPUÉS de medir: lo que usa vh (la escena) se mueve y las cajas
 * medidas ya no coinciden con la foto.
 */
async function ventanaCompleta(page) {
  const ancho = page.viewportSize().width;
  for (let i = 0, alto = 0; i < 4; i++) {
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    if (h === alto) break;
    alto = h;
    await page.setViewportSize({ width: ancho, height: h });
    await page.waitForTimeout(150);
  }
  await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((ok) => (i.onload = i.onerror = ok))))));
}

const SIN_TEXTO = (sel) => `${sel} { color: transparent !important; text-shadow: none !important; }`;

export default async function pruebasPropias({ abrir, r, leerPng, dirQa, url, revision }) {
  const resultados = [];

  // ── 1. Contraste medido en el banco + hojas ────────────────────────────
  const hojas = [];
  {
    const { ctx, page } = await abrir(revision, { ancho: 1800, alto: 1000, movimiento: 'reduce' });
    await ventanaCompleta(page);
    // Hojas de revisión (DPR 2), con el texto visible.
    {
      const { ctx: c2, page: p2 } = await abrir(revision, { ancho: 1800, alto: 1000, movimiento: 'reduce', escala: 2 });
      for (const sec of await p2.$$('.rev-panel')) {
        const slug = await sec.getAttribute('data-estilo');
        writeFileSync(join(dirQa, 'revision', `${slug}.png`), await sec.screenshot());
        hojas.push(`revision/${slug}.png`);
      }
      await c2.close();
    }
    const textos = await medirTextos(page, '.rev-tinta, .rev-sec');
    await page.addStyleTag({ content: SIN_TEXTO('.rev-tinta, .rev-sec') });
    await page.waitForTimeout(100);
    const png = leerPng(await page.screenshot());
    await ctx.close();

    const tabla = {};
    const fallas = [];
    for (const t of textos) {
      const k = peorContraste(png, t);
      const rol = t.clase.includes('rev-sec') ? 'secundario' : 'principal';
      const clave = `${t.estilo} · ${t.tono}${t.grano ? ' + grano' : ''}`;
      tabla[clave] ??= { principal: Infinity, secundario: Infinity, peorFondo: {} };
      if (k < tabla[clave][rol]) {
        tabla[clave][rol] = +k.toFixed(2);
        tabla[clave].peorFondo[rol] = t.fondo;
      }
      if (k < AA) fallas.push(`${clave} · ${t.fondo} · ${rol}: ${k.toFixed(2)}:1`);
    }
    const resumen = Object.entries(tabla)
      .map(([c, v]) => `${c}: ${v.principal.toFixed(2)} / ${v.secundario.toFixed(2)} (${v.peorFondo.secundario})`)
      .join(' · ');
    resultados.push(
      r(
        'Contraste medido sobre fondos difíciles',
        fallas.length ? 'falla' : 'ok',
        (fallas.length ? `Por debajo de ${AA}:1 — ${fallas.join('; ')}. ` : '') +
          `${textos.length} textos (5 estilos × 4 variantes × fondos [${[...new Set(textos.map((t) => t.fondo))].join(', ')}] × principal y secundario), peor píxel detrás de cada línea compuesto con el color real del texto. Peor principal / secundario (fondo del peor secundario): ${resumen}`,
        { tabla },
      ),
    );
  }

  // ── 2. Contraste en las escenas de la demo ─────────────────────────────
  {
    const SEL = '.fc-vidrio .demo-eyebrow, .fc-vidrio .demo-titulo, .fc-vidrio .demo-texto, .fc-vidrio .demo-marca, .fc-vidrio .demo-enlaces a, .demo-etiqueta, .fc-vidrio .fc-campo__etiqueta';
    const fallas = [];
    const peores = [];
    let n = 0;
    for (const [ancho, tactil] of [[1280, false], [390, true]]) {
      const { ctx, page } = await abrir(url('demo.html'), { ancho, alto: 900, movimiento: 'reduce', tactil });
      await ventanaCompleta(page);
      const textos = await medirTextos(page, SEL);
      await page.addStyleTag({ content: SIN_TEXTO(SEL) + SIN_TEXTO('.fc-vidrio .fc-campo__opcional') });
      await page.waitForTimeout(100);
      const png = leerPng(await page.screenshot());
      await ctx.close();
      const porEstilo = {};
      for (const t of textos) {
        n++;
        const k = peorContraste(png, t);
        if (!porEstilo[t.estilo] || k < porEstilo[t.estilo].k) porEstilo[t.estilo] = { k, texto: t.texto };
        if (k < AA) fallas.push(`${ancho}px · ${t.estilo} · «${t.texto}»: ${k.toFixed(2)}:1`);
      }
      peores.push(`${ancho}px → ${Object.entries(porEstilo).map(([e, v]) => `${e} ${v.k.toFixed(2)} («${v.texto}»)`).join(', ')}`);
    }
    resultados.push(
      r(
        'Contraste en las secciones de la demo',
        fallas.length ? 'falla' : 'ok',
        (fallas.length ? `Por debajo de ${AA}:1 — ${fallas.join('; ')}. ` : '') +
          `${n} textos sobre vidrio (titular, texto, antetítulo, marca, enlaces, etiquetas y rótulos de campos) a 1280 y 390 px, peor píxel de su fondo real (la imagen del usuario donde ya existe; si no, el fondo liso del estilo). Peor por estilo: ${peores.join(' · ')}`,
      ),
    );
  }

  // ── 3. Tokens redefinidos dentro del vidrio ────────────────────────────
  {
    const { ctx, page } = await abrir(url('demo.html'), { movimiento: 'reduce' });
    const res = await page.evaluate(() => {
      const leer = (el, valor, prop = 'color') => {
        const s = document.createElement('span');
        s.style[prop] = valor;
        el.append(s);
        const c = getComputedStyle(s)[prop];
        s.remove();
        return c;
      };
      const vidrios = [...document.querySelectorAll('.fc-vidrio')].map((v) => {
        const tinta = leer(v, 'var(--fc-vidrio-tinta)');
        return {
          estilo: v.closest('[data-estilo]').dataset.estilo,
          tono: v.classList.contains('fc-vidrio--oscuro') ? 'oscuro' : 'claro',
          tinta,
          ink: leer(v, 'var(--fc-ink)'),
          strong: leer(v, 'var(--fc-strong)'),
          accent: leer(v, 'var(--fc-accent)'),
          foco: leer(v, 'var(--fc-foco)'),
          muted: leer(v, 'var(--fc-muted)'),
        };
      });
      const botones = [...document.querySelectorAll('.fc-vidrio .fc-boton')].map((b) => ({
        estilo: b.closest('[data-estilo]').dataset.estilo,
        texto: b.textContent.trim(),
        solido: b.classList.contains('fc-boton--solido'),
        color: getComputedStyle(b).color,
        relleno: getComputedStyle(b, '::before').backgroundColor,
      }));
      return { vidrios, botones };
    });
    await ctx.close();
    const fallas = [];
    for (const v of res.vidrios) {
      for (const k of ['ink', 'strong', 'accent', 'foco']) if (v[k] !== v.tinta) fallas.push(`${v.estilo} · ${v.tono}: --fc-${k} = ${v[k]} (tinta ${v.tinta})`);
      const m = parsearColor(v.muted);
      const t = parsearColor(v.tinta);
      if (Math.abs(m[3] - 0.8) > 0.01 || m.slice(0, 3).some((c, i) => Math.abs(c - t[i]) > 1)) fallas.push(`${v.estilo} · ${v.tono}: --fc-muted = ${v.muted} (esperado: tinta al 80 %)`);
    }
    const sol = res.botones.filter((b) => b.solido);
    for (const b of sol) {
      const k = contraste(parsearColor(b.color), parsearColor(b.relleno));
      if (k < AA) fallas.push(`${b.estilo} · botón «${b.texto}»: ${k.toFixed(2)}:1 entre texto y relleno`);
    }
    resultados.push(
      r(
        'Tokens redefinidos dentro del vidrio',
        fallas.length ? 'falla' : 'ok',
        fallas.length
          ? fallas.join('; ')
          : `${res.vidrios.length} vidrios de la demo: --fc-ink, --fc-strong, --fc-accent y --fc-foco valen la tinta del vidrio y --fc-muted es la tinta al 80 %. ${sol.length} botones sólidos de la biblioteca dentro del vidrio dan ≥ ${AA}:1 entre su texto y su relleno (sin tocar el módulo 14).`,
        res,
      ),
    );
  }

  // ── 4. Respaldos de accesibilidad ──────────────────────────────────────
  {
    const casos = [
      { nombre: 'transparencia reducida', features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }] },
      { nombre: 'contraste alto', features: [{ name: 'prefers-contrast', value: 'more' }] },
      { nombre: 'colores forzados', features: [{ name: 'forced-colors', value: 'active' }] },
    ];
    const detalle = [];
    let ok = true;
    for (const c of casos) {
      const { ctx, page } = await abrir(revision, { ancho: 1800, alto: 1000, movimiento: 'reduce' });
      const cdp = await ctx.newCDPSession(page);
      await cdp.send('Emulation.setEmulatedMedia', { features: c.features });
      await page.waitForTimeout(150);
      const res = await page.evaluate((forzado) => {
        const lienzo = document.createElement('span');
        lienzo.style.color = 'CanvasText';
        document.body.append(lienzo);
        const canvasText = getComputedStyle(lienzo).color;
        lienzo.remove();
        const malos = [];
        const vs = [...document.querySelectorAll('.fc-vidrio')];
        for (const v of vs) {
          const s = getComputedStyle(v);
          const alfa = (s.backgroundColor.match(/[\d.]+/g) || []).map(Number)[3] ?? 1;
          if (forzado) {
            if (s.borderTopStyle !== 'solid' || parseFloat(s.borderTopWidth) < 1 || s.borderTopColor !== canvasText) malos.push(`borde ${s.borderTopStyle} ${s.borderTopColor}`);
          } else {
            if (s.backdropFilter !== 'none') malos.push(`backdrop-filter ${s.backdropFilter}`);
            if (alfa < 1) malos.push(`fondo ${s.backgroundColor}`);
            const grano = getComputedStyle(v, '::before');
            if (v.classList.contains('fc-vidrio--grano') && grano.display !== 'none') malos.push('grano visible');
          }
        }
        return { n: vs.length, malos: [...new Set(malos)] };
      }, c.nombre === 'colores forzados');
      await ctx.close();
      if (res.malos.length) ok = false;
      detalle.push(
        `${c.nombre}: ${res.malos.length ? 'FALLA ' + res.malos.join(', ') : c.nombre === 'colores forzados' ? `${res.n} vidrios con borde sólido en CanvasText` : `${res.n} vidrios opacos, sin desenfoque y sin grano`}`,
      );
    }
    detalle.push('Sin soporte de backdrop-filter (@supports): no se puede emular en Chromium; no probado aquí');
    resultados.push(r('Respaldos de accesibilidad', ok ? 'ok' : 'falla', detalle.join(' · ')));
  }

  // ── 5. Objetivos táctiles del contenido ────────────────────────────────
  {
    const { ctx, page } = await abrir(url('demo.html'), { ancho: 390, alto: 844, tactil: true, movimiento: 'reduce' });
    const res = await page.evaluate(() => {
      const els = [...document.querySelectorAll('.fc-vidrio :is(a, button, input, select, textarea)')].filter((e) => e.offsetParent && getComputedStyle(e).visibility !== 'hidden');
      const chicos = els
        .map((e) => ({ e, r: e.getBoundingClientRect() }))
        .filter(({ r }) => r.width < 44 - 0.5 || r.height < 44 - 0.5)
        .map(({ e, r }) => `${e.tagName.toLowerCase()} «${(e.textContent || e.name || '').trim().slice(0, 20)}» ${r.width.toFixed(0)}×${r.height.toFixed(0)}`);
      return { n: els.length, chicos };
    });
    await ctx.close();
    resultados.push(
      r(
        'Objetivos táctiles del contenido',
        res.chicos.length ? 'falla' : 'ok',
        res.chicos.length ? `Menores de 44 × 44 px: ${res.chicos.join('; ')}` : `${res.n} objetivos dentro del vidrio a 390 px táctil, todos ≥ 44 × 44 px (los enlaces de la navegación se ocultan en móvil).`,
      ),
    );
  }

  // ── 6. Expansión del adaptador HTML ────────────────────────────────────
  {
    const { ctx, page } = await abrir(url('demo.html'));
    const res = await page.evaluate(() => {
      const restantes = document.querySelectorAll('fc-vidrio').length;
      const host = document.createElement('fc-vidrio');
      host.setAttribute('etiqueta', 'aside');
      host.setAttribute('tono', 'oscuro');
      host.setAttribute('grano', '');
      host.innerHTML = '<p>a</p><p>b</p>';
      document.body.append(host);
      const nueva = document.body.lastElementChild;
      const ok = nueva.matches('aside.fc-vidrio.fc-vidrio--oscuro.fc-vidrio--grano') && nueva.children.length === 2 && !document.querySelector('fc-vidrio');
      nueva.remove();
      return { restantes, ok, vidrios: document.querySelectorAll('#demo .fc-vidrio').length };
    });
    await ctx.close();
    resultados.push(
      r(
        'Expansión del adaptador HTML',
        res.restantes === 0 && res.ok ? 'ok' : 'falla',
        `Elementos <fc-vidrio> que quedan tras cargar: ${res.restantes} (${res.vidrios} vidrios generados). Uno añadido después ${res.ok ? 'también se expande a aside.fc-vidrio con sus 2 hijos' : 'NO se expandió correctamente'}.`,
      ),
    );
  }

  // ── 7. Imágenes del usuario ────────────────────────────────────────────
  {
    const { ctx, page } = await abrir(url('demo.html'));
    const res = await page.evaluate(() => ({
      con: [...document.querySelectorAll('.demo-escena:not(.demo-escena--pendiente)')].map((s) => s.dataset.estilo),
      sin: [...document.querySelectorAll('.demo-pendiente')].map((p) => p.textContent.replace('Imagen pendiente · ', '')),
    }));
    await ctx.close();
    resultados.push(
      r(
        'Imágenes del usuario',
        res.sin.length ? 'pendiente' : 'ok',
        res.sin.length
          ? `${res.con.length} de ${res.con.length + res.sin.length} secciones con su imagen. Faltan: ${res.sin.join(', ')}. Nada se genera: el hueco se ve vacío y marcado.`
          : `Las ${res.con.length} secciones de la demo usan la imagen que mandó el usuario.`,
        res,
      ),
    );
  }

  resultados.push(r('Hojas de revisión', 'ok', `Generadas: ${hojas.join(', ')}`, { hojas }));
  return resultados;
}
