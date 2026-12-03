// Genera tokens/estilos.css a partir de los tokens de cada sistema de diseño
// (tokens/fuentes/<estilo>.json, copiados de los artefactos "Estilo · …")
// y de la capa semántica (tokens/semantica.json).
// Cada estilo queda bajo [data-estilo="<slug>"]; los componentes leen solo --fc-*.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const semantica = JSON.parse(readFileSync(join(raiz, 'tokens/semantica.json'), 'utf8'));

const valorColor = (t, tema) => (typeof t.value === 'string' ? t.value : (t.value[tema] ?? Object.values(t.value)[0]));
const ref = (v) => v.replace(/\{([A-Za-z0-9_.-]+)\}/g, (_, n) => `var(--${n})`);

let css = `/* GENERADO por scripts/tokens.mjs — no editar a mano. Fuente: tokens/fuentes/*.json + tokens/semantica.json */\n`;

for (const archivo of readdirSync(join(raiz, 'tokens/fuentes')).sort()) {
  const slug = archivo.replace(/\.json$/, '');
  const t = JSON.parse(readFileSync(join(raiz, 'tokens/fuentes', archivo), 'utf8'));
  const mapa = semantica.estilos[slug];
  if (!mapa) throw new Error(`Falta el mapeo semántico de "${slug}" en tokens/semantica.json`);
  const tema = t.color.themes[0].id;
  const lineas = [];
  for (const c of t.color.tokens) lineas.push(`--${c.name}: ${valorColor(c, tema)};`);
  for (const [k, v] of Object.entries(t.type.families)) lineas.push(`--font-${k}: ${v};`);
  for (const fam of ['spacing', 'radius']) for (const x of t[fam]?.tokens ?? []) lineas.push(`--${x.name}: ${x.value};`);
  for (const x of t.shadow?.tokens ?? []) lineas.push(`--${x.name}: ${valorColor(x, tema)};`);
  for (const [rol, v] of Object.entries(mapa)) lineas.push(`--fc-${rol}: ${ref(v)};`);
  css += `\n[data-estilo="${slug}"] {\n  ${lineas.join('\n  ')}\n  color-scheme: ${(semantica.esquemaOscuro ?? []).includes(slug) ? 'dark' : 'light'};\n}\n`;
}

writeFileSync(join(raiz, 'tokens/estilos.css'), css);
console.log('tokens/estilos.css generado');
