// Publica una versión INMUTABLE de un módulo en versiones/<modulo>/<version>/.
//
// Un proyecto que usa la biblioteca fija una versión exacta (p. ej. versiones/14-premium-buttons/0.1.0/html.js)
// y nunca cambia bajo sus pies: las mejoras salen como versiones nuevas, en carpetas nuevas.
//
// Requisitos para publicar: paquete construido, contrato público al día con salto de versión correcto,
// entrada en CHANGELOG.md y que la versión no exista ya. El manifiesto registra el ESTADO declarado y el
// resultado de QA en el momento de publicar, para que nadie confunda una versión en revisión con una verificada.
//
// Uso: npm run publicar -- 14
import { readdirSync, existsSync, mkdirSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { raiz, verificarContrato } from './contrato.mjs';

const filtro = process.argv[2];
if (!filtro) {
  console.error('Indica el módulo: npm run publicar -- 14');
  process.exit(1);
}
const modulos = readdirSync(join(raiz, 'modulos')).filter((d) => d.startsWith(filtro) && existsSync(join(raiz, 'modulos', d, 'modulo.json')));
let error = false;

for (const m of modulos) {
  const v = await verificarContrato(m);
  const version = v.meta.version;
  const destino = join(raiz, 'versiones', m, version);
  const fallas = [];
  if (existsSync(destino)) fallas.push(`la versión ${version} ya está publicada (las versiones son inmutables: sube la versión)`);
  if (!v.changelog) fallas.push(`CHANGELOG.md sin entrada "## [${version}]"`);
  if (v.sinRegistro) fallas.push('no hay api.json (ejecuta npm run contrato)');
  else if (v.cambios.length) fallas.push(`el contrato cambió y api.json no está al día (${v.cambios.length} cambios; ejecuta npm run contrato)`);
  else if (v.registrado.version !== version) fallas.push(`api.json registra ${v.registrado.version} y modulo.json dice ${version}`);
  if (fallas.length) {
    console.error(`✗ ${m}: ${fallas.join(' · ')}`);
    error = true;
    continue;
  }

  mkdirSync(destino, { recursive: true });
  const archivos = {};
  const copiar = (origen, nombre) => {
    copyFileSync(origen, join(destino, nombre));
    archivos[nombre] = 'sha256-' + createHash('sha256').update(readFileSync(origen)).digest('base64');
  };
  const dist = join(raiz, 'dist-core', m);
  for (const f of readdirSync(dist)) copiar(join(dist, f), f);
  const demo = join(raiz, 'standalone', `${m}.html`);
  if (existsSync(demo)) copiar(demo, 'demo.html');
  copiar(join(raiz, 'modulos', m, 'api.json'), 'api.json');

  const qa = join(raiz, 'modulos', m, 'qa', 'resultado.json');
  const r = existsSync(qa) ? JSON.parse(readFileSync(qa, 'utf8')) : null;
  const manifiesto = {
    modulo: m,
    version,
    estado: v.meta.estado,
    fecha: new Date().toISOString(),
    peerDependencies: { react: '>=19' },
    qa: r ? { fecha: r.fecha, version: r.version, aprobado: r.aprobado, pruebas: Object.fromEntries(r.pruebas.map((p) => [p.nombre, p.estado])) } : null,
    archivos,
  };
  if (r && r.version !== version) manifiesto.qa.advertencia = `El último QA se ejecutó sobre ${r.version}, no sobre ${version}`;
  writeFileSync(join(destino, 'manifiesto.json'), JSON.stringify(manifiesto, null, 2) + '\n');

  const indiceF = join(raiz, 'versiones', m, 'indice.json');
  const indice = existsSync(indiceF) ? JSON.parse(readFileSync(indiceF, 'utf8')) : { modulo: m, versiones: [] };
  indice.versiones.push({ version, estado: v.meta.estado, fecha: manifiesto.fecha });
  writeFileSync(indiceF, JSON.stringify(indice, null, 2) + '\n');
  console.log(`✓ ${m}@${version} publicado en versiones/${m}/${version}/ (estado: ${v.meta.estado})`);
}
process.exitCode = error ? 1 : 0;
