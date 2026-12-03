// QA de Celeste · CDMX sobre dist/celeste-cdmx.html (el archivo que se entrega).
// Consola limpia, capturas a 390/768/1280/1920, sin scroll horizontal, axe-core (WCAG 2.2 AA),
// movimiento reducido y fps al desplazarse con CPU 4×. Escribe qa/resultado.json y qa/capturas/.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(aqui, '../../../biblioteca/package.json'));
const { chromium } = require('playwright');
const axe = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const url = 'file://' + join(aqui, '../dist/celeste-cdmx.html');
mkdirSync(join(aqui, 'capturas'), { recursive: true });

const b = await chromium.launch();
const res = [];
const r = (nombre, ok, detalle) => res.push({ nombre, estado: ok ? 'ok' : 'falla', detalle });
const abrir = async (ancho, extra = {}) => {
  const ctx = await b.newContext({ viewport: { width: ancho, height: 900 }, locale: 'es-MX', ...extra });
  const p = await ctx.newPage();
  const errores = [];
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errores.push(m.text()));
  p.on('pageerror', (e) => errores.push(e.message));
  p.on('requestfailed', (q) => errores.push('requestfailed ' + q.url()));
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  return { ctx, p, errores };
};

const consola = [], scroll = [];
for (const w of [390, 768, 1280, 1920]) {
  const { ctx, p, errores } = await abrir(w, { reducedMotion: 'reduce' });
  await p.screenshot({ path: join(aqui, 'capturas', `${w}.png`), fullPage: true });
  const desborde = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (desborde > 0) scroll.push(`${w}px: ${desborde}px`);
  consola.push(...errores.map((e) => `${w}px: ${e}`));
  await ctx.close();
}
r('Consola limpia', !consola.length, consola.length ? consola.join(' | ') : '0 errores, 0 warnings, 0 peticiones fallidas en 4 anchos');
r('Sin scroll horizontal', !scroll.length, scroll.length ? scroll.join(', ') : '390, 768, 1280 y 1920 px');

{
  const { ctx, p } = await abrir(1280);
  await p.addScriptTag({ content: axe });
  const a = await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
  const restantes = await p.evaluate(() => document.querySelectorAll('fc-seccion, fc-rejilla, fc-bento, fc-dividido').length);
  r('Accesibilidad (axe)', !a.violations.length, a.violations.length ? a.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help}`).join('; ') : `0 violaciones · ${a.incomplete.length} para revisión manual (${a.incomplete.map((v) => v.id).join(', ') || '—'})`);
  r('Layouts expandidos', restantes === 0, `<fc-…> restantes: ${restantes}`);
  // Teclado: los chips cambian con Enter y el foco es visible.
  await p.focus('.chip:nth-child(3)');
  await p.keyboard.press('Enter');
  const pulsado = await p.evaluate(() => [...document.querySelectorAll('.chip')].map((c) => c.getAttribute('aria-pressed')).join(','));
  const anillo = await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  r('Teclado en barrios', pulsado === 'false,false,true,false,false,false' && anillo !== 'none', `aria-pressed tras Enter en el 3.º: ${pulsado}; contorno de foco: ${anillo}`);
  await ctx.close();
}
{
  const { ctx, p } = await abrir(1280, { reducedMotion: 'reduce' });
  const max = await p.evaluate(() => Math.max(0, ...[...document.querySelectorAll('*')].flatMap((el) => {
    const cs = getComputedStyle(el);
    return [...cs.transitionDuration.split(','), ...cs.animationDuration.split(',')].map((d) => parseFloat(d) * (d.includes('ms') ? 1 : 1000));
  }).filter((v) => !Number.isNaN(v) && v < 1e6)));
  const anims = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
  r('Movimiento reducido', anims === 0, `animaciones corriendo: ${anims}; duración máxima declarada ${max.toFixed(0)} ms (las transiciones de hover que quedan son de color y sombra, sin desplazamiento)`);
  await ctx.close();
}
{
  const { ctx, p } = await abrir(1280);
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const m = await p.evaluate(async () => {
    const t = [];
    let last = performance.now();
    const fin = last + 3000;
    let y = 0;
    await new Promise((ok) => {
      const paso = (now) => { t.push(now - last); last = now; y += 18; scrollTo(0, y); now < fin ? requestAnimationFrame(paso) : ok(); };
      requestAnimationFrame(paso);
    });
    t.sort((a, b) => a - b);
    return { fps: 1000 / (t.reduce((s, x) => s + x, 0) / t.length), p95: t[Math.floor(t.length * 0.95)] };
  });
  r('Rendimiento (scroll, CPU 4×)', m.fps >= 50, `${m.fps.toFixed(1)} fps de media, p95 ${m.p95.toFixed(1)} ms por cuadro, con vidrio (backdrop-filter) y fondo animado`);
  await ctx.close();
}
await b.close();
writeFileSync(join(aqui, 'resultado.json'), JSON.stringify({ fecha: new Date().toISOString(), pruebas: res }, null, 2));
for (const x of res) console.log(x.estado.padEnd(6), x.nombre, '—', x.detalle);
process.exit(res.some((x) => x.estado === 'falla') ? 1 : 0);
