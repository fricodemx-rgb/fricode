// Empaqueta cada módulo en dos formatos:
//   dist-core/<modulo>/        → paquete distribuible: core.js, html.js, react.js, estilos.css (+ chunks compartidos).
//                                React queda como dependencia externa (peer), nunca se incluye.
//   standalone/<modulo>.html   → la demo HTML en UN solo archivo (CSS y JS en línea), lista para publicar como artefacto.
// Las versiones inmutables las crea scripts/publicar.mjs a partir de estas salidas.
import { build } from 'vite';
import { readdirSync, existsSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const modulos = readdirSync(join(raiz, 'modulos')).filter((d) => existsSync(join(raiz, 'modulos', d, 'modulo.json')));
const tmp = join(raiz, '.tmp-empaquetar');
mkdirSync(join(raiz, 'standalone'), { recursive: true });

for (const m of modulos) {
  const dirModulo = join(raiz, 'modulos', m);

  // 1) Paquete distribuible (una entrada por adaptador)
  const entradas = Object.fromEntries(
    [
      ['core', 'core/index.ts'],
      ['html', 'html/index.ts'],
      ['react', 'react/index.ts'],
    ].filter(([, f]) => existsSync(join(dirModulo, f))).map(([k, f]) => [k, join(dirModulo, f)]),
  );
  if (Object.keys(entradas).length) {
    await build({
      configFile: false,
      root: raiz,
      logLevel: 'warn',
      build: {
        outDir: join(raiz, 'dist-core', m),
        emptyOutDir: true,
        minify: true,
        lib: { entry: entradas, formats: ['es'], fileName: (_, nombre) => `${nombre}.js`, cssFileName: 'estilos' },
        rollupOptions: { external: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'] },
      },
    });
  }

  // 2) Demo HTML en un solo archivo
  if (existsSync(join(dirModulo, 'demo.html'))) {
    const out = join(tmp, m);
    await build({
      configFile: false,
      root: raiz,
      base: './',
      logLevel: 'warn',
      build: {
        outDir: out,
        emptyOutDir: true,
        modulePreload: { polyfill: false },
        assetsInlineLimit: 100_000_000,
        rollupOptions: { input: join(dirModulo, 'demo.html') },
      },
    });
    const htmlPath = join(out, 'modulos', m, 'demo.html');
    const base = dirname(htmlPath);
    let html = readFileSync(htmlPath, 'utf8');
    html = html.replace(/<link rel="stylesheet"[^>]*href="(\.[^"]+\.css)"[^>]*>/g, (_, href) => {
      const css = readFileSync(resolve(base, href), 'utf8').replace(/<\/style/gi, '<\\/style');
      return `<style>\n${css}\n</style>`;
    });
    html = html.replace(/<script type="module"[^>]*src="(\.[^"]+\.js)"[^>]*><\/script>/g, (_, src) => {
      const js = readFileSync(resolve(base, src), 'utf8').replace(/<\/script/gi, '<\\/script');
      return `<script type="module">\n${js}\n</script>`;
    });
    html = html.replace(/<link rel="modulepreload"[^>]*>/g, '');
    // En el archivo suelto no existe el Lab: el enlace de regreso se elimina.
    html = html.replace(/\s*<a class="demo-volver"[^>]*>[\s\S]*?<\/a>/, '');
    if (/(?:src|href)="\.{1,2}\//.test(html)) throw new Error(`${m}: el standalone aún referencia archivos locales`);
    writeFileSync(join(raiz, 'standalone', `${m}.html`), html);
  }
  console.log(`empaquetado: ${m}`);
}

rmSync(tmp, { recursive: true, force: true });
