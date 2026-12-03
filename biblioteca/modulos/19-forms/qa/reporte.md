# Reporte de QA · 19 Forms v0.1.0

- **Fecha:** 2026-12-03T04:38:30.641Z
- **Entorno:** Playwright 1.63.0, Chromium 158.0.8127.36, Node v22.23.5
- **Estado declarado:** En revisión visual · **máximo respaldado por la evidencia:** En revisión visual
- **Resumen:** 22 ok · 0 falla · 1 pendiente · 1 no ejecutado · 3 no aplica (con razón declarada)
- **Resultado:** NO APROBADO todavía: hay pruebas en falla, pendiente o no ejecutado

| Prueba | Estado | Detalle |
|---|---|---|
| Consola limpia | ok | html: 0 errores, 0 warnings, 0 peticiones fallidas · react: 0 errores, 0 warnings, 0 peticiones fallidas · revision: 0 errores, 0 warnings, 0 peticiones fallidas |
| Registro de errores | ok | Error provocado: registrado · promesa rechazada: registrada · panel de alerta: visible |
| Visual (4 anchos) | ok | Coincide con la referencia de regresión: 390px 0.000 %, 768px 0.000 %, 1280px 0.000 %, 1920px 0.000 % |
| Sin scroll horizontal | ok | html y react: sin desbordamiento en 390, 768, 1280, 1920 px |
| Accesibilidad (axe) | ok | WCAG 2.2 A/AA + buenas prácticas. html: 0 violaciones · react: 0 violaciones |
| Teclado y foco visible | ok | 39/39 elementos alcanzables con Tab, todos con foco visible; los deshabilitados no reciben foco |
| Clic en deshabilitado | no aplica | La prueba general busca botones .fc-boton deshabilitados. La sustituye la prueba propia «Deshabilitado»: los controles deshabilitados no reciben foco, no cambian con clic ni teclado, no responden al hover y no viajan en FormData. |
| Objetivos táctiles | no aplica | La prueba general mide el elemento del selector (.fc-campo, que incluye etiqueta y ayuda). La sustituye la prueba propia «Objetivos táctiles de los controles»: cajas, listas, píldoras e interruptores a 390 px con pointer: coarse. |
| Estados interactivos | no aplica | La prueba general está hecha para botones. La sustituye la prueba propia «Estados de los campos»: hover, foco, lleno, error y deshabilitado de cada pieza en los 5 estilos, con medición de píxeles y hojas de revisión. |
| Estados de los campos | ok | 35 combinaciones estilo × pieza (contorno, subrayado, flotante, lista, area, pildoras, interruptor): hover y foco con teclado cambian ≥ 2 % del área de su objetivo, el foco activa :focus-visible, lleno y error se ven distintos del reposo y el deshabilitado no responde al hover (0 píxeles). Hojas: revision/corporativo-azul.png, revision/lujo-editorial.png, revision/aventura-bento.png, revision/cinematico-surreal.png, revision/fricode.png |
| Hojas de revisión | ok | Generadas: revision/corporativo-azul.png, revision/lujo-editorial.png, revision/aventura-bento.png, revision/cinematico-surreal.png, revision/fricode.png |
| Contraste de error y foco | ok | corporativo-azul: error 5.84 / 6.57 · foco 4.77 / 5.37 · lujo-editorial: error 6.02 / 6.95 · foco 5.08 / 5.86 · aventura-bento: error 5.94 / 5.35 · foco 5.17 / 4.66 · cinematico-surreal: error 7.89 / 5.57 · foco 9.09 / 6.42 · fricode: error 9.09 / 7.78 · foco 4.79 / 4.1 (contra ground / surface; mínimos 4.5 y 3) |
| Flujo de validación (HTML) | ok | ✓ Sin error mientras escribe · ✓ Error al salir del campo editado (Escribe un correo completo, como nombre@dominio.com.) · ✓ El error se va en vivo al corregir (sin salir) · ✓ Pasar por un obligatorio vacío no lo marca · ✓ Enviar con errores no envía (envíos 0) · ✓ El foco va al primer error (aventura-bento-nombre) · ✓ Línea de estado con cuántos y cuáles (Revisa 3 campos: Nombre, Actividades y Tu nivel.) · ✓ Corregir quita su aviso en vivo · ✓ Elegir una píldora quita el error del grupo múltiple · ✓ Flechas recorren las opciones únicas (intermedio) · ✓ Espacio marca una píldora múltiple · ✓ Enviar válido envía una vez (envíos 1) · ✓ FormData con los valores esperados ({"nombre":"Ana","correo":"ana@dominio.com","actividades":["kayak","rappel"],"nivel":"intermedio","personas":"2","fecha":""}) · ✓ Espacio enciende el interruptor (viaja "si") (si) · ✓ Reset limpia avisos y resumen (antes 1, después 0) |
| Flujo de validación (React) | ok | ✓ Sin error mientras escribe · ✓ Error al salir del campo editado (Escribe un correo completo, como nombre@dominio.com.) · ✓ El error se va en vivo al corregir (sin salir) · ✓ Pasar por un obligatorio vacío no lo marca · ✓ Enviar con errores no envía (envíos 0) · ✓ El foco va al primer error (aventura-bento-nombre) · ✓ Línea de estado con cuántos y cuáles (Revisa 3 campos: Nombre, Actividades y Tu nivel.) · ✓ Corregir quita su aviso en vivo · ✓ Elegir una píldora quita el error del grupo múltiple · ✓ Flechas recorren las opciones únicas (intermedio) · ✓ Espacio marca una píldora múltiple · ✓ Enviar válido envía una vez (envíos 1) · ✓ FormData con los valores esperados ({"nombre":"Ana","correo":"ana@dominio.com","actividades":["kayak","rappel"],"nivel":"intermedio","personas":"2","fecha":""}) · ✓ Espacio enciende el interruptor (viaja "si") (si) · ✓ Reset limpia avisos y resumen (antes 1, después 0) |
| Deshabilitado | ok | 45 controles deshabilitados en los 5 estilos (45 clicados): 0 reciben foco, 0 cambiaron con el clic; un campo y un interruptor deshabilitados con valor envían 0 datos en FormData. El hover sin respuesta se mide en «Estados de los campos». |
| Objetivos táctiles de los controles | ok | 390 px, pointer: coarse: 41 objetivos (cajas, listas, píldoras y filas de interruptor), todos ≥ 44 × 44 px |
| Movimiento reducido (campos) | ok | Normal: etiqueta flotante al enfocar translate 0.32s, scale 0.32s. Reducido: movimiento 0s (subrayado, etiqueta flotante, interruptor y aviso cambian sin desplazarse), color 0.12s; etiqueta flotante al enfocar: translate 0s, scale 0s |
| Expansión del adaptador HTML | ok | Elementos <fc-…> que quedan tras cargar: 0; 5 formularios nativos con novalidate. Un <fc-campo tipo="lista"> añadido después se expande a <select> con sus opciones (+ la vacía) y respeta selected. |
| Movimiento reducido | ok | 30 elementos: 0 se desplazaron con el puntero; duración máxima de transición/animación 120.00 ms (límite 200 ms) |
| Rendimiento | ok | Interacción de 3 s. CPU 1×: 60.0 fps / p95 16.7 ms / 0 long tasks. CPU 4× (gama baja simulada), 3 corridas: 60.0 fps / p95 16.7 ms / 0 long tasks · 59.4 fps / p95 16.8 ms / 0 long tasks · 60.0 fps / p95 16.7 ms / 0 long tasks. Criterio: mediana ≥55 fps y long tasks en ≤1 de 3 corridas. |
| Paridad HTML / React | ok | 30 elementos: 0 con marcado distinto; diferencia de píxeles a 1280 px por intento: 0.000 % |
| Peso | ok | JS por entrada (incluye el núcleo que importa): core 5.17 KB · html 5.57 KB · react 6.14 KB — máx. 6.14 / 6.5 KB · CSS 2.25 / 3 KB (gzip; React no incluido, es dependencia externa) |
| Archivo único (artefacto) | ok | 51.4 KB, sin archivos locales; 30 elementos renderizados; consola limpia y estilos aplicados |
| Contrato público | ok | api.json coincide con el paquete construido (v0.1.0); CHANGELOG con entrada para 0.1.0 |
| Navegadores | no ejecutado | Chromium: ejecutado (todas las pruebas anteriores) · Firefox: no ejecutado (navegador no instalado en este entorno) · WebKit: no ejecutado (navegador no instalado en este entorno) |
| Evaluación visual | pendiente | Director: media 4.00/5 (Fidelidad visual 4, Profundidad 4, Suavidad de animaciones 4, Consistencia tipográfica 4, Composición 4, Responsive 4, UX 4). Falta la aprobación visual del usuario. |
| Estado declarado | ok | "En revisión visual" respaldado por la evidencia (máximo alcanzable hoy: "En revisión visual") |

Capturas a 4 anchos en `capturas/`; referencia de regresión en `referencia/`; hojas de revisión visual en `revision/`; historial en `historial.jsonl`.
