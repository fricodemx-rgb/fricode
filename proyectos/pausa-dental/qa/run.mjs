// QA de Pausa (ejemplo dental) sobre dist/pausa-dental.html (el archivo que se entrega).
// Consola limpia, capturas a 390/768/1280/1920, sin scroll horizontal, axe-core (WCAG 2.2 AA), selector del hero
// con teclado, formulario (errores y envío), movimiento reducido, huecos de imagen y fps al desplazarse con CPU 4×.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(aqui, '../../../biblioteca/package.json'));
const { chromium } = require('playwright');
const axe = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const url = 'file://' + join(aqui, '../dist/pausa-dental.html');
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
  const restantes = await p.evaluate(() => document.querySelectorAll('fc-seccion, fc-dividido, fc-campo, fc-formulario, fc-opciones').length);
  r('Accesibilidad (axe)', !a.violations.length, a.violations.length ? a.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help}`).join('; ') : `0 violaciones · ${a.incomplete.length} para revisión manual (${a.incomplete.map((v) => v.id).join(', ') || '—'})`);
  r('Componentes expandidos', restantes === 0, `<fc-…> restantes: ${restantes}`);

  // Selector del hero con teclado: cambia aria-pressed, la respuesta y el motivo del formulario.
  await p.focus('.motivo[data-motivo="roto"]');
  await p.keyboard.press('Enter');
  await p.waitForTimeout(350);
  const sel = await p.evaluate(() => ({
    pulsado: [...document.querySelectorAll('.motivo')].map((c) => c.getAttribute('aria-pressed')).join(','),
    titulo: document.querySelector('#t-respuesta').textContent,
    motivo: document.querySelector('select[name="motivo"]').value,
    anillo: getComputedStyle(document.activeElement).outlineStyle,
  }));
  r('Selector del hero (teclado)', sel.pulsado === 'false,false,true,false,false' && sel.motivo === 'roto' && sel.anillo !== 'none',
    `aria-pressed: ${sel.pulsado}; respuesta: «${sel.titulo}»; motivo en el formulario: ${sel.motivo}; foco: ${sel.anillo}`);

  // Formulario: vacío muestra errores; completo muestra el aviso de ejemplo (no se envía nada).
  await p.click('#formulario button[type="submit"]');
  const errores = await p.evaluate(() => document.querySelectorAll('#formulario [data-fc-estado="error"]').length);
  await p.fill('input[name="nombre"]', 'Prueba QA');
  await p.fill('input[name="telefono"]', '5512345678');
  await p.click('.fc-opcion:has-text("Tarde")');
  await p.click('#formulario button[type="submit"]');
  await p.waitForTimeout(200);
  const resumen = await p.evaluate(() => document.querySelector('#formulario .fc-formulario__resumen')?.textContent ?? '');
  r('Formulario', errores >= 3 && resumen.includes('no se envió'), `vacío: ${errores} campos en error · completo: «${resumen}»`);

  // Imágenes: solo las del usuario; sin ellas, cada hueco dice «Imagen pendiente».
  const huecos = await p.evaluate(() => [...document.querySelectorAll('[data-foto]')].map((f) => ({
    id: f.dataset.foto,
    pendiente: getComputedStyle(f, '::after').content.includes('Imagen pendiente'),
    img: getComputedStyle(f).backgroundImage,
  })));
  const malos = huecos.filter((h) => h.pendiente === (h.img !== 'none'));
  const generadas = await p.evaluate(() => document.querySelectorAll('img, svg:not([aria-hidden="true"]), canvas').length);
  r('Imágenes del usuario', !malos.length && generadas === 0,
    `${huecos.filter((h) => h.pendiente).length} de ${huecos.length} huecos pendientes (${huecos.map((h) => `${h.id}: ${h.pendiente ? 'pendiente' : 'foto'}`).join(', ')}); imágenes generadas en la página: ${generadas}`);
  await ctx.close();
}
{
  const { ctx, p } = await abrir(1280, { reducedMotion: 'reduce' });
  await p.click('.motivo[data-motivo="ninos"]');
  const inmediato = await p.evaluate(() => document.querySelector('#t-respuesta').textContent);
  const anims = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
  const max = await p.evaluate(() => Math.max(0, ...[...document.querySelectorAll('.motivo, .respuesta__cuerpo, .lista summary')].flatMap((el) => {
    const cs = getComputedStyle(el);
    return cs.transitionDuration.split(',').map((d) => parseFloat(d) * (d.includes('ms') ? 1 : 1000));
  })));
  r('Movimiento reducido', anims === 0 && max === 0 && inmediato === 'Una primera visita tranquila',
    `animaciones corriendo: ${anims}; transición máxima en selector, respuesta y tratamientos: ${max} ms; la respuesta cambia al instante («${inmediato}»)`);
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
  const peso = (readFileSync(join(aqui, '../dist/pausa-dental.html')).length / 1024).toFixed(1);
  r('Rendimiento (scroll, CPU 4×)', m.fps >= 50, `${m.fps.toFixed(1)} fps de media, p95 ${m.p95.toFixed(1)} ms por cuadro; archivo único de ${peso} KB sin fotos`);
  await ctx.close();
}
await b.close();
writeFileSync(join(aqui, 'resultado.json'), JSON.stringify({ fecha: new Date().toISOString(), pruebas: res }, null, 2));
for (const x of res) console.log(x.estado.padEnd(6), x.nombre, '—', x.detalle);
process.exit(res.some((x) => x.estado === 'falla') ? 1 : 0);
