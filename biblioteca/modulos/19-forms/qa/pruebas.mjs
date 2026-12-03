// Pruebas propias del módulo 19 (formularios). Las ejecuta qa/run.mjs después de las pruebas generales.
//
//   1. Estados de los campos: en el banco de revisión, para cada estilo × pieza, hover y foco reales
//      (ratón y teclado) cambian la imagen; lleno y error se ven distintos del reposo; el deshabilitado
//      no responde al hover (0 píxeles). Compone las hojas qa/revision/<estilo>.png.
//   2. Contraste de error y foco: --fc-error ≥ 4.5:1 y --fc-foco ≥ 3:1 contra ground y surface de cada estilo.
//   3. Flujo de validación (demo HTML y demo React, mismo guion): sin error mientras escribes; error al salir;
//      el error se va en vivo al corregir; pasar por un obligatorio vacío no lo marca; enviar vacío no envía,
//      lleva el foco al primero y resume; enviar válido envía una vez; FormData correcto; reset limpia.
//   4. Teclado propio de las piezas: flechas en opciones únicas, espacio en píldoras múltiples y en el interruptor.
//   5. Deshabilitado: no recibe foco, no cambia con clic y no viaja en FormData.
//   6. Objetivos táctiles de los controles a 390 px con pointer: coarse (≥ 44 × 44 px).
//   7. Movimiento reducido: nada se desliza, crece ni se dibuja (--fc-campo-m = 0s).
//   8. Expansión del adaptador HTML.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const UMBRAL = 0.02; // un estado "se ve" si cambia al menos el 2 % del área de su objetivo (como en los botones)
const ESPERA = 450; // > transición más larga (0.32 s)

// ── utilidades de contraste ────────────────────────────────────────────
const lum = ([r, g, b]) => {
  const c = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contraste = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

export default async function pruebasPropias({ abrir, r, diferencia, dirQa, url, revision }) {
  const resultados = [];

  // ── 1. Estados de los campos + hojas ───────────────────────────────────
  {
    const { ctx, page } = await abrir(revision, { ancho: 2400, alto: 1200, escala: 2 });
    const estilos = await page.$$eval('.rev-panel', (ps) => ps.map((p) => ({ slug: p.dataset.estilo, nombre: p.getAttribute('aria-label') })));
    const filas = await page.$$eval('[data-estilo="fricode"] .rev-fila', (fs) =>
      fs.map((f) => ({ id: f.querySelector('.rev-celda').dataset.revFila, nombre: f.querySelector('.rev-nombre').textContent })),
    );
    const ESTADOS = ['reposo', 'hover', 'foco', 'lleno', 'error', 'deshabilitado', 'deshabilitado-hover'];
    // Objetivo de la interacción en cada fila: el control; en píldoras, la segunda; en el interruptor, la pista.
    const objetivo = (fila) =>
      fila === 'pildoras' ? '.fc-opcion:nth-child(2) .fc-opcion__control' : fila === 'interruptor' ? '.fc-interruptor__control' : '.fc-campo__control';
    const problemas = [];
    const medidas = [];
    const hojas = [];
    for (const e of estilos) {
      const imagenes = {};
      for (const f of filas) {
        const celdaDe = (estado) => page.locator(`[data-estilo="${e.slug}"] [data-rev-fila="${f.id}"][data-rev-estado="${estado}"]`);
        const fotos = {};
        for (const estado of ESTADOS) {
          const celda = celdaDe(estado);
          await celda.scrollIntoViewIfNeeded();
          await page.mouse.move(2, 2);
          const obj = celda.locator(objetivo(f.id));
          const caja = await obj.boundingBox();
          const area = caja.width * caja.height * 4; // píxeles de dispositivo a DPR 2
          const antes = await celda.screenshot({ animations: 'disabled', caret: 'hide' });
          if (estado === 'hover' || estado === 'deshabilitado-hover') {
            await page.mouse.move(caja.x + caja.width / 2, caja.y + caja.height / 2, { steps: 3 });
          } else if (estado === 'foco') {
            await page.keyboard.press('Shift'); // modalidad teclado: :focus-visible
            await obj.focus();
          }
          await page.waitForTimeout(estado === 'reposo' || estado === 'lleno' || estado === 'error' || estado === 'deshabilitado' ? 0 : ESPERA);
          const despues = await celda.screenshot({ animations: 'disabled', caret: 'hide' });
          fotos[estado] = despues;
          if (estado === 'foco') {
            const ok = await obj.evaluate((n) => document.activeElement === n && n.matches(':focus-visible'));
            if (!ok) problemas.push(`${e.slug} · ${f.id}: el foco con teclado no activa :focus-visible`);
            await obj.evaluate((n) => n.blur());
          }
          if (estado === 'hover' || estado === 'foco' || estado === 'deshabilitado-hover') {
            const d = diferencia(antes, despues);
            const cambio = d.n / area;
            medidas.push({ estilo: e.slug, fila: f.id, estado, cambio: +(cambio * 100).toFixed(2) });
            if (estado === 'deshabilitado-hover' && d.n > 0) problemas.push(`${e.slug} · ${f.id}: el deshabilitado responde al hover (${d.n} px)`);
            if (estado !== 'deshabilitado-hover' && cambio < UMBRAL) problemas.push(`${e.slug} · ${f.id} · ${estado}: cambio ${(cambio * 100).toFixed(2)} % < ${UMBRAL * 100} %`);
          }
        }
        for (const estado of ['lleno', 'error', 'deshabilitado']) {
          const d = diferencia(fotos.reposo, fotos[estado]);
          if (d.ratio === 0) problemas.push(`${e.slug} · ${f.id} · ${estado}: idéntico al reposo`);
        }
        imagenes[f.id] = fotos;
      }
      // Hoja del estilo: filas × estados con las capturas reales tras cada interacción.
      const img = (b) => `<img src="data:image/png;base64,${b.toString('base64')}">`;
      const html = `<!doctype html><meta charset="utf-8"><style>
        body{margin:0;padding:28px 32px;background:#F4F4F2;font:13px/1.4 system-ui,sans-serif;color:#16181D}
        h1{margin:0 0 4px;font-size:18px;font-weight:600} p{margin:0 0 18px;color:#5A5F6A}
        table{border-collapse:collapse} th{font-weight:500;color:#5A5F6A;text-align:left;padding:6px 8px;vertical-align:top}
        td{padding:4px;vertical-align:top} img{display:block;width:270px;height:auto}
      </style><h1>Formularios · ${e.nombre}</h1><p>Capturas reales tras cada interacción (ratón y teclado), DPR 2.</p>
      <table><tr><th></th>${ESTADOS.map((s) => `<th>${s.replace('-', ' + ')}</th>`).join('')}</tr>
      ${filas.map((f) => `<tr><th>${f.nombre}</th>${ESTADOS.map((s) => `<td>${img(imagenes[f.id][s])}</td>`).join('')}</tr>`).join('')}</table>`;
      const hoja = await ctx.newPage();
      await hoja.setViewportSize({ width: 2200, height: 900 });
      await hoja.setContent(html, { waitUntil: 'load' });
      await hoja.screenshot({ path: join(dirQa, 'revision', `${e.slug}.png`), fullPage: true });
      await hoja.close();
      hojas.push(`revision/${e.slug}.png`);
    }
    await ctx.close();
    const n = estilos.length * filas.length;
    resultados.push(
      r(
        'Estados de los campos',
        problemas.length ? 'falla' : 'ok',
        problemas.length
          ? problemas.join('; ')
          : `${n} combinaciones estilo × pieza (${filas.map((f) => f.id).join(', ')}): hover y foco con teclado cambian ≥ ${UMBRAL * 100} % del área de su objetivo, el foco activa :focus-visible, lleno y error se ven distintos del reposo y el deshabilitado no responde al hover (0 píxeles). Hojas: ${hojas.join(', ')}`,
        { hojas, medidas },
      ),
    );
    resultados.push(r('Hojas de revisión', 'ok', `Generadas: ${hojas.join(', ')}`, { hojas }));
  }

  // ── 2. Contraste de error y foco ───────────────────────────────────────
  {
    const { ctx, page } = await abrir(revision, { ancho: 1280 });
    const colores = await page.evaluate(() => {
      const rgb = (panel, v) => {
        const t = document.createElement('span');
        t.style.color = `var(${v})`;
        panel.append(t);
        const c = getComputedStyle(t).color.match(/[\d.]+/g).map(Number);
        t.remove();
        return c;
      };
      return [...document.querySelectorAll('.rev-panel')].map((p) => ({
        estilo: p.dataset.estilo,
        ground: rgb(p, '--fc-ground'),
        surface: rgb(p, '--fc-surface'),
        error: rgb(p, '--fc-error'),
        foco: rgb(p, '--fc-foco'),
      }));
    });
    await ctx.close();
    const filas = colores.map((c) => ({
      estilo: c.estilo,
      error: [contraste(c.error, c.ground), contraste(c.error, c.surface)].map((x) => +x.toFixed(2)),
      foco: [contraste(c.foco, c.ground), contraste(c.foco, c.surface)].map((x) => +x.toFixed(2)),
      opaco: [c.ground, c.surface, c.error, c.foco].every((x) => x.length === 3 || x[3] === 1),
    }));
    const malos = filas.filter((f) => !f.opaco || Math.min(...f.error) < 4.5 || Math.min(...f.foco) < 3);
    resultados.push(
      r(
        'Contraste de error y foco',
        malos.length ? 'falla' : 'ok',
        filas.map((f) => `${f.estilo}: error ${f.error.join(' / ')} · foco ${f.foco.join(' / ')}`).join(' · ') + ' (contra ground / surface; mínimos 4.5 y 3)',
        { filas },
      ),
    );
  }

  // ── 3 y 4. Flujo de validación y teclado, en las dos demos ─────────────
  for (const [nombreDemo, archivo] of [
    ['HTML', 'demo.html'],
    ['React', 'demo-react.html'],
  ]) {
    const { ctx, page, errores } = await abrir(url(archivo));
    const pasos = [];
    const fallas = [];
    const paso = (nombre, ok, detalle = '') => {
      pasos.push(`${ok ? '✓' : '✗'} ${nombre}${detalle ? ` (${detalle})` : ''}`);
      if (!ok) fallas.push(`${nombre}${detalle ? `: ${detalle}` : ''}`);
    };
    const S = '#aventura-bento';
    const estado = (id) => page.$eval(`#${id}`, (n) => n.closest('[data-fc-campo]').getAttribute('data-fc-estado'));
    const error = (id) => page.$eval(`#${id}`, (n) => n.closest('[data-fc-campo]').querySelector('.fc-campo__error').textContent);

    await page.click(`${S} #aventura-bento-correo`);
    await page.keyboard.type('ana', { delay: 20 });
    paso('Sin error mientras escribe', (await estado('aventura-bento-correo')) === null);
    await page.keyboard.press('Tab');
    const e1 = await error('aventura-bento-correo');
    const inv = await page.$eval('#aventura-bento-correo', (n) => n.getAttribute('aria-invalid'));
    paso('Error al salir del campo editado', (await estado('aventura-bento-correo')) === 'error' && /correo completo/.test(e1) && inv === 'true', e1);
    await page.click(`${S} #aventura-bento-correo`);
    await page.keyboard.press('End');
    await page.keyboard.type('@dominio.com', { delay: 20 });
    paso('El error se va en vivo al corregir (sin salir)', (await estado('aventura-bento-correo')) === null && (await error('aventura-bento-correo')) === '');
    await page.click(`${S} #aventura-bento-nombre`);
    await page.keyboard.press('Tab');
    paso('Pasar por un obligatorio vacío no lo marca', (await estado('aventura-bento-nombre')) === null);

    await page.click(`${S} button[type="submit"]`);
    const tras = await page.evaluate((s) => ({
      envios: window.__fcEnvios,
      foco: document.activeElement?.id,
      resumen: document.querySelector(`${s} .fc-formulario__resumen`).textContent,
      marcados: [...document.querySelectorAll(`${s} [data-fc-estado="error"]`)].length,
      url: location.href,
    }), S);
    paso('Enviar con errores no envía', tras.envios === 0 && !tras.url.includes('?'), `envíos ${tras.envios}`);
    paso('El foco va al primer error', tras.foco === 'aventura-bento-nombre', tras.foco);
    paso('Línea de estado con cuántos y cuáles', /^Revisa 3 campos: Nombre, Actividades y Tu nivel\.$/.test(tras.resumen) && tras.marcados === 3, tras.resumen);

    await page.keyboard.type('Ana', { delay: 20 });
    paso('Corregir quita su aviso en vivo', (await estado('aventura-bento-nombre')) === null);
    await page.click(`${S} .fc-opcion:has(input[value="kayak"])`);
    const errGrupo = await page.$eval(`${S} #aventura-bento-actividades`, (n) => n.getAttribute('data-fc-estado'));
    paso('Elegir una píldora quita el error del grupo múltiple', errGrupo === null);
    // Teclado: Tab a la primera opción de "Tu nivel" y flecha a la derecha.
    await page.focus(`${S} input[name="nivel"][value="principiante"]`);
    await page.keyboard.press('ArrowRight');
    const nivel = await page.$eval(`${S} input[name="nivel"]:checked`, (n) => n.value).catch(() => null);
    paso('Flechas recorren las opciones únicas', nivel === 'intermedio', nivel);
    await page.focus(`${S} input[name="actividades"][value="rappel"]`);
    await page.keyboard.press('Space');
    const rappel = await page.$eval(`${S} input[name="actividades"][value="rappel"]`, (n) => n.checked);
    paso('Espacio marca una píldora múltiple', rappel);

    await page.click(`${S} button[type="submit"]`);
    const ok = await page.evaluate((s) => {
      const form = document.querySelector(`${s} form`);
      const fd = new FormData(form);
      return {
        envios: window.__fcEnvios,
        resumen: form.querySelector('.fc-formulario__resumen').textContent,
        datos: { nombre: fd.get('nombre'), correo: fd.get('correo'), actividades: fd.getAll('actividades'), nivel: fd.get('nivel'), personas: fd.get('personas'), fecha: fd.get('fecha') },
      };
    }, S);
    paso('Enviar válido envía una vez', ok.envios === 1 && /Todo correcto/.test(ok.resumen), `envíos ${ok.envios}`);
    const esperado = { nombre: 'Ana', correo: 'ana@dominio.com', actividades: ['kayak', 'rappel'], nivel: 'intermedio', personas: '2', fecha: '' };
    paso('FormData con los valores esperados', JSON.stringify(ok.datos) === JSON.stringify(esperado), JSON.stringify(ok.datos));

    // Interruptor: espacio lo enciende y viaja como "si".
    await page.focus('#fricode-nda');
    await page.keyboard.press('Space');
    const nda = await page.evaluate(() => new FormData(document.querySelector('#fricode form')).get('nda'));
    paso('Espacio enciende el interruptor (viaja "si")', nda === 'si', String(nda));

    // Reset: limpia avisos y estado.
    await page.click(`${S} button[type="submit"]`); // válido: sin avisos
    await page.$eval(`${S} #aventura-bento-correo`, (n) => (n.value = 'x'));
    await page.click(`${S} button[type="submit"]`);
    const antesReset = await page.$$eval(`${S} [data-fc-estado]`, (xs) => xs.length);
    await page.$eval(`${S} form`, (f) => f.reset());
    await page.waitForTimeout(50);
    const tras2 = await page.evaluate((s) => ({
      marcas: document.querySelectorAll(`${s} [data-fc-estado], ${s} [aria-invalid]`).length,
      resumen: document.querySelector(`${s} .fc-formulario__resumen`).textContent,
    }), S);
    paso('Reset limpia avisos y resumen', antesReset > 0 && tras2.marcas === 0 && tras2.resumen === '', `antes ${antesReset}, después ${tras2.marcas}`);
    if (errores.length) fallas.push(`consola: ${errores.join(' | ')}`);
    await ctx.close();
    resultados.push(r(`Flujo de validación (${nombreDemo})`, fallas.length ? 'falla' : 'ok', pasos.join(' · '), { pasos }));
  }

  // ── 5. Deshabilitado ───────────────────────────────────────────────────
  {
    const { ctx, page } = await abrir(revision, { ancho: 2400 });
    const sel = '[data-rev-estado="deshabilitado"]';
    const objetivos = await page.$$(`${sel} :is(.fc-campo__control, .fc-opcion__control, .fc-interruptor__control)`);
    let clics = 0;
    for (const o of objetivos) await o.click({ force: true }).then(() => clics++);
    const res = await page.evaluate((s) => {
      const ctrls = [...document.querySelectorAll(`${s} :is(.fc-campo__control, .fc-opcion__control, .fc-interruptor__control)`)];
      let conFoco = 0;
      for (const c of ctrls) {
        c.focus();
        if (document.activeElement === c) conFoco++;
      }
      const cambiados = ctrls.filter((c) => (c.type === 'checkbox' || c.type === 'radio' ? c.checked : c.value && c.tagName !== 'SELECT')).length;
      // FormData: un campo deshabilitado con valor no viaja.
      const f = document.createElement('form');
      f.innerHTML = '<fc-campo nombre="correo" etiqueta="Correo" valor="ana@estudio.mx" deshabilitado></fc-campo><fc-interruptor nombre="b" etiqueta="B" activo deshabilitado></fc-interruptor>';
      document.body.append(f);
      const viajan = [...new FormData(f).keys()];
      f.remove();
      return { n: ctrls.length, todos: ctrls.every((c) => c.matches(':disabled')), conFoco, cambiados, viajan };
    }, sel);
    await ctx.close();
    const ok = res.n > 0 && res.todos && res.conFoco === 0 && res.cambiados === 0 && res.viajan.length === 0;
    resultados.push(
      r(
        'Deshabilitado',
        ok ? 'ok' : 'falla',
        `${res.n} controles deshabilitados en los 5 estilos (${clics} clicados): ${res.conFoco} reciben foco, ${res.cambiados} cambiaron con el clic; un campo y un interruptor deshabilitados con valor envían ${res.viajan.length} datos en FormData. El hover sin respuesta se mide en «Estados de los campos».`,
      ),
    );
  }

  // ── 6. Objetivos táctiles de los controles ─────────────────────────────
  {
    const { ctx, page } = await abrir(url('demo.html'), { ancho: 390, alto: 844, tactil: true, escala: 3 });
    const res = await page.evaluate(() => {
      const chicos = [];
      const els = [...document.querySelectorAll('#demo :is(.fc-campo__control, .fc-opcion, .fc-interruptor)')];
      for (const el of els) {
        const b = el.getBoundingClientRect();
        if (b.width < 44 || b.height < 44) chicos.push(`${el.className} "${el.textContent.trim().slice(0, 20)}" ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
      }
      return { coarse: matchMedia('(pointer: coarse)').matches, n: els.length, chicos };
    });
    await ctx.close();
    resultados.push(
      !res.coarse
        ? r('Objetivos táctiles de los controles', 'no ejecutado', 'El contexto táctil emulado no activó (pointer: coarse)')
        : r(
            'Objetivos táctiles de los controles',
            res.chicos.length ? 'falla' : 'ok',
            res.chicos.length ? `Menores de 44 px: ${res.chicos.join('; ')}` : `390 px, pointer: coarse: ${res.n} objetivos (cajas, listas, píldoras y filas de interruptor), todos ≥ 44 × 44 px`,
          ),
    );
  }

  // ── 7. Movimiento reducido ─────────────────────────────────────────────
  {
    const medir = async (movimiento) => {
      const { ctx, page } = await abrir(url('demo.html'), { movimiento });
      const v = await page.evaluate(() => {
        const cs = [...document.querySelectorAll('.fc-campo')].map((c) => getComputedStyle(c));
        const seg = (x) => (x.endsWith('ms') ? parseFloat(x) / 1000 : parseFloat(x));
        return { m: Math.max(...cs.map((c) => seg(c.getPropertyValue('--fc-campo-m').trim()))), t: Math.max(...cs.map((c) => seg(c.getPropertyValue('--fc-campo-t').trim()))) };
      });
      // Foco en un campo flotante: ¿la etiqueta tiene transición de movimiento?
      await page.focus('#aventura-bento-nombre');
      const etiqueta = await page.$eval('#aventura-bento-nombre', (n) => {
        const cs = getComputedStyle(n.closest('.fc-campo').querySelector('.fc-campo__etiqueta'));
        const props = cs.transitionProperty.split(',').map((x) => x.trim());
        const durs = cs.transitionDuration.split(',').map((x) => parseFloat(x));
        return props.map((p, i) => [p, durs[i % durs.length]]).filter(([p]) => p === 'translate' || p === 'scale');
      });
      await ctx.close();
      return { ...v, etiqueta };
    };
    const normal = await medir('no-preference');
    const reducido = await medir('reduce');
    // En modo normal las variables guardan min(var(--fc-dur), …) sin resolver: se mide la transición real de la etiqueta.
    const ok = reducido.m === 0 && reducido.t <= 0.2 && reducido.etiqueta.every(([, d]) => d === 0) && normal.etiqueta.length === 2 && normal.etiqueta.every(([, d]) => d > 0);
    resultados.push(
      r(
        'Movimiento reducido (campos)',
        ok ? 'ok' : 'falla',
        `Normal: etiqueta flotante al enfocar ${normal.etiqueta.map(([p, d]) => `${p} ${d}s`).join(', ')}. Reducido: movimiento ${reducido.m}s (subrayado, etiqueta flotante, interruptor y aviso cambian sin desplazarse), color ${reducido.t}s; etiqueta flotante al enfocar: ${reducido.etiqueta.map(([p, d]) => `${p} ${d}s`).join(', ')}`,
      ),
    );
  }

  // ── 8. Expansión del adaptador HTML ────────────────────────────────────
  {
    const { ctx, page } = await abrir(url('demo.html'));
    const res = await page.evaluate(() => {
      const restantes = document.querySelectorAll('fc-formulario, fc-campo, fc-opciones, fc-interruptor').length;
      const forms = document.querySelectorAll('#demo form.fc-formulario[novalidate]').length;
      const form = document.querySelector('#demo form');
      const host = document.createElement('fc-campo');
      host.setAttribute('nombre', 'extra');
      host.setAttribute('etiqueta', 'Extra');
      host.setAttribute('tipo', 'lista');
      host.innerHTML = '<option value="a">A</option><option value="b" selected>B</option>';
      form.querySelector('.fc-formulario__campos').append(host);
      const nuevo = form.querySelector('#fc-extra');
      const ok = !!nuevo && nuevo.tagName === 'SELECT' && nuevo.options.length === 3 && nuevo.value === 'b' && !document.querySelector('fc-campo');
      nuevo?.closest('.fc-campo').remove();
      return { restantes, forms, ok };
    });
    await ctx.close();
    resultados.push(
      r(
        'Expansión del adaptador HTML',
        res.restantes === 0 && res.forms === 5 && res.ok ? 'ok' : 'falla',
        `Elementos <fc-…> que quedan tras cargar: ${res.restantes}; ${res.forms} formularios nativos con novalidate. Un <fc-campo tipo="lista"> añadido después ${res.ok ? 'se expande a <select> con sus opciones (+ la vacía) y respeta selected' : 'NO se expandió correctamente'}.`,
      ),
    );
  }

  return resultados;
}
