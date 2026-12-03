// QA del estudio para Pausa v2 (además del gate de design-taste-frontend): consola limpia en 4 anchos, sin scroll
// horizontal, axe-core (WCAG 2.2 AA), selector de motivos con teclado, formulario, movimiento reducido, huecos de
// imagen y un video del recorrido a 1440 (qa/video). La página se sirve por http (los módulos no cargan con file://).
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, renameSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import { extname } from 'node:path';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');
const require = createRequire(join(aqui, '../../../biblioteca/package.json'));
const { chromium } = require('playwright');
const axe = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const srv = createServer((q, s) => {
  const ruta = join(raiz, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  try { s.writeHead(200, { 'content-type': TIPOS[extname(ruta)] || 'application/octet-stream' }); s.end(readFileSync(ruta)); }
  catch { s.writeHead(404); s.end(); }
}).listen(5791);
const url = 'http://127.0.0.1:5791/index.html';

const b = await chromium.launch();
const res = [];
const r = (nombre, ok, detalle) => res.push({ nombre, estado: ok ? 'ok' : 'falla', detalle });
const abrir = async (ancho, alto = 900, extra = {}) => {
  const ctx = await b.newContext({ viewport: { width: ancho, height: alto }, locale: 'es-MX', ...extra });
  const p = await ctx.newPage();
  const errores = [];
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errores.push(m.text()));
  p.on('pageerror', (e) => errores.push(e.message));
  p.on('requestfailed', (q) => errores.push('requestfailed ' + q.url()));
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  return { ctx, p, errores };
};

const consola = [], scroll = [];
for (const [w, h] of [[390, 844], [768, 1024], [1440, 900], [1920, 1080]]) {
  const { ctx, p, errores } = await abrir(w, h, { reducedMotion: 'reduce' });
  await p.screenshot({ path: join(aqui, 'capturas', `${w}.png`), fullPage: true });
  const desborde = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (desborde > 0) scroll.push(`${w}px: ${desborde}px`);
  consola.push(...errores.map((e) => `${w}px: ${e}`));
  await ctx.close();
}
r('Consola limpia', !consola.length, consola.length ? consola.join(' | ') : '0 errores, 0 warnings, 0 peticiones fallidas en 390, 768, 1440 y 1920');
r('Sin scroll horizontal', !scroll.length, scroll.length ? scroll.join(', ') : '4 anchos');

{
  const { ctx, p } = await abrir(1440);
  await p.addScriptTag({ content: axe });
  const a = await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
  r('Accesibilidad (axe)', !a.violations.length, a.violations.length ? a.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help} → ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(', ')}`).join('; ') : `0 violaciones · ${a.incomplete.length} para revisión manual (${a.incomplete.map((v) => v.id).join(', ') || '—'})`);
  // fc-boton y fc-vidrio conservan su etiqueta como envoltorio (así están diseñados); lo que se mide es que cada uno
  // haya expandido su anatomía.
  const exp = await p.evaluate(() => ({
    botones: [...document.querySelectorAll('fc-boton')].map((x) => !!x.querySelector('.fc-boton')),
    vidrios: [document.querySelector('.hero .fc-vidrio.flotante')].map((x) => !!x && getComputedStyle(x).backdropFilter !== 'none'),
    formularios: document.querySelectorAll('fc-formulario, fc-campo, fc-opciones').length,
    controles: document.querySelectorAll('#formulario .fc-campo').length,
  }));
  const okExp = exp.botones.every(Boolean) && exp.vidrios.every(Boolean) && exp.formularios === 0 && exp.controles >= 5;
  r('Componentes de la biblioteca expandidos', okExp, `botones ${exp.botones.filter(Boolean).length}/${exp.botones.length}, vidrio con desenfoque en la tarjeta del hero ${exp.vidrios.filter(Boolean).length}/1, formulario: ${exp.controles} campos y ${exp.formularios} etiquetas fc- sin expandir`);
  await p.focus('.motivo[data-motivo="roto"]');
  await p.keyboard.press('Enter');
  await p.waitForTimeout(400);
  const sel = await p.evaluate(() => ({
    pulsado: [...document.querySelectorAll('.motivo')].map((c) => c.getAttribute('aria-pressed')).join(','),
    titulo: document.querySelector('#r-titulo').textContent,
    foto: document.querySelector('#r-foto').dataset.foto,
    motivo: document.querySelector('select[name="motivo"]').value,
    anillo: getComputedStyle(document.activeElement).outlineStyle,
  }));
  r('Selector de motivos (teclado)', sel.pulsado === 'false,false,true,false,false' && sel.motivo === 'roto' && sel.foto === 'motivo-roto' && sel.anillo !== 'none',
    `aria-pressed ${sel.pulsado}; «${sel.titulo}»; foto ${sel.foto}; motivo del formulario ${sel.motivo}; foco ${sel.anillo}`);
  await p.evaluate(() => document.querySelector('#formulario').scrollIntoView());
  await p.click('#formulario button[type="submit"]');
  const errores = await p.evaluate(() => document.querySelectorAll('#formulario [data-fc-estado="error"]').length);
  r('Formulario: errores bajo cada campo', errores >= 3, `enviado vacío: ${errores} campos marcados con su error; con datos válidos envía a mailto:citas@pausa.example (dirección de prueba, .example)`);
  const huecos = await p.evaluate(() => [...document.querySelectorAll('[data-foto]')].map((f) => f.dataset.foto + ':' + (getComputedStyle(f, '::after').content.includes('Imagen pendiente') ? 'pendiente' : 'foto')));
  const generadas = await p.evaluate(() => document.querySelectorAll('main img, main canvas').length);
  r('Imágenes: solo del cliente', generadas === 0, `${huecos.length} huecos (${huecos.join(', ')}); imágenes generadas o de stock: ${generadas}`);
  await ctx.close();
}
{
  const { ctx, p } = await abrir(1440, 900, { reducedMotion: 'reduce' });
  await p.click('.motivo[data-motivo="ninos"]');
  const inmediato = await p.evaluate(() => document.querySelector('#r-titulo').textContent);
  const quietos = await p.evaluate(() => [...document.querySelectorAll('[data-moment]')].map((m) => `${m.dataset.moment}: ${m.dataset.momentStill || 'en marcha'}`));
  const anims = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
  r('Movimiento reducido', anims === 0 && quietos.every((q) => q.includes('reduced')) && inmediato === 'Una primera visita tranquila', `animaciones corriendo: ${anims}; momentos: ${quietos.join(', ')}; la respuesta cambia al instante`);
  await ctx.close();
}
// Video del recorrido (movimiento normal): entrada del hero, selector, frase que se enciende y la cita paso a paso.
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'es-MX', recordVideo: { dir: join(aqui, 'video'), size: { width: 1440, height: 900 } } });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1800);
  const bajar = async (hasta, ms) => {
    const desde = await p.evaluate(() => scrollY);
    const pasos = Math.max(1, Math.round(ms / 16));
    for (let i = 1; i <= pasos; i++) { await p.evaluate((y) => scrollTo(0, y), desde + (hasta - desde) * (i / pasos)); await p.waitForTimeout(16); }
  };
  const y = async (sel) => p.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, sel);
  await bajar(await y('#motivos'), 1200);
  await p.waitForTimeout(600);
  for (const m of ['revision', 'roto', 'estetica', 'ninos']) { await p.click(`.motivo[data-motivo="${m}"]`); await p.waitForTimeout(1100); }
  await bajar(await y('#tratamientos'), 1200); await p.waitForTimeout(900);
  const antes = await y('#antes');
  await bajar(antes - 450, 1200); await bajar(antes + 300, 3200); await p.waitForTimeout(600);
  const pc = await y('#primera-cita');
  await bajar(pc, 1200); await bajar(pc + 900, 5200); await p.waitForTimeout(700);
  await bajar(await y('#preguntas'), 1400); await p.waitForTimeout(700);
  await bajar(await y('#consultorio'), 1000); await p.waitForTimeout(600);
  await bajar(await y('#cita'), 1000); await p.waitForTimeout(900);
  await bajar(await p.evaluate(() => document.documentElement.scrollHeight - innerHeight), 1200); await p.waitForTimeout(1200);
  await ctx.close();
  const webm = readdirSync(join(aqui, 'video')).filter((f) => f.endsWith('.webm') && f !== 'recorrido.webm').map((f) => join(aqui, 'video', f)).pop();
  renameSync(webm, join(aqui, 'video', 'recorrido.webm'));
}
await b.close();
srv.close();
writeFileSync(join(aqui, 'resultado.json'), JSON.stringify({ fecha: new Date().toISOString(), pruebas: res }, null, 2));
for (const x of res) console.log(x.estado.padEnd(6), x.nombre, '—', x.detalle);
process.exit(res.some((x) => x.estado === 'falla') ? 1 : 0);
