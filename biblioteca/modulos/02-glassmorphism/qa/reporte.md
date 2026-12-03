# Reporte de QA · 02 Glassmorphism v0.1.1

- **Fecha:** 2026-12-03T05:22:30.532Z
- **Entorno:** Playwright 1.63.0, Chromium 158.0.8127.36, Node v22.23.5
- **Estado declarado:** Borrador · **máximo respaldado por la evidencia:** Borrador
- **Resumen:** 20 ok · 0 falla · 2 pendiente · 1 no ejecutado · 3 no aplica (con razón declarada)
- **Resultado:** NO APROBADO todavía: hay pruebas en falla, pendiente o no ejecutado

| Prueba | Estado | Detalle |
|---|---|---|
| Consola limpia | ok | html: 0 errores, 0 warnings, 0 peticiones fallidas · react: 0 errores, 0 warnings, 0 peticiones fallidas · revision: 0 errores, 0 warnings, 0 peticiones fallidas |
| Registro de errores | ok | Error provocado: registrado · promesa rechazada: registrada · panel de alerta: visible |
| Visual (4 anchos) | ok | Coincide con la referencia de regresión: 390px 0.000 %, 768px 0.000 %, 1280px 0.000 %, 1920px 0.000 % |
| Sin scroll horizontal | ok | html y react: sin desbordamiento en 390, 768, 1280, 1920 px |
| Accesibilidad (axe) | ok | WCAG 2.2 A/AA + buenas prácticas. html: 0 violaciones · react: 0 violaciones |
| Teclado y foco visible | ok | 35/35 elementos alcanzables con Tab, todos con foco visible; los deshabilitados no reciben foco |
| Clic en deshabilitado | no aplica | El vidrio es un contenedor: no tiene estado deshabilitado. Los botones y campos que lleva dentro tienen su propia QA (módulos 14 y 19). |
| Objetivos táctiles | no aplica | El vidrio no es interactivo; los objetivos táctiles son del contenido (botones, enlaces y campos), medidos en sus módulos. La prueba propia «Objetivos táctiles del contenido» mide los de la demo dentro del vidrio. |
| Estados interactivos | no aplica | El vidrio no tiene hover, foco ni presión. Lo sustituyen las pruebas propias: contraste medido con píxeles sobre fondos difíciles, tokens redefinidos dentro del vidrio y respaldos de accesibilidad. |
| Contraste medido sobre fondos difíciles | ok | 160 textos (5 estilos × 4 variantes × fondos [blanco, negro, rayas, cuadros] × principal y secundario), peor píxel detrás de cada línea compuesto con el color real del texto. Peor principal / secundario (fondo del peor secundario): corporativo-azul · claro: 7.57 / 4.90 (negro) · corporativo-azul · claro + grano: 7.48 / 4.87 (negro) · corporativo-azul · oscuro: 7.02 / 5.20 (blanco) · corporativo-azul · oscuro + grano: 6.30 / 4.74 (blanco) · lujo-editorial · claro: 8.48 / 5.45 (negro) · lujo-editorial · claro + grano: 8.39 / 5.41 (negro) · lujo-editorial · oscuro: 6.75 / 5.01 (blanco) · lujo-editorial · oscuro + grano: 5.96 / 4.55 (blanco) · aventura-bento · claro: 9.65 / 6.58 (negro) · aventura-bento · claro + grano: 9.65 / 6.58 (negro) · aventura-bento · oscuro: 7.19 / 5.31 (blanco) · aventura-bento · oscuro + grano: 6.44 / 4.84 (blanco) · cinematico-surreal · claro: 7.71 / 5.00 (negro) · cinematico-surreal · claro + grano: 7.71 / 5.00 (negro) · cinematico-surreal · oscuro: 6.74 / 5.01 (blanco) · cinematico-surreal · oscuro + grano: 6.05 / 4.56 (blanco) · fricode · claro: 11.04 / 7.91 (negro) · fricode · claro + grano: 10.93 / 7.85 (negro) · fricode · oscuro: 8.45 / 6.13 (blanco) · fricode · oscuro + grano: 7.46 / 5.49 (blanco) |
| Contraste en las secciones de la demo | ok | 91 textos sobre vidrio (titular, texto, antetítulo, marca, enlaces, etiquetas y rótulos de campos) a 1280 y 390 px, peor píxel de su fondo real (la imagen del usuario donde ya existe; si no, el fondo liso del estilo). Peor por estilo: 1280px → corporativo-azul 7.37 («Arcos & Vega»), lujo-editorial 7.15 («Terraza privada»), aventura-bento 5.31 («Aventura Bento · Expedicione»), cinematico-surreal 8.26 («Proyecto arquitectónico, int»), fricode 11.04 («Web») · 390px → corporativo-azul 7.37 («Arcos & Vega»), lujo-editorial 7.15 («Terraza privada»), aventura-bento 5.31 («Aventura Bento · Expedicione»), cinematico-surreal 8.26 («Proyecto arquitectónico, int»), fricode 11.04 («Web») |
| Tokens redefinidos dentro del vidrio | ok | 26 vidrios de la demo: --fc-ink, --fc-strong, --fc-accent y --fc-foco valen la tinta del vidrio y --fc-muted es la tinta al 80 %. 11 botones sólidos de la biblioteca dentro del vidrio dan ≥ 4.5:1 entre su texto y su relleno (sin tocar el módulo 14). |
| Respaldos de accesibilidad | ok | transparencia reducida: 80 vidrios opacos, sin desenfoque y sin grano · contraste alto: 80 vidrios opacos, sin desenfoque y sin grano · colores forzados: 80 vidrios con borde sólido en CanvasText · Sin soporte de backdrop-filter (@supports): no se puede emular en Chromium; no probado aquí |
| Objetivos táctiles del contenido | ok | 19 objetivos dentro del vidrio a 390 px táctil, todos ≥ 44 × 44 px (los enlaces de la navegación se ocultan en móvil). |
| Expansión del adaptador HTML | ok | Elementos <fc-vidrio> que quedan tras cargar: 0 (26 vidrios generados). Uno añadido después también se expande a aside.fc-vidrio con sus 2 hijos. |
| Imágenes del usuario | pendiente | 0 de 5 secciones con su imagen. Faltan: imagenes/despacho-fiscal/hero.jpg, imagenes/hotel-boutique/hero.jpg, imagenes/tours-aventura/hero.jpg, imagenes/arquitectura/hero.jpg, imagenes/software/hero.jpg. Nada se genera: el hueco se ve vacío y marcado. |
| Hojas de revisión | ok | Generadas: revision/corporativo-azul.png, revision/lujo-editorial.png, revision/aventura-bento.png, revision/cinematico-surreal.png, revision/fricode.png |
| Movimiento reducido | ok | 26 elementos: 0 se desplazaron con el puntero; duración máxima de transición/animación 120.00 ms (límite 200 ms) |
| Rendimiento | ok | Interacción de 3 s. CPU 1×: 60.0 fps / p95 16.7 ms / 0 long tasks. CPU 4× (gama baja simulada), 3 corridas: 59.4 fps / p95 16.8 ms / 0 long tasks · 60.0 fps / p95 16.7 ms / 0 long tasks · 60.0 fps / p95 16.8 ms / 0 long tasks. Criterio: mediana ≥55 fps y long tasks en ≤1 de 3 corridas. |
| Paridad HTML / React | ok | 26 elementos: 0 con marcado distinto; diferencia de píxeles a 1280 px por intento: 0.000 % |
| Peso | ok | JS por entrada (incluye el núcleo que importa): core 1.54 KB · html 1.79 KB · react 2.06 KB — máx. 2.06 / 3 KB · CSS 0.99 / 2 KB (gzip; React no incluido, es dependencia externa) |
| Archivo único (artefacto) | ok | 57.7 KB, sin archivos locales; 26 elementos renderizados; consola limpia y estilos aplicados |
| Contrato público | ok | api.json coincide con el paquete construido (v0.1.1); CHANGELOG con entrada para 0.1.1 |
| Navegadores | no ejecutado | Chromium: ejecutado (todas las pruebas anteriores) · Firefox: no ejecutado (navegador no instalado en este entorno) · WebKit: no ejecutado (navegador no instalado en este entorno) |
| Evaluación visual | pendiente | La evaluación es de v0.1.0; el módulo está en v0.1.1: hay que volver a evaluar |
| Estado declarado | ok | "Borrador" respaldado por la evidencia (máximo alcanzable hoy: "Borrador") |

Capturas a 4 anchos en `capturas/`; referencia de regresión en `referencia/`; hojas de revisión visual en `revision/`; historial en `historial.jsonl`.
