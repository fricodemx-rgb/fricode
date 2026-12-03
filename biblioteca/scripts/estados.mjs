// Sistema de estados de los componentes.
//
// Un módulo DECLARA su estado en modulo.json; la QA COMPRUEBA que la evidencia lo respalda.
// Si un módulo declara más de lo que la evidencia permite, la prueba "Estado declarado" falla.
//
//   Pendiente           → planificado, sin código.
//   Borrador            → hay código (core/index.ts) y compila.
//   En revisión visual  → QA técnica sin fallas (solo se tolera "no ejecutado" en Navegadores),
//                         contrato al día y evaluación visual del director registrada para esta versión.
//   Verificado          → todas las pruebas en ok (incluye navegadores) y evaluación visual APROBADA
//                         por el usuario para esta versión, con todos los criterios ≥ 4 (o N/A justificado).
//   En producción       → Verificado + al menos un proyecto real que lo usa (modulo.json → produccion).
//   Deprecado           → indica motivo y reemplazo; se mantiene publicado para no romper proyectos.

export const ESTADOS = ['Pendiente', 'Borrador', 'En revisión visual', 'Verificado', 'En producción', 'Deprecado'];

// "no aplica" cuenta como ok: la QA solo lo emite cuando modulo.json → qa.noAplica declara la razón.
const cumple = (x) => x.estado === 'ok' || x.estado === 'no aplica';

const TECNICAS_TOLERADAS_EN_REVISION = new Set(['Navegadores', 'Visual (4 anchos)', 'Evaluación visual']);

/** Requisitos de un estado, evaluados contra la evidencia. Devuelve la lista de requisitos incumplidos. */
function faltantesPara(estado, { meta, pruebas, tieneCodigo }) {
  const p = (n) => pruebas.find((x) => x.nombre === n);
  const f = [];
  if (estado === 'Pendiente') return f;
  if (estado === 'Deprecado') {
    if (!meta.deprecado?.motivo) f.push('modulo.json → deprecado.motivo');
    if (!meta.deprecado?.reemplazo) f.push('modulo.json → deprecado.reemplazo');
    return f;
  }
  if (!tieneCodigo) f.push('existe core/index.ts');
  if (estado === 'Borrador') return f;

  for (const x of pruebas) {
    if (x.nombre === 'Estado declarado') continue;
    if (x.estado === 'falla') f.push(`"${x.nombre}" sin fallas`);
    else if (!cumple(x) && !TECNICAS_TOLERADAS_EN_REVISION.has(x.nombre)) f.push(`"${x.nombre}" en ok (está: ${x.estado})`);
  }
  if (p('Contrato público')?.estado !== 'ok') f.push('contrato público al día');
  const ev = p('Evaluación visual');
  if (!ev || !ev.datos?.registrada) f.push('evaluación visual del director registrada para esta versión');
  if (estado === 'En revisión visual') return f;

  for (const x of pruebas) if (x.nombre !== 'Estado declarado' && !cumple(x)) f.push(`"${x.nombre}" en ok (está: ${x.estado})`);
  if (estado === 'Verificado') return [...new Set(f)];

  if (!meta.produccion?.length) f.push('modulo.json → produccion: al menos un proyecto real');
  return [...new Set(f)];
}

/** Estado más alto que la evidencia respalda (ignora Deprecado, que es una decisión, no un logro). */
export function estadoMaximo(ctx) {
  let max = 'Pendiente';
  for (const e of ['Borrador', 'En revisión visual', 'Verificado', 'En producción']) {
    if (faltantesPara(e, ctx).length) break;
    max = e;
  }
  return max;
}

export function evaluarEstado(ctx) {
  const declarado = ctx.meta.estado;
  if (!ESTADOS.includes(declarado)) return { declarado, valido: false, faltantes: [`estado desconocido; válidos: ${ESTADOS.join(', ')}`], maximo: estadoMaximo(ctx) };
  const faltantes = faltantesPara(declarado, ctx);
  return { declarado, valido: faltantes.length === 0, faltantes, maximo: estadoMaximo(ctx) };
}
