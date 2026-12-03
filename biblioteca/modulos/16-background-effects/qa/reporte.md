# Reporte de QA · 16 Background Effects v0.1.0

- **Fecha:** 2026-12-03T00:55:30.024Z
- **Entorno:** Playwright 1.63.0, Chromium 158.0.8127.36, Node v22.23.5
- **Estado declarado:** En revisión visual · **máximo respaldado por la evidencia:** En revisión visual
- **Resumen:** 17 ok · 0 falla · 1 pendiente · 1 no ejecutado · 3 no aplica (con razón declarada)
- **Resultado:** NO APROBADO todavía: hay pruebas en falla, pendiente o no ejecutado

| Prueba | Estado | Detalle |
|---|---|---|
| Consola limpia | ok | html: 0 errores, 0 warnings, 0 peticiones fallidas · react: 0 errores, 0 warnings, 0 peticiones fallidas · revision: 0 errores, 0 warnings, 0 peticiones fallidas |
| Registro de errores | ok | Error provocado: registrado · promesa rechazada: registrada · panel de alerta: visible |
| Visual (4 anchos) | ok | Coincide con la referencia de regresión: 390px 0.000 %, 768px 0.000 %, 1280px 0.000 %, 1920px 0.000 % |
| Sin scroll horizontal | ok | html y react: sin desbordamiento en 390, 768, 1280, 1920 px |
| Accesibilidad (axe) | ok | WCAG 2.2 A/AA + buenas prácticas. html: 0 violaciones · react: 0 violaciones |
| Teclado y foco visible | ok | 1/1 elementos alcanzables con Tab, todos con foco visible; los deshabilitados no reciben foco |
| Clic en deshabilitado | no aplica | El fondo es decorativo (aria-hidden, pointer-events: none): no tiene controles ni estado deshabilitado. |
| Objetivos táctiles | no aplica | El fondo no recibe toques: pointer-events: none. No hay objetivos que medir. |
| Estados interactivos | no aplica | El fondo no tiene hover, foco ni presión. Lo sustituyen las pruebas propias del módulo: contraste del texto sobre cada cuadro de la animación y pausa fuera de pantalla. |
| Contraste del texto sobre el fondo | ok | 40 casos (5 estilos × 6 capas, firma y firma alta) en 4 cuadros de la animación + movimiento reducido: ink y muted mantienen AA (4.5:1) en la zona de texto, o no empeoran más de un 5 % donde el estilo ya fallaba sin fondo. En intensidad alta solo se exige ink. |
| Pausa fuera de pantalla | ok | Al cargar: 2 fondo(s) animando y 3 pausado(s) fuera de la vista (12 animaciones detenidas). Al bajar, el primero se pausa (0 de 3 corriendo) y el último arranca (6). |
| Solo compositor | ok | Las animaciones solo tocan: transform, opacity (compositor, sin layout ni repintado por cuadro) |
| Hojas de revisión | ok | Generadas: revision/corporativo-azul.png, revision/lujo-editorial.png, revision/aventura-bento.png, revision/cinematico-surreal.png, revision/fricode.png |
| Movimiento reducido | ok | 5 elementos: 0 se desplazaron con el puntero; duración máxima de transición/animación 0.00 ms (límite 200 ms) |
| Rendimiento | ok | Interacción de 3 s. CPU 1×: 60.0 fps / p95 16.7 ms / 0 long tasks. CPU 4× (gama baja simulada), 3 corridas: 60.0 fps / p95 16.7 ms / 0 long tasks · 59.1 fps / p95 16.8 ms / 0 long tasks · 59.4 fps / p95 16.7 ms / 0 long tasks. Criterio: mediana ≥55 fps y long tasks en ≤1 de 3 corridas. |
| Paridad HTML / React | ok | 5 elementos: 0 con marcado distinto; diferencia de píxeles a 1280 px por intento: 0.000 % |
| Peso | ok | JS por entrada (incluye el núcleo que importa): core 1.67 KB · html 1.95 KB · react 2.21 KB — máx. 2.21 / 3 KB · CSS 1.44 / 2 KB (gzip; React no incluido, es dependencia externa) |
| Archivo único (artefacto) | ok | 19.0 KB, sin archivos locales; 5 elementos renderizados; consola limpia y estilos aplicados |
| Contrato público | ok | api.json coincide con el paquete construido (v0.1.0); CHANGELOG con entrada para 0.1.0 |
| Navegadores | no ejecutado | Chromium: ejecutado (todas las pruebas anteriores) · Firefox: no ejecutado (navegador no instalado en este entorno) · WebKit: no ejecutado (navegador no instalado en este entorno) |
| Evaluación visual | pendiente | Director: media 4.00/5 (Fidelidad visual 4, Iluminación 4, Profundidad 4, Suavidad de animaciones 4, Consistencia tipográfica 4, Composición 4, Responsive 4, UX 4). Falta la aprobación visual del usuario. |
| Estado declarado | ok | "En revisión visual" respaldado por la evidencia (máximo alcanzable hoy: "En revisión visual") |

Capturas a 4 anchos en `capturas/`; referencia de regresión en `referencia/`; hojas de revisión visual en `revision/`; historial en `historial.jsonl`.
