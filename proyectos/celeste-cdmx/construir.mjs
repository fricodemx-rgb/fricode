// Construye Celeste · CDMX.
//   1) fotos.css y fotos.js a partir de fotos.json y de los archivos que existan en img/.
//   2) dist/celeste-cdmx.html: la página en UN archivo (CSS, JS y fotos en línea), lista para artefacto.
// Uso: node construir.mjs            (desde esta carpeta; usa el vite de la biblioteca)
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const aqui = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(aqui, '../../biblioteca/package.json'));
const { build } = await import(require.resolve('vite'));

const { fotos } = JSON.parse(readFileSync(join(aqui, 'fotos.json'), 'utf8'));
const css = [];
const creditos = [];
const ilustradas = [];
for (const f of fotos) {
  // Una fotografía real siempre gana a la ilustración: el .svg solo se usa si no hay foto.
  const archivo = ['webp', 'jpg', 'jpeg', 'avif', 'svg'].map((e) => `img/${f.id}.${e}`).find((r) => existsSync(join(aqui, r)));
  if (!archivo) continue;
  css.push(`[data-foto='${f.id}'] { --foto: url('./${archivo}'); }\n[data-foto='${f.id}']::after { display: none; }`);
  if (archivo.endsWith('.svg')) ilustradas.push(f.id);
  else if (f.credito) creditos.push(`${f.lugar}: ${f.credito}`);
}
writeFileSync(join(aqui, 'fotos.css'), `/* GENERADO por construir.mjs desde fotos.json: ${css.length} de ${fotos.length} fotos presentes. */\n${css.join('\n')}\n`);
writeFileSync(join(aqui, 'fotos.js'), `// GENERADO por construir.mjs\nexport const CREDITOS = ${JSON.stringify(creditos)};\nexport const ILUSTRADAS = ${JSON.stringify(ilustradas)};\n`);
console.log(`imágenes: ${css.length} de ${fotos.length} presentes (${ilustradas.length} ilustraciones, ${css.length - ilustradas.length} fotos)`);

if (process.argv.includes('--sin-dist')) process.exit(0);
const tmp = join(aqui, '.tmp');
await build({
  configFile: false,
  root: aqui,
  base: './',
  logLevel: 'warn',
  build: { outDir: tmp, emptyOutDir: true, modulePreload: { polyfill: false }, assetsInlineLimit: 100_000_000, rollupOptions: { input: join(aqui, 'index.html') } },
});
let html = readFileSync(join(tmp, 'index.html'), 'utf8');
html = html.replace(/<link rel="stylesheet"[^>]*href="(\.[^"]+\.css)"[^>]*>/g, (_, h) => `<style>\n${readFileSync(resolve(tmp, h), 'utf8').replace(/<\/style/gi, '<\\/style')}\n</style>`);
html = html.replace(/<script type="module"[^>]*src="(\.[^"]+\.js)"[^>]*><\/script>/g, (_, s) => `<script type="module">\n${readFileSync(resolve(tmp, s), 'utf8').replace(/<\/script/gi, '<\\/script')}\n</script>`);
html = html.replace(/<link rel="modulepreload"[^>]*>/g, '');
if (/(?:src|href)="\.{1,2}\//.test(html)) throw new Error('el archivo único aún referencia archivos locales');
mkdirSync(join(aqui, 'dist'), { recursive: true });
writeFileSync(join(aqui, 'dist', 'celeste-cdmx.html'), html);
rmSync(tmp, { recursive: true, force: true });
console.log(`dist/celeste-cdmx.html: ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB`);
