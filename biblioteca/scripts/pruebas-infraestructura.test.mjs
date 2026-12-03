// Pruebas unitarias de la infraestructura (versionado, contrato y estados).
// Uso: npm run test:infra   (node --test)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { salto, saltoRequerido, suficiente } from './semver.mjs';
import { compararContratos } from './contrato.mjs';
import { evaluarEstado, estadoMaximo } from './estados.mjs';

test('semver: tipo de salto', () => {
  assert.equal(salto('0.1.0', '0.1.1'), 'patch');
  assert.equal(salto('0.1.0', '0.2.0'), 'minor');
  assert.equal(salto('0.9.3', '1.0.0'), 'major');
  assert.equal(salto('1.2.0', '1.2.0'), 'ninguno');
  assert.equal(salto('1.2.0', '1.1.9'), 'retroceso');
  assert.throws(() => salto('1.2', '1.3.0'));
});

test('semver: salto exigido respeta la regla 0.x', () => {
  assert.equal(saltoRequerido('incompatible', '0.1.0'), 'minor');
  assert.equal(saltoRequerido('incompatible', '1.0.0'), 'major');
  assert.equal(saltoRequerido('adicion', '0.1.0'), 'patch');
  assert.equal(saltoRequerido('adicion', '1.4.2'), 'minor');
  assert.ok(suficiente('major', 'minor'));
  assert.ok(!suficiente('patch', 'minor'));
  assert.ok(!suficiente('retroceso', 'ninguno'));
});

const base = {
  exportaciones: { core: ['A', 'B'] },
  propiedades: { variante: { tipo: 'enum', valores: ['solido', 'fantasma'], defecto: 'solido', descripcion: 'x' } },
  clasesCss: ['fc-boton'],
};
const clon = () => structuredClone(base);

test('contrato: sin cambios', () => {
  assert.deepEqual(compararContratos(base, clon()), []);
});

test('contrato: añadir un valor de enum o una exportación es adición', () => {
  const n = clon();
  n.propiedades.variante.valores.push('vidrio');
  n.exportaciones.core.push('C');
  const c = compararContratos(base, n);
  assert.equal(c.length, 2);
  assert.ok(c.every((x) => x.tipo === 'adicion'));
});

test('contrato: quitar una variante o una clase, o cambiar un defecto, es incompatible', () => {
  for (const mutar of [
    (n) => n.propiedades.variante.valores.pop(),
    (n) => n.clasesCss.pop(),
    (n) => (n.propiedades.variante.defecto = 'fantasma'),
    (n) => n.exportaciones.core.shift(),
  ]) {
    const n = clon();
    mutar(n);
    const c = compararContratos(base, n);
    assert.ok(c.some((x) => x.tipo === 'incompatible'), JSON.stringify(c));
  }
});

test('contrato: volver obligatoria una propiedad es incompatible; cambiar la descripción es documentación', () => {
  const n = clon();
  n.propiedades.variante.requerido = true;
  n.propiedades.variante.descripcion = 'y';
  const tipos = compararContratos(base, n).map((x) => x.tipo).sort();
  assert.deepEqual(tipos, ['documentacion', 'incompatible']);
});

const ok = (nombre) => ({ nombre, estado: 'ok' });
const pruebasTecnicas = ['Consola limpia', 'Accesibilidad (axe)', 'Rendimiento', 'Contrato público'].map(ok);
const evaluacion = (aprobada) => ({ nombre: 'Evaluación visual', estado: aprobada ? 'ok' : 'pendiente', datos: { registrada: true } });

test('estados: no se puede declarar más de lo que la evidencia respalda', () => {
  const ctx = { meta: { estado: 'Verificado' }, tieneCodigo: true, pruebas: [...pruebasTecnicas, evaluacion(false), { nombre: 'Navegadores', estado: 'no ejecutado' }] };
  const r = evaluarEstado(ctx);
  assert.equal(r.valido, false);
  assert.equal(r.maximo, 'En revisión visual');
});

test('estados: una falla técnica impide la revisión visual', () => {
  const ctx = { meta: { estado: 'En revisión visual' }, tieneCodigo: true, pruebas: [...pruebasTecnicas, evaluacion(false), { nombre: 'Rendimiento', estado: 'falla' }] };
  assert.equal(evaluarEstado(ctx).valido, false);
  assert.equal(estadoMaximo(ctx), 'Borrador');
});

test('estados: Verificado exige todo en ok y En producción exige un proyecto', () => {
  const pruebas = [...pruebasTecnicas, evaluacion(true), ok('Navegadores')];
  assert.equal(evaluarEstado({ meta: { estado: 'Verificado' }, tieneCodigo: true, pruebas }).valido, true);
  assert.equal(evaluarEstado({ meta: { estado: 'En producción', produccion: [] }, tieneCodigo: true, pruebas }).valido, false);
  assert.equal(evaluarEstado({ meta: { estado: 'En producción', produccion: ['fricode.mx'] }, tieneCodigo: true, pruebas }).valido, true);
});

test('estados: Deprecado exige motivo y reemplazo', () => {
  assert.equal(evaluarEstado({ meta: { estado: 'Deprecado' }, pruebas: [] }).valido, false);
  assert.equal(evaluarEstado({ meta: { estado: 'Deprecado', deprecado: { motivo: 'x', reemplazo: '14@1.0.0' } }, pruebas: [] }).valido, true);
});

test('estados: "no aplica" (declarado con razón por la QA) cuenta como cumplido; "no ejecutado" no', () => {
  const na = { nombre: 'Objetivos táctiles', estado: 'no aplica' };
  const pruebas = [...pruebasTecnicas, na, evaluacion(true), ok('Navegadores')];
  assert.equal(evaluarEstado({ meta: { estado: 'Verificado' }, tieneCodigo: true, pruebas }).valido, true);
  const sinEjecutar = [...pruebasTecnicas, { nombre: 'Objetivos táctiles', estado: 'no ejecutado' }, evaluacion(true), ok('Navegadores')];
  assert.equal(evaluarEstado({ meta: { estado: 'Verificado' }, tieneCodigo: true, pruebas: sinEjecutar }).valido, false);
});
