// Utilidades de versionado semántico de la biblioteca.
//
// Regla de la biblioteca (igual que el operador ^ de npm):
//   - Versión ≥ 1.0.0:  cambio incompatible → major · adición compatible → minor · solo documentación/visual → patch
//   - Versión 0.x.y:    cambio incompatible → minor · adición compatible → patch · solo documentación/visual → patch
// Así un proyecto que fija "^0.1.0" o "^1.2.0" nunca recibe un cambio que lo rompa.

export const NIVELES = ['ninguno', 'patch', 'minor', 'major'];

export function parsear(v) {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(v ?? ''));
  if (!m) throw new Error(`Versión inválida: "${v}" (se espera MAJOR.MINOR.PATCH)`);
  return m.slice(1).map(Number);
}

/** Qué tipo de salto hay de `vieja` a `nueva`: 'ninguno' | 'patch' | 'minor' | 'major' | 'retroceso'. */
export function salto(vieja, nueva) {
  const a = parsear(vieja);
  const b = parsear(nueva);
  for (let i = 0; i < 3; i++) {
    if (b[i] > a[i]) return NIVELES[3 - i];
    if (b[i] < a[i]) return 'retroceso';
  }
  return 'ninguno';
}

/** Salto mínimo exigido para un tipo de cambio ('incompatible' | 'adicion' | 'documentacion') desde `vieja`. */
export function saltoRequerido(tipoCambio, vieja) {
  const cero = parsear(vieja)[0] === 0;
  if (tipoCambio === 'incompatible') return cero ? 'minor' : 'major';
  if (tipoCambio === 'adicion') return cero ? 'patch' : 'minor';
  if (tipoCambio === 'documentacion') return 'patch';
  return 'ninguno';
}

export const suficiente = (dado, requerido) => dado !== 'retroceso' && NIVELES.indexOf(dado) >= NIVELES.indexOf(requerido);
