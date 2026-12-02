import { PLAN } from './plan';

type Estado = 'Pendiente' | 'Borrador' | 'En revisión visual' | 'Verificado' | 'En producción' | 'Deprecado';
interface Modulo {
  id: string;
  nombre: string;
  version?: string;
  estado: Estado;
  descripcion: string;
  qa?: { paginas?: Record<string, string> };
}
interface Resultado {
  fecha: string;
  version?: string;
  estadoMaximo?: Estado;
  aprobado: boolean;
  pruebas: { nombre: string; estado: 'ok' | 'falla' | 'pendiente' | 'no ejecutado'; detalle: string }[];
}

const modulos = import.meta.glob<Modulo>('../modulos/*/modulo.json', { eager: true, import: 'default' });
const resultados = import.meta.glob<Resultado>('../modulos/*/qa/resultado.json', { eager: true, import: 'default' });

const porId = new Map<string, { carpeta: string; m: Modulo; r?: Resultado }>();
for (const [ruta, m] of Object.entries(modulos)) {
  const carpeta = ruta.split('/')[2];
  porId.set(m.id, { carpeta, m, r: resultados[`../modulos/${carpeta}/qa/resultado.json`] });
}

const lista = document.querySelector<HTMLOListElement>('#lista')!;
const resumen = document.querySelector<HTMLDListElement>('#resumen')!;

const conteo: Record<Estado, number> = { Pendiente: 0, Borrador: 0, 'En revisión visual': 0, Verificado: 0, 'En producción': 0, Deprecado: 0 };

for (const p of PLAN) {
  const real = porId.get(p.id);
  const estado = real?.m.estado ?? 'Pendiente';
  conteo[estado]++;

  const li = document.createElement('li');
  li.className = `lab-modulo lab-modulo--${estado.toLowerCase().replace(/\s+/g, '-')}`;

  const encabezado = document.createElement('div');
  encabezado.className = 'lab-modulo__encabezado';
  const num = document.createElement('span');
  num.className = 'lab-modulo__num';
  num.textContent = p.id;
  const titulo = document.createElement('h2');
  titulo.textContent = p.nombre;
  const chip = document.createElement('span');
  chip.className = 'lab-chip';
  chip.textContent = real?.m.version ? `${estado} · v${real.m.version}` : estado;
  encabezado.append(num, titulo, chip);
  li.append(encabezado);

  const meta = document.createElement('p');
  meta.className = 'lab-modulo__meta';
  meta.textContent = real ? real.m.descripcion : `Etapa ${p.etapa} del roadmap.`;
  li.append(meta);

  if (real) {
    if (real.r) {
      const ok = real.r.pruebas.filter((x) => x.estado === 'ok').length;
      const qa = document.createElement('p');
      qa.className = 'lab-modulo__qa';
      qa.textContent = `QA ${real.r.fecha.slice(0, 10)}${real.r.version ? ` (v${real.r.version})` : ''}: ${ok}/${real.r.pruebas.length} pruebas en ok` +
        (real.r.estadoMaximo ? ` · máximo respaldado por la evidencia: ${real.r.estadoMaximo}` : '');
      const det = document.createElement('ul');
      det.className = 'lab-pruebas';
      for (const x of real.r.pruebas) {
        const it = document.createElement('li');
        it.dataset.estado = x.estado;
        it.textContent = `${x.nombre}: ${x.estado}`;
        it.title = x.detalle;
        det.append(it);
      }
      li.append(qa, det);
    }
    const paginas = real.m.qa?.paginas ?? { html: 'demo.html' };
    const nombres: Record<string, string> = { html: 'Demo HTML →', react: 'Demo React →', revision: 'Banco de revisión →' };
    const enlaces = document.createElement('p');
    enlaces.className = 'lab-enlaces';
    for (const [k, f] of Object.entries(paginas)) {
      const a = document.createElement('a');
      a.className = 'lab-enlace';
      a.href = `./modulos/${real.carpeta}/${f}`;
      a.textContent = nombres[k] ?? `${f} →`;
      enlaces.append(a);
    }
    li.append(enlaces);
  }
  lista.append(li);
}

for (const [k, v] of Object.entries(conteo)) {
  const dt = document.createElement('dt');
  dt.textContent = k;
  const dd = document.createElement('dd');
  dd.textContent = String(v);
  resumen.append(dt, dd);
}
