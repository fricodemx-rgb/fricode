/**
 * Registro de errores en tiempo de ejecución.
 *
 * Captura `error` y `unhandledrejection`, los guarda en `window.__fcErrores`
 * (que el pipeline de QA también lee) y, en el Lab y las demos, los muestra en un
 * panel discreto para que ningún error pase desapercibido durante la revisión.
 */

export interface ErrorRegistrado {
  tipo: 'error' | 'promesa';
  mensaje: string;
  origen?: string;
  fecha: string;
}

declare global {
  interface Window {
    __fcErrores?: ErrorRegistrado[];
  }
}

export function iniciarRegistro({ panel = true }: { panel?: boolean } = {}): () => void {
  const errores: ErrorRegistrado[] = (window.__fcErrores ??= []);
  let caja: HTMLElement | null = null;

  const mostrar = () => {
    if (!panel) return;
    if (!caja) {
      caja = document.createElement('aside');
      caja.setAttribute('role', 'alert');
      caja.style.cssText =
        'position:fixed;left:12px;bottom:12px;z-index:2147483647;max-width:min(92vw,520px);max-height:40vh;overflow:auto;' +
        'padding:12px 14px;border-radius:8px;background:#2B0B0B;color:#FFE4E1;font:12px/1.5 ui-monospace,monospace;';
      document.body.appendChild(caja);
    }
    caja.textContent = `${errores.length} error(es) en tiempo de ejecución:\n` + errores.map((e) => `• ${e.mensaje}${e.origen ? ` (${e.origen})` : ''}`).join('\n');
    caja.style.whiteSpace = 'pre-wrap';
  };

  const alError = (ev: ErrorEvent) => {
    errores.push({ tipo: 'error', mensaje: ev.message, origen: ev.filename ? `${ev.filename}:${ev.lineno}` : undefined, fecha: new Date().toISOString() });
    mostrar();
  };
  const alRechazo = (ev: PromiseRejectionEvent) => {
    errores.push({ tipo: 'promesa', mensaje: String(ev.reason?.message ?? ev.reason), fecha: new Date().toISOString() });
    mostrar();
  };

  window.addEventListener('error', alError);
  window.addEventListener('unhandledrejection', alRechazo);
  return () => {
    window.removeEventListener('error', alError);
    window.removeEventListener('unhandledrejection', alRechazo);
    caja?.remove();
  };
}
