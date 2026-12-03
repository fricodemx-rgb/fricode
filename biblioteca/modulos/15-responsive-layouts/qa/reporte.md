# Reporte de QA · 15 Responsive Layouts v0.1.0

- **Fecha:** 2026-12-03T03:15:00.108Z
- **Entorno:** Playwright 1.63.0, Chromium 158.0.8127.36, Node v22.23.5
- **Estado declarado:** En revisión visual · **máximo respaldado por la evidencia:** En revisión visual
- **Resumen:** 19 ok · 0 falla · 1 pendiente · 1 no ejecutado · 3 no aplica (con razón declarada)
- **Resultado:** NO APROBADO todavía: hay pruebas en falla, pendiente o no ejecutado

| Prueba | Estado | Detalle |
|---|---|---|
| Consola limpia | ok | html: 0 errores, 0 warnings, 0 peticiones fallidas · react: 0 errores, 0 warnings, 0 peticiones fallidas · revision: 0 errores, 0 warnings, 0 peticiones fallidas |
| Registro de errores | ok | Error provocado: registrado · promesa rechazada: registrada · panel de alerta: visible |
| Visual (4 anchos) | ok | Coincide con la referencia de regresión: 390px 0.000 %, 768px 0.000 %, 1280px 0.000 %, 1920px 0.000 % |
| Sin scroll horizontal | ok | html y react: sin desbordamiento en 390, 768, 1280, 1920 px |
| Accesibilidad (axe) | ok | WCAG 2.2 A/AA + buenas prácticas. html: 0 violaciones · react: 0 violaciones |
| Teclado y foco visible | ok | 1/1 elementos alcanzables con Tab, todos con foco visible; los deshabilitados no reciben foco |
| Clic en deshabilitado | no aplica | Los layouts son estructura: no tienen controles ni estado deshabilitado. |
| Objetivos táctiles | no aplica | Los layouts no son interactivos; los objetivos táctiles son del contenido que llevan dentro. |
| Estados interactivos | no aplica | Los layouts no tienen hover, foco ni presión. Los sustituyen las pruebas propias: columnas por ancho de contenedor, orden de lectura del dividido invertido, ritmo de sección y sangrado. |
| Columnas por contenedor | ok | 75 mediciones (5 estilos × 5 casos × marcos de 360, 640 y 1040 px) con las columnas esperadas: rejilla 1/2/3, rejilla con separadores 1/2/4, bento 1/2/4, dividido apilado/apilado/2. La pantalla mide 2400 px en todas: solo cambia el contenedor. |
| Orden de lectura del dividido | ok | 30 casos: A es siempre el primer hijo del DOM (orden de lectura y de foco). Apilado (360 y 640 px), A va arriba; en ancho (1040 px), A va a la izquierda y, invertido, a la derecha. |
| Sección: ancho y sangrado | ok | 15 casos: el contenido mide min(ancho − 2 × margen, --fc-ancho) y deja al menos --fc-margen a cada lado; el hijo con data-fc-sangre mide todo el ancho de la sección. |
| Ritmo de sección (datos de Fricode) | ok | Coincide con el CSS del sitio (±1.5 px): 390px → 100.3px (dato 100), margen 16.0px, contenido 358px · 700px → 120.5px (dato 120), margen 23.5px, contenido 653px · 1280px → 150.0px (dato 150), margen 30.0px, contenido 1220px. El 52px de tableta del sitio se ignora a propósito (ver tokens/semantica.json → _ritmo). |
| Expansión del adaptador HTML | ok | Elementos <fc-…> que quedan tras cargar: 0 (15 secciones generadas). Un <fc-rejilla> añadido después también se expande a div.fc-rejilla con sus 2 hijos. |
| Hojas de revisión | ok | Generadas: revision/corporativo-azul.png, revision/lujo-editorial.png, revision/aventura-bento.png, revision/cinematico-surreal.png, revision/fricode.png |
| Movimiento reducido | ok | 15 elementos: 0 se desplazaron con el puntero; duración máxima de transición/animación 0.00 ms (límite 200 ms) |
| Rendimiento | ok | Interacción de 3 s. CPU 1×: 60.0 fps / p95 16.7 ms / 0 long tasks. CPU 4× (gama baja simulada), 3 corridas: 60.0 fps / p95 16.7 ms / 0 long tasks · 59.7 fps / p95 16.8 ms / 0 long tasks · 60.0 fps / p95 16.8 ms / 0 long tasks. Criterio: mediana ≥55 fps y long tasks en ≤1 de 3 corridas. |
| Paridad HTML / React | ok | 15 elementos: 0 con marcado distinto; diferencia de píxeles a 1280 px por intento: 0.000 % |
| Peso | ok | JS por entrada (incluye el núcleo que importa): core 2.42 KB · html 2.71 KB · react 2.92 KB — máx. 2.92 / 3 KB · CSS 0.96 / 2 KB (gzip; React no incluido, es dependencia externa) |
| Archivo único (artefacto) | ok | 26.8 KB, sin archivos locales; 15 elementos renderizados; consola limpia y estilos aplicados |
| Contrato público | ok | api.json coincide con el paquete construido (v0.1.0); CHANGELOG con entrada para 0.1.0 |
| Navegadores | no ejecutado | Chromium: ejecutado (todas las pruebas anteriores) · Firefox: no ejecutado (navegador no instalado en este entorno) · WebKit: no ejecutado (navegador no instalado en este entorno) |
| Evaluación visual | pendiente | Director: media 4.00/5 (Fidelidad visual 4, Profundidad 4, Suavidad de animaciones 4, Consistencia tipográfica 4, Composición 4, Responsive 4, UX 4). Falta la aprobación visual del usuario. |
| Estado declarado | ok | "En revisión visual" respaldado por la evidencia (máximo alcanzable hoy: "En revisión visual") |

Capturas a 4 anchos en `capturas/`; referencia de regresión en `referencia/`; hojas de revisión visual en `revision/`; historial en `historial.jsonl`.
