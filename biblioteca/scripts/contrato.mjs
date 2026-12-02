// Contrato público de cada módulo (api.json).
//
// El contrato es todo aquello de lo que un proyecto puede depender:
//   exportaciones de cada entrada (core / html / react), esquema de propiedades,
//   nombre y atributos del elemento HTML, clases CSS, variables --fc-* que consume
//   y variables propias que se pueden personalizar.
// Se extrae del PAQUETE CONSTRUIDO (dist-core), no del código fuente: se compara lo que de verdad se entrega.
//
// Uso:  npm run contrato -- 14      → compara y, si el salto de versión es suficiente y hay entrada en
//                                     CHANGELOG.md, actualiza modulos/<m>/api.json.
// La QA (qa/run.mjs) usa las mismas funciones para fallar si el contrato cambió sin versión ni changelog.

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { salto, saltoRequerido, suficiente, NIVELES } from './semver.mjs';

export const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Entorno mínimo para poder importar los adaptadores en Node sin un navegador. */
function simularDom() {
  const definidos = new Map();
  globalThis.HTMLElement ??= class {};
  globalThis.customElements ??= { get: (n) => definidos.get(n), define: (n, c) => definidos.set(n, c) };
  return definidos;
}

const ordenar = (o) =>
  Array.isArray(o) ? o.map(ordenar) : o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, ordenar(o[k])])) : o;

export async function generarContrato(m) {
  const dir = join(raiz, 'dist-core', m);
  if (!existsSync(dir)) throw new Error(`${m}: no existe dist-core (ejecuta npm run build)`);
  const definidos = simularDom();
  const exportaciones = {};
  let core = null;
  for (const entrada of ['core', 'html', 'react']) {
    const f = join(dir, `${entrada}.js`);
    if (!existsSync(f)) continue;
    const mod = await import(pathToFileURL(f).href + `?t=${Date.now()}`);
    exportaciones[entrada] = Object.keys(mod).sort();
    if (entrada === 'core') core = mod;
  }
  const elementos = Object.fromEntries([...definidos].map(([n, c]) => [n, { atributos: [...(c.observedAttributes ?? [])].sort() }]));

  const css = readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');
  const clases = [...new Set(css.match(/\.fc-[a-z0-9_-]+/g) ?? [])].map((c) => c.slice(1)).sort();
  const declaradas = new Set([...css.matchAll(/(--fc-[a-z0-9-]+)\s*:/g)].map((x) => x[1]));
  const usadas = new Set([...css.matchAll(/var\((--fc-[a-z0-9-]+)/g)].map((x) => x[1]));

  return ordenar({
    exportaciones,
    propiedades: core?.PROPIEDADES ? JSON.parse(JSON.stringify(core.PROPIEDADES)) : {},
    elementosHtml: elementos,
    clasesCss: clases,
    variablesConsumidas: [...usadas].filter((v) => !declaradas.has(v)).sort(),
    variablesPersonalizables: [...declaradas].sort(),
  });
}

/** Aplana el contrato en claves comparables; los arreglos se tratan como conjuntos (añadir un valor = adición). */
function aplanar(o, prefijo = '', out = {}) {
  if (Array.isArray(o)) {
    for (const v of o) out[`${prefijo}[${typeof v === 'object' ? JSON.stringify(v) : v}]`] = true;
    if (!o.length) out[prefijo] = '[]';
  } else if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) aplanar(v, prefijo ? `${prefijo}.${k}` : k, out);
  } else out[prefijo] = o;
  return out;
}

/** Diferencias entre dos contratos, clasificadas por tipo de cambio. */
export function compararContratos(viejo, nuevo) {
  const a = aplanar(viejo);
  const b = aplanar(nuevo);
  const cambios = [];
  for (const k of Object.keys(a)) {
    if (!(k in b)) cambios.push({ clave: k, tipo: k.endsWith('.descripcion') ? 'documentacion' : 'incompatible', detalle: 'eliminado' });
    else if (a[k] !== b[k]) cambios.push({ clave: k, tipo: k.endsWith('.descripcion') ? 'documentacion' : 'incompatible', detalle: `${JSON.stringify(a[k])} → ${JSON.stringify(b[k])}` });
  }
  for (const k of Object.keys(b)) {
    if (k in a) continue;
    // Una propiedad que pasa a ser obligatoria rompe a quien no la enviaba.
    const tipo = k.endsWith('.requerido') && b[k] === true ? 'incompatible' : k.endsWith('.descripcion') ? 'documentacion' : 'adicion';
    cambios.push({ clave: k, tipo, detalle: 'añadido' });
  }
  return cambios;
}

export function leerMeta(m) {
  return JSON.parse(readFileSync(join(raiz, 'modulos', m, 'modulo.json'), 'utf8'));
}

export function tieneEntradaChangelog(m, version) {
  const f = join(raiz, 'modulos', m, 'CHANGELOG.md');
  return existsSync(f) && new RegExp(`^## \\[${version.replace(/\./g, '\\.')}\\]`, 'm').test(readFileSync(f, 'utf8'));
}

/** Evalúa el estado del contrato de un módulo. Lo usa la QA y el comando `contrato`. */
export async function verificarContrato(m) {
  const meta = leerMeta(m);
  const actual = await generarContrato(m);
  const archivo = join(raiz, 'modulos', m, 'api.json');
  const changelog = tieneEntradaChangelog(m, meta.version);
  if (!existsSync(archivo)) return { m, meta, actual, sinRegistro: true, cambios: [], changelog };
  const registrado = JSON.parse(readFileSync(archivo, 'utf8'));
  const cambios = compararContratos(registrado.contrato, actual);
  const requerido = cambios.reduce((max, c) => {
    const r = saltoRequerido(c.tipo, registrado.version);
    return NIVELES.indexOf(r) > NIVELES.indexOf(max) ? r : max;
  }, 'ninguno');
  const dado = salto(registrado.version, meta.version);
  return { m, meta, actual, registrado, cambios, requerido, dado, versionOk: suficiente(dado, requerido), changelog };
}

// ── CLI ─────────────────────────────────────────────────────────────
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const filtro = process.argv[2];
  const modulos = readdirSync(join(raiz, 'modulos')).filter((d) => existsSync(join(raiz, 'modulos', d, 'modulo.json')) && (!filtro || d.startsWith(filtro)));
  let error = false;
  for (const m of modulos) {
    const v = await verificarContrato(m);
    const guardar = () =>
      writeFileSync(join(raiz, 'modulos', m, 'api.json'), JSON.stringify({ modulo: m, version: v.meta.version, contrato: v.actual }, null, 2) + '\n');
    if (!v.changelog) {
      console.error(`✗ ${m}: CHANGELOG.md no tiene la entrada "## [${v.meta.version}]"`);
      error = true;
      continue;
    }
    if (v.sinRegistro) {
      guardar();
      console.log(`✓ ${m}: contrato inicial registrado en v${v.meta.version}`);
      continue;
    }
    if (!v.cambios.length) {
      if (v.registrado.version !== v.meta.version) guardar();
      console.log(`✓ ${m}: sin cambios en el contrato público (v${v.meta.version})`);
      continue;
    }
    for (const c of v.cambios) console.log(`  ${c.tipo.padEnd(13)} ${c.clave}: ${c.detalle}`);
    if (!v.versionOk) {
      console.error(`✗ ${m}: el contrato cambió y exige un salto "${v.requerido}" desde ${v.registrado.version}; modulo.json dice ${v.meta.version} (salto "${v.dado}")`);
      error = true;
      continue;
    }
    guardar();
    console.log(`✓ ${m}: contrato actualizado a v${v.meta.version} (salto ${v.dado}, exigido ${v.requerido})`);
  }
  process.exitCode = error ? 1 : 0;
}
