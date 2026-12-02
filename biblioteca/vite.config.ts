import { defineConfig } from 'vite';
import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

// Lab = index.html (galería) + todas las páginas .html de cada módulo (demo HTML, demo React…).
const paginas = readdirSync(resolve(import.meta.dirname, 'modulos')).flatMap((d) =>
  existsSync(resolve(import.meta.dirname, 'modulos', d))
    ? readdirSync(resolve(import.meta.dirname, 'modulos', d))
        .filter((f) => f.endsWith('.html'))
        .map((f) => [`${d}/${f.replace(/\.html$/, '')}`, resolve(import.meta.dirname, 'modulos', d, f)] as const)
    : [],
);

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        lab: resolve(import.meta.dirname, 'index.html'),
        ...Object.fromEntries(paginas),
      },
    },
  },
});
