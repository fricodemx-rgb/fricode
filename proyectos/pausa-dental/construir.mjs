// Construye Pausa (ejemplo dental).
//   1) fotos.css y fotos.js con las fotos que mandó el usuario en imagenes/dental/ (sin foto: «Imagen pendiente»).
//   2) dist/pausa-dental.html: la página en UN archivo (CSS, JS y fotos en línea).
// Uso: node construir.mjs            (desde cualquier carpeta; usa el vite de la biblioteca)
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const aqui = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(aqui, '../../biblioteca/package.json'));
const { build } = await import(require.resolve('vite'));

const FOTOS = ['consultorio', 'equipo', 'recepcion'];
const CARPETA = '../../imagenes/dental';
const css = [];
const pendientes = [];
for (const id of FOTOS) {
  const archivo = ['jpg', 'jpeg', 'png', 'webp', 'avif'].map((e) => `${CARPETA}/${id}.${e}`).find((r) => existsSync(join(aqui, r)));
  if (!archivo) { pendientes.push(id); continue; }
  css.push(`[data-foto='${id}'] { --foto: url('${archivo}'); }\n[data-foto='${id}']::after { display: none; }`);
}
writeFileSync(join(aqui, 'fotos.css'), `/* GENERADO por construir.mjs: ${css.length} de ${FOTOS.length} fotos presentes. */\n${css.join('\n')}\n`);
writeFileSync(join(aqui, 'fotos.js'), `// GENERADO por construir.mjs\nexport const PENDIENTES = ${JSON.stringify(pendientes)};\nexport const TOTAL = ${FOTOS.length};\n`);
console.log(`fotos: ${css.length} de ${FOTOS.length}; pendientes: ${pendientes.join(', ') || 'ninguna'}`);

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
writeFileSync(join(aqui, 'dist', 'pausa-dental.html'), html);
rmSync(tmp, { recursive: true, force: true });
console.log(`dist/pausa-dental.html: ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB`);
