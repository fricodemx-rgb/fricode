# Reporte de QA · 14 Premium Buttons v0.1.0

- **Fecha:** 2026-12-02T23:15:58.035Z
- **Entorno:** Playwright 1.63.0, Chromium 158.0.8127.36, Node v22.23.5
- **Estado declarado:** En revisión visual · **máximo respaldado por la evidencia:** En revisión visual
- **Resumen:** 16 ok · 0 falla · 1 pendiente · 1 no ejecutado
- **Resultado:** NO APROBADO todavía: hay pruebas en falla, pendiente o no ejecutado

| Prueba | Estado | Detalle |
|---|---|---|
| Consola limpia | ok | html: 0 errores, 0 warnings, 0 peticiones fallidas · react: 0 errores, 0 warnings, 0 peticiones fallidas · revision: 0 errores, 0 warnings, 0 peticiones fallidas |
| Registro de errores | ok | Error provocado: registrado · promesa rechazada: registrada · panel de alerta: visible |
| Visual (4 anchos) | ok | Coincide con la referencia de regresión: 390px 0.000 %, 768px 0.000 %, 1280px 0.000 %, 1920px 0.000 % |
| Sin scroll horizontal | ok | html y react: sin desbordamiento en 390, 768, 1280, 1920 px |
| Accesibilidad (axe) | ok | WCAG 2.2 A/AA + buenas prácticas. html: 0 violaciones · react: 0 violaciones |
| Teclado y foco visible | ok | 18/18 elementos alcanzables con Tab, todos con foco visible; los deshabilitados no reciben foco |
| Clic en deshabilitado | ok | html: 8 deshabilitados clicados, 0 clics llegaron a la página · react: 8 deshabilitados clicados, 0 clics llegaron a la página |
| Objetivos táctiles | ok | Emulación móvil táctil 390 px (pointer: coarse): 16 botones habilitados, todos ≥ 44×44 px |
| Estados interactivos | ok | 16 combinaciones estilo × variante: hover, foco y deshabilitado perceptibles (cambio ≥ 2 % del área del botón), la presión cambia la imagen y el deshabilitado no responde al hover (0 píxeles). Hojas: revision/corporativo-azul.png, revision/lujo-editorial.png, revision/aventura-bento.png, revision/cinematico-surreal.png |
| Movimiento reducido | ok | 24 elementos: 0 se desplazaron con el puntero; duración máxima de transición/animación 0.01 ms (límite 200 ms) |
| Rendimiento | ok | Interacción de 3 s. CPU 1×: 59.7 fps / p95 16.8 ms / 0 long tasks. CPU 4× (gama baja simulada), 3 corridas: 59.7 fps / p95 16.7 ms / 0 long tasks · 58.5 fps / p95 16.7 ms / 0 long tasks · 59.1 fps / p95 16.8 ms / 0 long tasks. Criterio: mediana ≥55 fps y long tasks en ≤1 de 3 corridas. |
| Paridad HTML / React | ok | 24 botones: 0 con marcado distinto; diferencia de píxeles a 1280 px por intento: 0.000 % |
| Peso | ok | JS por entrada (incluye el núcleo que importa): core 2.99 KB · html 3.42 KB · react 3.62 KB — máx. 3.62 / 4 KB · CSS 1.29 / 2 KB (gzip; React no incluido, es dependencia externa) |
| Archivo único (artefacto) | ok | 21.4 KB, sin archivos locales; 24 botones renderizados; consola limpia y estilos aplicados |
| Contrato público | ok | api.json coincide con el paquete construido (v0.1.0); CHANGELOG con entrada para 0.1.0 |
| Navegadores | no ejecutado | Chromium: ejecutado (todas las pruebas anteriores) · Firefox: no ejecutado (navegador no instalado en este entorno) · WebKit: no ejecutado (navegador no instalado en este entorno) |
| Evaluación visual | pendiente | Director: media 3.88/5 (Fidelidad visual 4, Iluminación 4, Profundidad 3, Suavidad de animaciones 4, Consistencia tipográfica 4, Composición 4, Responsive 4, UX 4). Falta la aprobación visual del usuario. |
| Estado declarado | ok | "En revisión visual" respaldado por la evidencia (máximo alcanzable hoy: "En revisión visual") |

Capturas a 4 anchos en `capturas/`; referencia de regresión en `referencia/`; hojas de revisión visual en `revision/`; historial en `historial.jsonl`.
