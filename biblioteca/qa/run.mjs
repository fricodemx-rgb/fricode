// Pipeline de QA de la Biblioteca Premium Frontend.
//
// Uso:  npm run qa              → construye y prueba todos los módulos
//       npm run qa -- 14        → solo los módulos cuyo id/carpeta empiece por "14"
//       npm run qa:aprobar      → igual, y guarda las capturas actuales como referencia de regresión visual
//
// Por módulo escribe en modulos/<m>/qa/: resultado.json, reporte.md, historial.jsonl (una línea por ejecución),
// capturas/ (4 anchos), referencia/ (línea base aprobada) y revision/ (hojas de revisión visual para el director y el usuario).
//
// Reglas de honestidad:
//   - Una prueba que no se pudo ejecutar se reporta "no ejecutado", nunca "ok".
//   - Lo que requiere una decisión humana (línea base visual, evaluación visual) se reporta "pendiente".
//   - El código de salida solo es 0 si no hay ninguna "falla".

import { chromium, firefox, webkit } from 'playwright';
import { preview, build } from 'vite';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { gzipSync } from 'node:zlib';
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, copyFileSync, appendFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { verificarContrato } from '../scripts/contrato.mjs';
import { evaluarEstado } from '../scripts/estados.mjs';

const require = createRequire(import.meta.url);
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const aprobar = args.includes('--aprobar');
const filtro = args.find((a) => !a.startsWith('--'));

const ANCHOS = [390, 768, 1280, 1920];
const UMBRAL_DIFF = 0.001; // regresión visual: 0.1 % de píxeles distintos como máximo
const UMBRAL_ESTADO = 0.02; // un estado "se ve" si los píxeles que cambian equivalen al menos al 2 % del área del botón
const FPS_MIN = 55;
const LONG_TASK_MS = 50;
const TACTIL_MIN = 44;
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const RUBRICA = JSON.parse(readFileSync(join(raiz, 'qa', 'rubrica.json'), 'utf8'));

const modulos = readdirSync(join(raiz, 'modulos'))
  .filter((d) => existsSync(join(raiz, 'modulos', d, 'modulo.json')))
  .filter((d) => !filtro || d.startsWith(filtro));

const servidor = await preview({ root: raiz, logLevel: 'warn', preview: { port: 4317, strictPort: true, open: false } });
const BASE = 'http://localhost:4317';
const navegador = await chromium.launch();

const r = (nombre, estado, detalle, datos) => ({ nombre, estado, detalle, ...(datos ? { datos } : {}) });

async function abrir(url, { ancho = 1280, alto = 900, movimiento = 'no-preference', escala = 1, tactil = false } = {}) {
  const ctx = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    reducedMotion: movimiento,
    deviceScaleFactor: escala,
    ...(tactil ? { hasTouch: true, isMobile: true } : {}),
  });
  const page = await ctx.newPage();
  const errores = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') errores.push(`${msg.type()}: ${msg.text()}`);
  });
  page.on('pageerror', (e) => errores.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (req) => errores.push(`requestfailed: ${req.url()} (${req.failure()?.errorText})`));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page, errores };
}

const leerPng = (buf) => PNG.sync.read(buf);
function diferencia(bufA, bufB) {
  const a = leerPng(bufA);
  const b = leerPng(bufB);
  // Tamaños distintos = todo distinto (nunca NaN: una comparación imposible no puede pasar en silencio).
  if (a.width !== b.width || a.height !== b.height) return { n: Math.max(a.width * a.height, b.width * b.height), ratio: 1, tamano: `${a.width}×${a.height} vs ${b.width}×${b.height}` };
  const diff = new PNG({ width: a.width, height: a.height });
  const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 });
  return { n, ratio: n / (a.width * a.height), diff: PNG.sync.write(diff) };
}

// ── Pruebas ──────────────────────────────────────────────────────────

async function pruebaConsola(paginas) {
  const detalle = [];
  let total = 0;
  for (const [nombre, url] of Object.entries(paginas)) {
    const { ctx, page, errores } = await abrir(url);
    // Además de la consola, se lee el registro de errores propio de la biblioteca (nucleo/registro.ts).
    const registrados = await page.evaluate(() => (window.__fcErrores ?? []).map((e) => e.mensaje));
    await ctx.close();
    const todos = [...errores, ...registrados.map((m) => `registro: ${m}`)];
    total += todos.length;
    detalle.push(`${nombre}: ${todos.length ? todos.join(' | ') : '0 errores, 0 warnings, 0 peticiones fallidas'}`);
  }
  return r('Consola limpia', total ? 'falla' : 'ok', detalle.join(' · '));
}

async function pruebaRegistro(url) {
  // Autoprueba del registro de errores: se provoca un error y una promesa rechazada a propósito
  // y se comprueba que quedan registrados y que el panel de alerta aparece.
  const { ctx, page } = await abrir(url);
  await page.evaluate(() => {
    setTimeout(() => {
      throw new Error('fc-autoprueba-error');
    });
    Promise.reject(new Error('fc-autoprueba-promesa'));
  });
  await page.waitForTimeout(200);
  const res = await page.evaluate(() => ({
    mensajes: (window.__fcErrores ?? []).map((e) => e.mensaje),
    panel: !!document.querySelector('aside[role="alert"]') && document.querySelector('aside[role="alert"]').textContent.includes('fc-autoprueba'),
  }));
  await ctx.close();
  const error = res.mensajes.some((m) => m.includes('fc-autoprueba-error'));
  const promesa = res.mensajes.some((m) => m.includes('fc-autoprueba-promesa'));
  const ok = error && promesa && res.panel;
  return r('Registro de errores', ok ? 'ok' : 'falla', `Error provocado: ${error ? 'registrado' : 'NO registrado'} · promesa rechazada: ${promesa ? 'registrada' : 'NO registrada'} · panel de alerta: ${res.panel ? 'visible' : 'NO visible'}`);
}

async function pruebaVisual(url, dirQa) {
  const dirActual = join(dirQa, 'capturas');
  const dirRef = join(dirQa, 'referencia');
  rmSync(dirActual, { recursive: true, force: true });
  mkdirSync(dirActual, { recursive: true });
  const fallas = [];
  const sinRef = [];
  const detalle = [];
  for (const ancho of ANCHOS) {
    // Capturas estables: sin movimiento y con las fuentes ya cargadas.
    const { ctx, page } = await abrir(url, { ancho, movimiento: 'reduce' });
    const archivo = `${ancho}.png`;
    await page.screenshot({ path: join(dirActual, archivo), fullPage: true, animations: 'disabled', caret: 'hide' });
    await ctx.close();
    const refPath = join(dirRef, archivo);
    if (aprobar) {
      mkdirSync(dirRef, { recursive: true });
      copyFileSync(join(dirActual, archivo), refPath);
    }
    if (!existsSync(refPath)) {
      sinRef.push(ancho);
      continue;
    }
    const d = diferencia(readFileSync(join(dirActual, archivo)), readFileSync(refPath));
    if (d.tamano) fallas.push(`${ancho}px: tamaño distinto (${d.tamano})`);
    else if (d.ratio > UMBRAL_DIFF) {
      writeFileSync(join(dirActual, `${ancho}.diff.png`), d.diff);
      fallas.push(`${ancho}px: ${(d.ratio * 100).toFixed(2)} % distinto`);
    } else detalle.push(`${ancho}px ${(d.ratio * 100).toFixed(3)} %`);
  }
  if (fallas.length) return r('Visual (4 anchos)', 'falla', fallas.join('; '));
  if (sinRef.length) return r('Visual (4 anchos)', 'pendiente', `Sin referencia aprobada para ${sinRef.join(', ')} px. Revisa qa/capturas y ejecuta npm run qa:aprobar.`);
  return r('Visual (4 anchos)', 'ok', `Coincide con la referencia de regresión: ${detalle.join(', ')}`);
}

async function pruebaDesbordamiento(paginas) {
  const fallas = [];
  for (const [nombre, url] of Object.entries(paginas)) {
    for (const ancho of ANCHOS) {
      const { ctx, page } = await abrir(url, { ancho, movimiento: 'reduce' });
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (extra > 0) fallas.push(`${nombre} ${ancho}px: ${extra}px de scroll horizontal`);
      await ctx.close();
    }
  }
  return r('Sin scroll horizontal', fallas.length ? 'falla' : 'ok', fallas.length ? fallas.join('; ') : `${Object.keys(paginas).join(' y ')}: sin desbordamiento en ${ANCHOS.join(', ')} px`);
}

async function pruebaAccesibilidad(paginas) {
  const todas = [];
  const detalle = [];
  for (const [nombre, url] of Object.entries(paginas)) {
    const { ctx, page } = await abrir(url);
    await page.addScriptTag({ content: AXE });
    const res = await page.evaluate(async () => {
      // @ts-ignore
      const out = await window.axe.run(document, { resultTypes: ['violations'], runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } });
      return out.violations.map((v) => ({ id: v.id, impacto: v.impact, nodos: v.nodes.length, ayuda: v.help }));
    });
    await ctx.close();
    todas.push(...res.map((v) => ({ ...v, pagina: nombre })));
    detalle.push(`${nombre}: ${res.length ? res.map((v) => `${v.id} (${v.impacto}, ${v.nodos})`).join(', ') : '0 violaciones'}`);
  }
  const graves = todas.filter((v) => v.impacto === 'serious' || v.impacto === 'critical');
  return r('Accesibilidad (axe)', graves.length ? 'falla' : 'ok', `WCAG 2.2 A/AA + buenas prácticas. ${detalle.join(' · ')}`, todas);
}

async function pruebaClicDeshabilitado(paginas) {
  // Ningún control deshabilitado (<button disabled> o <a aria-disabled>) debe hacer llegar un clic
  // a los listeners de la página ni navegar.
  const detalle = [];
  let fugas = 0;
  for (const [nombre, url] of Object.entries(paginas)) {
    const { ctx, page } = await abrir(url, { movimiento: 'reduce' });
    await page.evaluate(() => {
      window.__clicsDeshabilitados = 0;
      document.addEventListener('click', (ev) => {
        if (ev.target.closest('.fc-boton:is(:disabled, [aria-disabled="true"])')) window.__clicsDeshabilitados++;
      });
    });
    const urlAntes = page.url();
    const objetivos = await page.$$('.fc-boton:is(:disabled, [aria-disabled="true"])');
    for (const el of objetivos) await el.click({ force: true });
    const n = await page.evaluate(() => window.__clicsDeshabilitados);
    const navego = page.url() !== urlAntes;
    await ctx.close();
    fugas += n + (navego ? 1 : 0);
    detalle.push(`${nombre}: ${objetivos.length} deshabilitados clicados, ${n} clics llegaron a la página${navego ? ', NAVEGÓ' : ''}`);
  }
  return r('Clic en deshabilitado', fugas ? 'falla' : 'ok', detalle.join(' · '));
}

async function pruebaTeclado(url) {
  const { ctx, page } = await abrir(url);
  const SEL = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';
  // Un grupo de radios (mismo name en el mismo form) es UNA parada de Tab: se entra con Tab y se recorre con flechas.
  // Se cuenta una parada por grupo (la del radio marcado o, si no hay, la del primero), no un radio por parada.
  const total = await page.evaluate((s) => {
    const paradas = new Set();
    for (const el of document.querySelectorAll(s)) {
      if (el.matches('input[type="radio"]')) paradas.add(`radio:${el.form ? [...document.forms].indexOf(el.form) : -1}:${el.name}`);
      else paradas.add(el);
    }
    return paradas.size;
  }, SEL);
  const sinFoco = [];
  const visitados = new Set();
  // Algunos controles tienen paradas internas (un <input type="date"> recorre día, mes y año con Tab):
  // se presiona Tab hasta visitar todo o hasta 3 veces el total, no exactamente una vez por elemento.
  for (let i = 0; i < total * 3 + 2 && visitados.size < total; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate((s) => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const indice = el.matches('input[type="radio"]')
        ? `radio:${el.form ? [...document.forms].indexOf(el.form) : -1}:${el.name}`
        : Array.from(document.querySelectorAll(s)).indexOf(el);
      const cs = getComputedStyle(el);
      const visible = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none';
      return { indice, nombre: (el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 40), visible };
    }, SEL);
    if (!info) continue;
    visitados.add(info.indice);
    if (!info.visible) sinFoco.push(`#${info.indice} ${info.nombre}`);
  }
  // Los deshabilitados no deben recibir foco.
  const deshabilitadosConFoco = await page.evaluate(() => {
    let n = 0;
    for (const el of document.querySelectorAll('.fc-boton:is(:disabled, [aria-disabled="true"])')) {
      el.focus();
      if (document.activeElement === el) n++;
    }
    return n;
  });
  await ctx.close();
  const fallas = [];
  if (sinFoco.length) fallas.push(`Sin indicador de foco: ${[...new Set(sinFoco)].join(' | ')}`);
  if (visitados.size < total) fallas.push(`Solo ${visitados.size}/${total} elementos alcanzables con Tab`);
  if (deshabilitadosConFoco) fallas.push(`${deshabilitadosConFoco} elementos deshabilitados reciben foco`);
  return r('Teclado y foco visible', fallas.length ? 'falla' : 'ok', fallas.length ? fallas.join('; ') : `${visitados.size}/${total} elementos alcanzables con Tab, todos con foco visible; los deshabilitados no reciben foco`);
}

async function pruebaTactil(url, selector) {
  const { ctx, page } = await abrir(url, { ancho: 390, alto: 844, tactil: true, escala: 3 });
  const res = await page.evaluate((sel) => {
    const coarse = matchMedia('(pointer: coarse)').matches;
    const chicos = [];
    let n = 0;
    for (const el of document.querySelectorAll(sel)) {
      if (el.matches(':disabled, [aria-disabled="true"]')) continue;
      n++;
      const b = el.getBoundingClientRect();
      if (b.width < 44 || b.height < 44) chicos.push(`${el.textContent.trim()} (${b.width.toFixed(0)}×${b.height.toFixed(0)})`);
    }
    return { coarse, chicos, n };
  }, selector);
  await ctx.close();
  if (!res.coarse) return r('Objetivos táctiles', 'no ejecutado', 'El contexto táctil emulado no activó (pointer: coarse)');
  return r(
    'Objetivos táctiles',
    res.chicos.length ? 'falla' : 'ok',
    res.chicos.length ? `Menores de ${TACTIL_MIN}px: ${res.chicos.join(', ')}` : `Emulación móvil táctil 390 px (pointer: coarse): ${res.n} botones habilitados, todos ≥ ${TACTIL_MIN}×${TACTIL_MIN} px`,
  );
}

async function pruebaMovimientoReducido(url, selector) {
  const { ctx, page } = await abrir(url, { movimiento: 'reduce' });
  const objetivos = await page.$$(selector);
  let desplazados = 0;
  let maxDur = 0;
  for (const el of objetivos) {
    const antes = await el.boundingBox();
    if (!antes) continue;
    await page.mouse.move(antes.x + antes.width * 0.85, antes.y + antes.height * 0.85, { steps: 4 });
    await page.waitForTimeout(150);
    const despues = await el.boundingBox();
    if (despues && (Math.abs(despues.x - antes.x) > 0.5 || Math.abs(despues.y - antes.y) > 0.5)) desplazados++;
    const dur = await el.evaluate((n) => {
      const segs = (v) => v.split(',').map((x) => (x.trim().endsWith('ms') ? parseFloat(x) / 1000 : parseFloat(x)));
      let m = 0;
      for (const e of [n, ...n.querySelectorAll('*')]) {
        for (const pseudo of [null, '::before', '::after']) {
          const cs = getComputedStyle(e, pseudo);
          m = Math.max(m, ...segs(cs.transitionDuration), ...segs(cs.animationDuration));
        }
      }
      return m;
    });
    maxDur = Math.max(maxDur, dur);
  }
  await ctx.close();
  const ok = desplazados === 0 && maxDur <= 0.2;
  return r(
    'Movimiento reducido',
    ok ? 'ok' : 'falla',
    `${objetivos.length} elementos: ${desplazados} se desplazaron con el puntero; duración máxima de transición/animación ${(maxDur * 1000).toFixed(2)} ms (límite 200 ms)`,
  );
}

async function medirFrames(url, selector, throttle) {
  const { ctx, page } = await abrir(url);
  const cdp = await ctx.newCDPSession(page);
  if (throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
  await page.evaluate(() => {
    // @ts-ignore
    window.__frames = [];
    // @ts-ignore
    window.__long = [];
    try {
      // @ts-ignore
      new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__long.push(e.duration))).observe({ type: 'longtask', buffered: false });
    } catch {}
    const tick = (t) => {
      // @ts-ignore
      window.__frames.push(t);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  const objetivos = await page.$$(selector);
  const t0 = Date.now();
  // Barrido del puntero entrando y saliendo de cada objetivo durante ~3 s.
  while (Date.now() - t0 < 3000) {
    for (const el of objetivos) {
      const b = await el.boundingBox();
      if (!b) continue;
      await page.mouse.move(b.x - 30, b.y + b.height / 2, { steps: 2 });
      await page.mouse.move(b.x + b.width * 0.7, b.y + b.height * 0.3, { steps: 6 });
      if (Date.now() - t0 > 3000) break;
    }
  }
  const { frames, largos } = await page.evaluate(() => ({
    // @ts-ignore
    frames: window.__frames,
    // @ts-ignore
    largos: window.__long,
  }));
  await ctx.close();
  const dts = frames.slice(1).map((t, i) => t - frames[i]);
  const dur = (frames.at(-1) - frames[0]) / 1000;
  const fps = dts.length / dur;
  const ord = [...dts].sort((a, b) => a - b);
  const p95 = ord[Math.floor(ord.length * 0.95)] ?? 0;
  return { fps, p95, largos: largos.filter((d) => d > LONG_TASK_MS).length, frames: dts.length };
}

async function pruebaRendimiento(url, selector) {
  // En contenedores headless aparecen tareas largas esporádicas ajenas al componente (medido: ~1 de cada 12
  // corridas, incluso con la página sin JavaScript). Por eso se repite 3 veces a CPU 4× y se juzga por mediana.
  const normal = await medirFrames(url, selector, 1);
  const lentos = [];
  for (let i = 0; i < 3; i++) lentos.push(await medirFrames(url, selector, 4));
  const fpsMediana = lentos.map((m) => m.fps).sort((a, b) => a - b)[1];
  const corridasConLargas = lentos.filter((m) => m.largos > 0).length;
  const ok = fpsMediana >= FPS_MIN && corridasConLargas <= 1;
  const f = (m) => `${m.fps.toFixed(1)} fps / p95 ${m.p95.toFixed(1)} ms / ${m.largos} long tasks`;
  return r(
    'Rendimiento',
    ok ? 'ok' : 'falla',
    `Interacción de 3 s. CPU 1×: ${f(normal)}. CPU 4× (gama baja simulada), 3 corridas: ${lentos.map(f).join(' · ')}. ` +
      `Criterio: mediana ≥${FPS_MIN} fps y long tasks en ≤1 de 3 corridas.`,
    { normal, lentos },
  );
}

async function pruebaParidad(urlHtml, urlReact, dirQa, selector) {
  // El mismo contenido renderizado con el adaptador HTML y con el adaptador React debe producir
  // exactamente el mismo marcado y los mismos píxeles: prueba de que no hay dos implementaciones.
  const capturar = async (url) => {
    const { ctx, page } = await abrir(url, { movimiento: 'reduce' });
    // Un <fc-…> que queda en la página como envoltura (display: contents, p. ej. <fc-boton> del módulo 14)
    // es del adaptador HTML de OTRO módulo anidado en la demo: se compara su contenido, no la etiqueta anfitriona.
    const marcado = await page.evaluate((s) =>
      [...document.querySelectorAll(`#demo ${s}`)].map((el) => {
        const copia = el.cloneNode(true);
        for (const env of [...copia.querySelectorAll('*')].filter((n) => n.localName.startsWith('fc-')).reverse()) env.replaceWith(...env.childNodes);
        return copia.outerHTML.replace(/>\s+</g, '><').trim();
      }),
    selector);
    const png = await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' });
    await ctx.close();
    return { marcado, png };
  };
  // El marcado debe ser idéntico siempre. Los píxeles se comparan hasta 3 veces: bajo carga, el rasterizado
  // headless produjo una vez ~0.02 % de píxeles sueltos en bordes de texto (medido aparte: 0 px en 11 comparaciones).
  // Todos los intentos quedan en el detalle; pasa solo si algún intento da exactamente 0 píxeles.
  const intentos = [];
  let marcadoA = [];
  let distintos = 0;
  for (let i = 0; i < 3; i++) {
    const a = await capturar(urlHtml);
    const b = await capturar(urlReact);
    marcadoA = a.marcado;
    distintos = a.marcado.filter((m, j) => m !== b.marcado[j]).length + Math.abs(a.marcado.length - b.marcado.length);
    const d = diferencia(a.png, b.png);
    intentos.push(d.tamano ?? `${(d.ratio * 100).toFixed(3)} %`);
    if (distintos) break;
    if (d.ratio === 0) break;
    writeFileSync(join(dirQa, 'revision', 'paridad.diff.png'), d.diff);
  }
  const ok = distintos === 0 && marcadoA.length > 0 && intentos.at(-1) === '0.000 %';
  return r(
    'Paridad HTML / React',
    ok ? 'ok' : 'falla',
    `${marcadoA.length} elementos: ${distintos} con marcado distinto; diferencia de píxeles a 1280 px por intento: ${intentos.join(' → ')}`,
  );
}

/** Suma el peso gzip de una entrada y de todos los chunks locales que importa. */
function pesoEntrada(dir, archivo, vistos = new Set()) {
  if (vistos.has(archivo)) return 0;
  vistos.add(archivo);
  const src = readFileSync(join(dir, archivo));
  let kb = gzipSync(src).length / 1024;
  for (const [, dep] of src.toString().matchAll(/(?:from|import)\s*"\.\/([^"]+\.js)"/g)) kb += pesoEntrada(dir, dep, vistos);
  return kb;
}

function pruebaPeso(m, presupuesto) {
  const dir = join(raiz, 'dist-core', m);
  if (!existsSync(dir)) return r('Peso', 'no ejecutado', 'No existe dist-core: el módulo no tiene core/index.ts');
  const rutas = Object.fromEntries(['core', 'html', 'react'].filter((e) => existsSync(join(dir, `${e}.js`))).map((e) => [e, pesoEntrada(dir, `${e}.js`)]));
  const css = readdirSync(dir).filter((f) => f.endsWith('.css')).reduce((s, f) => s + gzipSync(readFileSync(join(dir, f))).length / 1024, 0);
  const maxJs = Math.max(...Object.values(rutas));
  const ok = maxJs <= presupuesto.js && css <= presupuesto.css;
  const txt = Object.entries(rutas).map(([k, v]) => `${k} ${v.toFixed(2)} KB`).join(' · ');
  return r('Peso', ok ? 'ok' : 'falla', `JS por entrada (incluye el núcleo que importa): ${txt} — máx. ${maxJs.toFixed(2)} / ${presupuesto.js} KB · CSS ${css.toFixed(2)} / ${presupuesto.css} KB (gzip; React no incluido, es dependencia externa)`, { rutas, css });
}

async function pruebaStandalone(m, selector) {
  const archivo = join(raiz, 'standalone', `${m}.html`);
  if (!existsSync(archivo)) return r('Archivo único (artefacto)', 'no ejecutado', 'No se generó standalone');
  const { ctx, page, errores } = await abrir(pathToFileURL(archivo).href);
  const res = await page.evaluate((sel) => {
    const els = document.querySelectorAll(sel);
    return { n: els.length, estilos: !!els[0] && getComputedStyle(els[0]).display !== 'inline' };
  }, selector);
  await ctx.close();
  const kb = (readFileSync(archivo).length / 1024).toFixed(1);
  const ok = res.n > 0 && res.estilos && !errores.length;
  return r('Archivo único (artefacto)', ok ? 'ok' : 'falla', `${kb} KB, sin archivos locales; ${res.n} elementos renderizados; ${errores.length ? errores.join(' | ') : 'consola limpia y estilos aplicados'}`);
}

async function pruebaContrato(m) {
  const v = await verificarContrato(m);
  if (v.sinRegistro) return r('Contrato público', 'pendiente', 'No hay api.json: ejecuta npm run contrato');
  const fallas = [];
  if (!v.changelog) fallas.push(`CHANGELOG.md sin entrada "## [${v.meta.version}]"`);
  if (v.cambios.length) {
    const lista = v.cambios.map((c) => `${c.tipo}: ${c.clave} (${c.detalle})`).join('; ');
    fallas.push(
      v.versionOk
        ? `El contrato cambió (${lista}); la versión ${v.meta.version} es suficiente: ejecuta npm run contrato para registrarlo`
        : `El contrato cambió (${lista}) y exige un salto "${v.requerido}" desde ${v.registrado.version}; modulo.json dice ${v.meta.version}`,
    );
  }
  if (fallas.length) return r('Contrato público', 'falla', fallas.join(' · '), { cambios: v.cambios });
  return r('Contrato público', 'ok', `api.json coincide con el paquete construido (v${v.meta.version}); CHANGELOG con entrada para ${v.meta.version}`);
}

async function pruebaNavegadores(url) {
  const res = ['Chromium: ejecutado (todas las pruebas anteriores)'];
  let ejecutados = 1;
  for (const [nombre, tipo] of [['Firefox', firefox], ['WebKit', webkit]]) {
    let b;
    try {
      b = await tipo.launch();
    } catch {
      res.push(`${nombre}: no ejecutado (navegador no instalado en este entorno)`);
      continue;
    }
    const page = await b.newPage();
    const errores = [];
    page.on('pageerror', (e) => errores.push(e.message));
    await page.goto(url, { waitUntil: 'networkidle' });
    res.push(`${nombre}: ${errores.length ? 'falla: ' + errores.join(' | ') : 'ok (carga sin errores)'}`);
    ejecutados++;
    await b.close();
  }
  const falla = res.some((x) => x.includes('falla'));
  return r('Navegadores', falla ? 'falla' : ejecutados === 3 ? 'ok' : 'no ejecutado', res.join(' · '));
}

// ── Estados y hoja de revisión visual ───────────────────────────────

const ESTADOS_CAPTURA = [
  ['reposo', 'Reposo'],
  ['hover', 'Hover'],
  ['activo', 'Activo (presión)'],
  ['foco', 'Foco (teclado)'],
  ['deshabilitado', 'Deshabilitado'],
  ['deshabilitado-hover', 'Deshabilitado + hover'],
];
const FRACCIONES = [0, 0.15, 0.3, 0.5, 0.75, 1];

/**
 * Recorre el banco de revisión con interacciones reales (ratón, presión, teclado) y captura cada estado
 * de cada variante en cada estilo. Comprueba automáticamente que cada estado SE VE (cambia píxeles)
 * y que el deshabilitado NO responde al hover. Además captura una tira de la animación de hover
 * congelando las animaciones en fracciones exactas de su duración (Web Animations API).
 */
async function capturarEstados(url) {
  const { ctx, page } = await abrir(url, { escala: 2, alto: 1000 });
  const lejos = async () => page.mouse.move(2, 2);
  const estilos = await page.$$eval('[data-estilo]', (els) => els.map((e) => ({ slug: e.dataset.estilo, nombre: e.getAttribute('aria-label'), dur: getComputedStyle(e).getPropertyValue('--fc-dur').trim() })));
  const datos = [];
  const problemas = [];
  let foco = 0;
  let focoTotal = 0;

  for (const estilo of estilos) {
    const durMs = estilo.dur.endsWith('ms') ? parseFloat(estilo.dur) : parseFloat(estilo.dur) * 1000;
    const espera = Math.ceil(durMs * 1.6 + 120);
    const filas = [];
    // El panel completo (fila habilitada + deshabilitada) cabe en el viewport: todas las celdas se capturan enteras.
    await page.$eval(`[data-estilo="${estilo.slug}"]`, (el) => el.scrollIntoView({ block: 'start' }));
    const variantes = await page.$$eval(`[data-estilo="${estilo.slug}"] [data-rev-estado="normal"]`, (els) => els.map((e) => e.dataset.revVariante));
    for (const variante of variantes) {
      const sel = (estado) => `[data-estilo="${estilo.slug}"] [data-rev-variante="${variante}"][data-rev-estado="${estado}"]`;
      const celda = await page.$(sel('normal'));
      const celdaD = await page.$(sel('deshabilitado'));
      await celda.scrollIntoViewIfNeeded();
      const clip = await celda.boundingBox();
      const boton = await celda.$('.fc-boton');
      const caja = await boton.boundingBox();
      const areaBoton = caja.width * caja.height * 4; // píxeles de dispositivo a DPR 2
      const centro = async (el) => {
        const b = await el.boundingBox();
        return [b.x + b.width / 2, b.y + b.height / 2];
      };
      const foto = (c) => page.screenshot({ clip: c, animations: 'allow', caret: 'hide' });
      const img = {};

      await lejos();
      await page.waitForTimeout(espera);
      img.reposo = await foto(clip);

      await page.mouse.move(...(await centro(boton)));
      await page.waitForTimeout(espera);
      img.hover = await foto(clip);

      await page.mouse.down();
      await page.waitForTimeout(160);
      img.activo = await foto(clip);
      await lejos();
      await page.mouse.up();
      await page.evaluate(() => document.activeElement?.blur());
      await page.waitForTimeout(espera);

      // Foco de teclado real: una tecla establece la modalidad teclado y luego se enfoca el control.
      await page.keyboard.press('Shift');
      await boton.focus();
      focoTotal++;
      if (await boton.evaluate((n) => n.matches(':focus-visible'))) foco++;
      await page.waitForTimeout(espera);
      img.foco = await foto(clip);
      await page.evaluate(() => document.activeElement?.blur());
      await page.waitForTimeout(espera);

      await celdaD.scrollIntoViewIfNeeded();
      const clipD = await celdaD.boundingBox();
      img.deshabilitado = await foto(clipD);
      await page.mouse.move(...(await centro(await celdaD.$('.fc-boton'))));
      await page.waitForTimeout(espera);
      img['deshabilitado-hover'] = await foto(clipD);
      await lejos();

      // Comprobaciones automáticas de que cada estado es perceptible.
      // Se mide contra el área del botón, no de la celda: un enlace fino ocupa poco de su celda.
      const cambio = (a, b) => diferencia(img[a], img[b]).n / areaBoton;
      for (const [k, png] of Object.entries(img)) {
        const { width, height } = leerPng(png);
        if (width !== Math.round(clip.width * 2) || height !== Math.round(clip.height * 2)) problemas.push(`${estilo.nombre} · ${variante}: captura "${k}" recortada (${width}×${height})`);
      }
      const medidas = {
        hover: cambio('reposo', 'hover'),
        activo: cambio('hover', 'activo'),
        foco: cambio('reposo', 'foco'),
        deshabilitado: cambio('reposo', 'deshabilitado'),
        deshabilitadoHover: cambio('deshabilitado', 'deshabilitado-hover'),
      };
      const etiqueta = `${estilo.nombre} · ${variante}`;
      if (medidas.hover < UMBRAL_ESTADO) problemas.push(`${etiqueta}: hover casi imperceptible (${(medidas.hover * 100).toFixed(2)} %)`);
      if (medidas.activo <= 0) problemas.push(`${etiqueta}: la presión no cambia nada`);
      if (medidas.foco < UMBRAL_ESTADO) problemas.push(`${etiqueta}: foco casi imperceptible (${(medidas.foco * 100).toFixed(2)} %)`);
      if (medidas.deshabilitado < UMBRAL_ESTADO) problemas.push(`${etiqueta}: deshabilitado no se distingue del reposo`);
      if (medidas.deshabilitadoHover > 0) problemas.push(`${etiqueta}: el deshabilitado responde al hover (${(medidas.deshabilitadoHover * 100).toFixed(2)} %)`);

      // Tira de animación del hover, congelada en fracciones exactas de la duración.
      const tira = [];
      await page.mouse.move(...(await centro(boton)));
      const total = await boton.evaluate((n) => {
        const anims = n.getAnimations({ subtree: true });
        anims.forEach((a) => a.pause());
        return Math.max(0, ...anims.map((a) => a.effect.getComputedTiming().endTime));
      });
      for (const f of FRACCIONES) {
        await boton.evaluate((n, t) => n.getAnimations({ subtree: true }).forEach((a) => (a.currentTime = Math.min(t, a.effect.getComputedTiming().endTime))), f * total);
        tira.push({ t: Math.round(f * total), png: await foto(clip) });
      }
      await boton.evaluate((n) => n.getAnimations({ subtree: true }).forEach((a) => a.finish()));
      await lejos();
      await page.waitForTimeout(espera);

      filas.push({ variante, img, medidas, tira, duracion: Math.round(total) });
    }
    datos.push({ ...estilo, filas });
  }
  await ctx.close();
  return { datos, problemas, foco, focoTotal };
}

const aUri = (png) => `data:image/png;base64,${png.toString('base64')}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Compone la hoja de revisión de un estilo en un PNG (lo que mira el director y el usuario). */
async function componerHoja(meta, estilo, destino) {
  const cab = ESTADOS_CAPTURA.map(([, t]) => `<th>${t}</th>`).join('');
  const filas = estilo.filas
    .map((f) => `<tr><th class="v">${esc(f.variante)}</th>${ESTADOS_CAPTURA.map(([k]) => `<td><img src="${aUri(f.img[k])}"></td>`).join('')}</tr>`)
    .join('');
  const tiras = estilo.filas
    .map((f) => `<tr><th class="v">${esc(f.variante)}<small>${f.duracion} ms</small></th>${f.tira.map((x) => `<td><img src="${aUri(x.png)}"><span>${x.t} ms</span></td>`).join('')}</tr>`)
    .join('');
  const html = `<!doctype html><html lang="es"><meta charset="utf-8"><style>
    *{box-sizing:border-box} body{margin:0;padding:40px;background:#ECECE8;color:#16181D;font:13px/1.4 system-ui,sans-serif;width:max-content}
    header{display:flex;justify-content:space-between;align-items:baseline;gap:40px;margin-bottom:24px}
    h1{margin:0;font-size:24px;font-weight:600;letter-spacing:-.01em} h2{margin:36px 0 12px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#5A5F6A;font-weight:600}
    p{margin:0;color:#5A5F6A} table{border-collapse:separate;border-spacing:6px} th{font-weight:500;text-align:center;color:#3A3F49;padding:4px}
    th.v{text-align:right;padding-right:12px;text-transform:capitalize;white-space:nowrap} th.v small{display:block;color:#7A7F88;text-transform:none}
    td{padding:0;vertical-align:top;text-align:center} img{display:block;width:300px;height:auto;outline:1px solid rgba(0,0,0,.08)} td span{display:block;margin-top:4px;color:#5A5F6A;font-variant-numeric:tabular-nums}
  </style><body>
    <header><div><h1>${esc(meta.id)} ${esc(meta.nombre)} · ${esc(estilo.nombre)}</h1><p>Hoja de revisión visual · v${esc(meta.version)} · estado declarado: ${esc(meta.estado)}</p></div>
    <p>Captura automática con interacción real (ratón, presión, teclado) · Chromium · DPR 2 · ${new Date().toISOString().slice(0, 10)}</p></header>
    <h2>Estados</h2><table><tr><th></th>${cab}</tr>${filas}</table>
    <h2>Animación de hover (congelada en fracciones exactas de la duración)</h2><table>${tiras}</table>
  </body></html>`;
  const ctx = await navegador.newContext({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({ path: destino, fullPage: true });
  await ctx.close();
}

async function pruebaEstados(meta, urlRevision, dirQa) {
  const dirRev = join(dirQa, 'revision');
  const { datos, problemas, foco, focoTotal } = await capturarEstados(urlRevision);
  const hojas = [];
  for (const estilo of datos) {
    const archivo = `${estilo.slug}.png`;
    await componerHoja(meta, estilo, join(dirRev, archivo));
    hojas.push(`revision/${archivo}`);
  }
  if (foco < focoTotal) problemas.push(`:focus-visible activo solo en ${foco}/${focoTotal} controles al enfocar con teclado`);
  const n = datos.reduce((s, e) => s + e.filas.length, 0);
  const resumen = datos.flatMap((e) => e.filas.map((f) => ({ estilo: e.slug, variante: f.variante, duracionHoverMs: f.duracion, cambioPx: Object.fromEntries(Object.entries(f.medidas).map(([k, v]) => [k, +(v * 100).toFixed(2)])) })));
  return r(
    'Estados interactivos',
    problemas.length ? 'falla' : 'ok',
    problemas.length
      ? problemas.join('; ')
      : `${n} combinaciones estilo × variante: hover, foco y deshabilitado perceptibles (cambio ≥ ${UMBRAL_ESTADO * 100} % del área del botón), la presión cambia la imagen y el deshabilitado no responde al hover (0 píxeles). Hojas: ${hojas.join(', ')}`,
    { hojas, resumen },
  );
}

function pruebaEvaluacion(m, meta, dirQa) {
  const archivo = join(raiz, 'modulos', m, 'evaluacion.json');
  if (!existsSync(archivo)) return r('Evaluación visual', 'pendiente', 'Falta evaluacion.json: el director debe revisar las hojas y calificar los 10 criterios', { registrada: false });
  const ev = JSON.parse(readFileSync(archivo, 'utf8'));
  if (ev.version !== meta.version) return r('Evaluación visual', 'pendiente', `La evaluación es de v${ev.version}; el módulo está en v${meta.version}: hay que volver a evaluar`, { registrada: false });
  const errores = [];
  const puntajes = [];
  for (const c of RUBRICA.criterios) {
    const x = ev.director?.criterios?.[c.id];
    if (!x) errores.push(`falta el criterio "${c.nombre}"`);
    else if (x.na) {
      if (!c.naPermitido) errores.push(`"${c.nombre}" no admite N/A`);
      else if (typeof x.na !== 'string' || x.na.length < 20) errores.push(`"${c.nombre}" N/A sin razón suficiente`);
    } else if (!Number.isInteger(x.puntaje) || x.puntaje < 1 || x.puntaje > 5) errores.push(`"${c.nombre}" con puntaje inválido`);
    else if (!x.nota) errores.push(`"${c.nombre}" sin nota que lo justifique`);
    else puntajes.push([c.nombre, x.puntaje]);
  }
  for (const f of ev.director?.evidencia ?? []) if (!existsSync(join(dirQa, f))) errores.push(`evidencia inexistente: ${f}`);
  if (!ev.director?.evidencia?.length) errores.push('sin evidencia (hojas de revisión) citada');
  if (errores.length) return r('Evaluación visual', 'falla', `evaluacion.json inválido: ${errores.join('; ')}`, { registrada: false });

  const bajos = puntajes.filter(([, p]) => p < RUBRICA.reglas.minimoDirector);
  const media = puntajes.reduce((s, [, p]) => s + p, 0) / puntajes.length;
  const txt = puntajes.map(([n, p]) => `${n} ${p}`).join(', ');
  const datos = { registrada: true, media: +media.toFixed(2), puntajes: Object.fromEntries(puntajes), usuario: ev.usuario ?? null };
  if (bajos.length) return r('Evaluación visual', 'falla', `El director reprueba: ${bajos.map(([n, p]) => `${n} ${p}`).join(', ')} (mínimo ${RUBRICA.reglas.minimoDirector})`, datos);
  const bajoVerificado = puntajes.filter(([, p]) => p < RUBRICA.reglas.minimoVerificado);
  if (!ev.usuario?.aprobado)
    return r('Evaluación visual', 'pendiente', `Director: media ${media.toFixed(2)}/5 (${txt}). Falta la aprobación visual del usuario.`, datos);
  if (bajoVerificado.length) return r('Evaluación visual', 'pendiente', `Aprobado por el usuario, pero hay criterios < ${RUBRICA.reglas.minimoVerificado}: ${bajoVerificado.map(([n]) => n).join(', ')}`, datos);
  return r('Evaluación visual', 'ok', `Director: media ${media.toFixed(2)}/5. Aprobado por el usuario el ${ev.usuario.fecha}.`, datos);
}

// ── Ejecución ────────────────────────────────────────────────────────

let hayFallas = false;
for (const m of modulos) {
  const meta = JSON.parse(readFileSync(join(raiz, 'modulos', m, 'modulo.json'), 'utf8'));
  const dirQa = join(raiz, 'modulos', m, 'qa');
  rmSync(join(dirQa, 'revision'), { recursive: true, force: true });
  mkdirSync(join(dirQa, 'revision'), { recursive: true });
  const pag = meta.qa.paginas ?? { html: 'demo.html' };
  const url = (f) => `${BASE}/modulos/${m}/${f}`;
  const demos = Object.fromEntries(['html', 'react'].filter((k) => pag[k]).map((k) => [k, url(pag[k])]));
  const sel = meta.qa.selector;
  console.log(`\n▶ ${m} v${meta.version} (${meta.estado})`);

  const pruebas = [];
  // Pruebas que no aplican a este tipo de componente: se declaran en modulo.json → qa.noAplica con su razón
  // (≥ 20 caracteres) y no se ejecutan. Un "no aplica" sin razón no existe: la prueba corre normal.
  const noAplica = Object.fromEntries(Object.entries(meta.qa.noAplica ?? {}).filter(([, razon]) => typeof razon === 'string' && razon.length >= 20));
  const registrar = (res) => {
    pruebas.push(res);
    console.log(`  ${res.estado.padEnd(12)} ${res.nombre} — ${res.detalle}`);
  };
  const correr = async (fn, nombre) => {
    if (nombre && noAplica[nombre]) return registrar(r(nombre, 'no aplica', noAplica[nombre]));
    registrar(await fn());
  };
  await correr(() => pruebaConsola({ ...demos, ...(pag.revision ? { revision: url(pag.revision) } : {}) }));
  await correr(() => pruebaRegistro(demos.html));
  await correr(() => pruebaVisual(demos.html, dirQa));
  await correr(() => pruebaDesbordamiento(demos));
  await correr(() => pruebaAccesibilidad(demos));
  await correr(() => pruebaTeclado(demos.html));
  await correr(() => pruebaClicDeshabilitado(demos), 'Clic en deshabilitado');
  await correr(() => pruebaTactil(demos.html, sel), 'Objetivos táctiles');
  if (pag.revision && !meta.qa.revisionPropia) await correr(() => pruebaEstados(meta, url(pag.revision), dirQa), 'Estados interactivos');
  else if (noAplica['Estados interactivos']) await correr(null, 'Estados interactivos');
  // Pruebas propias del módulo (modulos/<m>/qa/pruebas.mjs): las que su tipo de componente necesita.
  const extension = join(raiz, 'modulos', m, 'qa', 'pruebas.mjs');
  if (existsSync(extension)) {
    const { default: pruebasPropias } = await import(pathToFileURL(extension).href);
    for (const res of await pruebasPropias({ abrir, r, diferencia, leerPng, meta, dirQa, url, selector: sel, revision: pag.revision ? url(pag.revision) : null }))
      registrar(res);
  }
  await correr(() => pruebaMovimientoReducido(demos.html, sel));
  await correr(() => pruebaRendimiento(demos.html, sel));
  if (demos.react) await correr(() => pruebaParidad(demos.html, demos.react, dirQa, sel));
  await correr(() => pruebaPeso(m, meta.qa.presupuestoKb));
  await correr(() => pruebaStandalone(m, sel));
  await correr(() => pruebaContrato(m));
  await correr(() => pruebaNavegadores(demos.html));
  await correr(() => pruebaEvaluacion(m, meta, dirQa));
  const estado = evaluarEstado({ meta, pruebas, tieneCodigo: existsSync(join(raiz, 'modulos', m, 'core', 'index.ts')) });
  await correr(() =>
    r(
      'Estado declarado',
      estado.valido ? 'ok' : 'falla',
      estado.valido
        ? `"${estado.declarado}" respaldado por la evidencia (máximo alcanzable hoy: "${estado.maximo}")`
        : `"${estado.declarado}" NO está respaldado: falta ${estado.faltantes.join('; ')}. Máximo respaldado: "${estado.maximo}"`,
      estado,
    ),
  );

  const conteo = (e) => pruebas.filter((p) => p.estado === e).length;
  const aprobado = pruebas.every((p) => p.estado === 'ok' || p.estado === 'no aplica');
  hayFallas ||= conteo('falla') > 0;
  const resultado = {
    modulo: m,
    version: meta.version,
    estadoDeclarado: meta.estado,
    estadoMaximo: estado.maximo,
    fecha: new Date().toISOString(),
    entorno: `Playwright ${require('playwright/package.json').version}, Chromium ${navegador.version()}, Node ${process.version}`,
    aprobado,
    resumen: { ok: conteo('ok'), falla: conteo('falla'), pendiente: conteo('pendiente'), noEjecutado: conteo('no ejecutado'), noAplica: conteo('no aplica') },
    pruebas,
  };
  writeFileSync(join(dirQa, 'resultado.json'), JSON.stringify(resultado, null, 2));
  // Historial: una línea por ejecución, para ver la evolución y detectar regresiones.
  appendFileSync(
    join(dirQa, 'historial.jsonl'),
    JSON.stringify({ fecha: resultado.fecha, version: meta.version, estadoDeclarado: meta.estado, estadoMaximo: estado.maximo, resumen: resultado.resumen, pruebas: Object.fromEntries(pruebas.map((p) => [p.nombre, p.estado])) }) + '\n',
  );

  const md = [
    `# Reporte de QA · ${meta.id} ${meta.nombre} v${meta.version}`,
    '',
    `- **Fecha:** ${resultado.fecha}`,
    `- **Entorno:** ${resultado.entorno}`,
    `- **Estado declarado:** ${meta.estado} · **máximo respaldado por la evidencia:** ${estado.maximo}`,
    `- **Resumen:** ${resultado.resumen.ok} ok · ${resultado.resumen.falla} falla · ${resultado.resumen.pendiente} pendiente · ${resultado.resumen.noEjecutado} no ejecutado · ${resultado.resumen.noAplica} no aplica (con razón declarada)`,
    `- **Resultado:** ${aprobado ? 'APROBADO: todas las pruebas en ok' : 'NO APROBADO todavía: hay pruebas en falla, pendiente o no ejecutado'}`,
    '',
    '| Prueba | Estado | Detalle |',
    '|---|---|---|',
    ...pruebas.map((p) => `| ${p.nombre} | ${p.estado} | ${p.detalle.replace(/\|/g, '/')} |`),
    '',
    'Capturas a 4 anchos en `capturas/`; referencia de regresión en `referencia/`; hojas de revisión visual en `revision/`; historial en `historial.jsonl`.',
    '',
  ].join('\n');
  writeFileSync(join(dirQa, 'reporte.md'), md);
}

await navegador.close();
servidor.httpServer.close();
// El Lab incrusta los resultados al construirse: se reconstruye para que muestre ESTA corrida y no la anterior.
await build({ logLevel: 'warn' });
console.log('Lab reconstruido con los resultados de esta corrida (dist/index.html)');
console.log(hayFallas ? '\nQA: hay pruebas en FALLA (ver reportes)' : '\nQA: sin fallas (revisa los pendientes y no ejecutados en los reportes)');
process.exitCode = hayFallas ? 1 : 0;
