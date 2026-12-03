# 02 · Glassmorphism

> **Versión:** 0.1.1 · **Estado:** Borrador: faltan tus imágenes (ver §12) · **Contrato:** [`api.json`](api.json) · **Cambios:** [`CHANGELOG.md`](CHANGELOG.md) · **QA:** [`qa/reporte.md`](qa/reporte.md)

## 1. Nombre
**Vidrio**: una pieza.

| Pieza | HTML | React | Núcleo |
|---|---|---|---|
| Vidrio | `<fc-vidrio>` | `<Vidrio>` | `describirVidrio()` |

## 2. Descripción
**Concepto: vidrio con mesura, legible siempre.** El glassmorphism se suele hacer al revés: se elige un blanco al 10–30 % porque «se ve más vidrio» y luego el texto no se lee en cuanto el fondo cambia. Aquí el orden es otro:

- **Primero la legibilidad.** Cada estilo tiene dos tonos, con la opacidad mínima calculada para el PEOR fondo: negro puro detrás del vidrio claro y blanco puro detrás del oscuro. Con ella, el texto y el secundario mantienen ≥ 4.5:1 sobre cualquier cosa. La QA lo comprueba con píxeles, no con fórmulas (§11).
- **El vidrio redefine los tokens por dentro.** Texto, líneas, botones, campos, error y foco toman la tinta del vidrio: un `<Boton>` o un `<Campo>` de la biblioteca dentro del vidrio se adapta solo.
- **El carácter lo pone el filtro, no la transparencia:** el desenfoque y la saturación de cada estilo (Cinemático difumina mucho, 24 px; Fricode poco, 6 px, como su sitio), un filo de luz arriba, un borde de 1 px, y grano y sombra opcionales.
- **Respaldos de verdad** para quien pide menos transparencia, más contraste o colores forzados, y para navegadores sin `backdrop-filter`.

**Recomendación del estudio:** el vidrio funciona cuando hay algo que vale la pena ver detrás (foto, escena, video). Úsalo en **navegación flotante, tarjetas sobre un hero y barras de búsqueda**. Un vidrio por zona; dos vidrios apilados no se leen como material.

**Cuándo usarlo:** navegación sobre imagen, tarjeta de presentación en un hero, buscador de reservas sobre foto, etiquetas sobre imagen.
**Cuándo NO:**
- Sobre fondo liso: no hay nada que desenfocar y parece un gris sin razón (en blanco puro, el vidrio claro casi no se distingue).
- Para bloques largos de texto o tablas: usa una superficie opaca.
- Vidrio con refracción, reflejos y distorsión: eso es **Liquid Glass (módulo 01)**, otra etapa.

## 3. Tecnologías
| Tecnología | Para qué |
|---|---|
| `backdrop-filter` (con prefijo `-webkit-`) | Desenfoque y saturación de lo que hay detrás |
| Propiedades personalizadas con alcance | Redefinir los tokens `--fc-*` dentro del vidrio |
| `color-mix()` | Texto secundario, líneas y bordes derivados de la tinta |
| SVG `feTurbulence` en un data URI | Grano sin imágenes ni peticiones |
| `@supports`, `prefers-reduced-transparency`, `prefers-contrast`, `forced-colors` | Respaldos de accesibilidad |

## 4. Dependencias
**Ninguna.** React es dependencia del adaptador React (externa, no se incluye). La demo usa los módulos 14 (botones) y 19 (campos) solo para mostrar el contenido dentro del vidrio; el módulo no los importa. Los fondos de la demo son **las imágenes que mandas** (`imagenes/<giro>/hero.*`, ver `imagenes/README.md`); el estudio no genera ilustraciones.

Variables que consume: `--fc-vidrio-claro`, `--fc-vidrio-claro-tinta`, `--fc-vidrio-oscuro`, `--fc-vidrio-oscuro-tinta`, `--fc-vidrio-filtro`, `--fc-radius-card` y `--fc-radius-control`. Las cinco de vidrio son nuevas, definidas para los 5 estilos en `tokens/semantica.json`:

| Estilo | Vidrio claro / tinta | Vidrio oscuro / tinta | Filtro | Peor contraste medido, secundario (claro · oscuro) |
|---|---|---|---|---|
| Corporativo Azul | blanco .74 / #1E2A47 | #1E2A47 .78 / blanco | blur 14 · saturate 120 % | 4.90 · 5.20 |
| Lujo Editorial | blanco .74 / ink | ink .78 / sand | blur 16 · saturate 110 % | 5.45 · 5.01 |
| Aventura Bento | blanco .72 / ink | #0E1726 .72 / blanco | blur 12 · saturate 140 % | 6.58 · 5.31 |
| Cinemático Surreal | perla .76 / #23272E | #23272E .78 / perla | blur 24 · saturate 110 % | 5.00 · 5.01 |
| Fricode | blanco .74 / #020202 | #080808 .72 / blanco | blur 6 · saturate 150 % (dato del sitio) | 7.91 · 6.13 |

*Origen:* el tinte y la tinta salen de los colores de cada estilo; la **opacidad es cálculo del estudio**. Fricode usa en su sitio `rgba(8,8,8,.32)`: se conserva el filtro y se sube a `.72` porque `.32` no llega a AA sobre fondos claros.

Variables propias (personalizables): `--fc-vidrio-fondo` (tinte en uso), `--fc-vidrio-tinta` (texto en uso), `--fc-vidrio-borde` y `--fc-vidrio-filo` (luz superior). Si bajas la opacidad de `--fc-vidrio-fondo`, dejas de tener la garantía de contraste.

## 5. Código fuente
| Ruta | Contenido |
|---|---|
| `core/vidrio.ts` | Esquema `PROPIEDADES`, validación de props y anatomía |
| `core/vidrio.css` | Estilos (solo `--fc-*`), tonos con tokens redefinidos, formas, grano, sombra y respaldos |
| `html/fc-vidrio.ts` | Adaptador HTML: elemento que se expande una vez |
| `react/Vidrio.tsx` | Adaptador React |
| `demo.html` · `demo-react.html` · `revision.html` | Una sección por estilo (HTML y React) y el banco de fondos difíciles |
| `demo/imagenes.ts` | Busca tu imagen `imagenes/<giro>/<seccion>.*`; si falta, la demo marca el hueco como «Imagen pendiente» |
| `qa/pruebas.mjs` | Pruebas propias del módulo (ver §12) |

## 6. Variantes visuales
- **Tono:** `claro` (tinte claro, texto oscuro) · `oscuro` (tinte oscuro, texto claro).
- **Forma:** `tarjeta` (radio de tarjeta del estilo) · `pildora` (999 px; navegación y etiquetas) · `control` (radio de control) · `recta` (0).
- **Relleno:** `ninguno` · `compacto` (etiquetas, navegación) · `normal` · `amplio` (tarjeta de hero).
- **Grano** (ruido SVG al 7 %): da materia y rompe las bandas del desenfoque. Cuesta un poco de contraste (hasta −0.5 en el secundario del tono oscuro), siempre dentro de AA.
- **Sombra:** elevación larga y suave.

## 7. Propiedades configurables
| Prop (React) | Atributo (HTML) | Tipo | Defecto | Descripción |
|---|---|---|---|---|
| `etiqueta` | `etiqueta` | `div` · `section` · `nav` · `header` · `aside` · `article` · `form` · `figure` | `div` | Elemento HTML resultante |
| `tono` | `tono` | `claro` · `oscuro` | `claro` | Tinte y tinta |
| `forma` | `forma` | `tarjeta` · `pildora` · `control` · `recta` | `tarjeta` | Radio de las esquinas |
| `relleno` | `relleno` | `ninguno` · `compacto` · `normal` · `amplio` | `normal` | Espacio interior |
| `grano` | `grano` | booleano | `false` | Textura de grano |
| `sombra` | `sombra` | booleano | `false` | Sombra de elevación |
| `etiquetaAccesible` | `etiqueta-accesible` | texto | — | `aria-label` (para `nav`, `aside`, `form`…) |
| `tituladoPor` | `titulado-por` | id | — | `aria-labelledby` |
| `id` · `clase` | `id` · `clase` | texto | — | id y clases extra |

Un valor inválido avisa en consola y usa el defecto. El adaptador HTML se expande al conectarse: cambiar atributos después no tiene efecto; cambia las clases `fc-vidrio--…` del elemento resultante.

## 8. Ejemplos de implementación
**HTML**
```html
<link rel="stylesheet" href="tokens/estilos.css">
<script type="module" src="modulos/02-glassmorphism/html/index.ts"></script>

<div data-estilo="lujo-editorial">
  <fc-vidrio etiqueta="nav" tono="claro" forma="pildora" relleno="compacto" etiqueta-accesible="Principal">
    <a href="#habitaciones">Habitaciones</a> …
  </fc-vidrio>
  <fc-vidrio etiqueta="article" tono="claro" relleno="amplio" grano sombra titulado-por="t-hero">
    <h2 id="t-hero">Despertar con el mar enfrente</h2>
    <p>Habitaciones con terraza, cocina de temporada y un spa que mira al horizonte.</p>
  </fc-vidrio>
</div>
```

**React**
```tsx
import { Vidrio } from 'modulos/02-glassmorphism/react';
import { Boton } from 'modulos/14-premium-buttons/react';

<Vidrio etiqueta="article" tono="oscuro" relleno="amplio" sombra tituladoPor="t-hero">
  <h2 id="t-hero">Sube con guías que conocen cada sendero</h2>
  <Boton variante="solido" icono="flecha" href="#rutas" etiqueta="Ver rutas" />
</Vidrio>
```
Dentro del vidrio oscuro, el botón sólido se pinta claro con texto oscuro sin tocar el módulo 14.

## 9. Compatibilidad
| Navegador | Estado | Notas |
|---|---|---|
| Chromium (Chrome, Edge, Brave, Arc) | **Probado** (Playwright 1.63) | Todas las pruebas de QA, incluidos los respaldos emulados |
| Firefox | **No probado** | Según las tablas: `backdrop-filter` desde Firefox 103. Hay que verificarlo |
| Safari / WebKit | **No probado** | Según las tablas: `-webkit-backdrop-filter` desde hace años (incluido). Hay que verificarlo |

El respaldo para navegadores sin `backdrop-filter` (`@supports`) no se puede emular en Chromium: **no está probado**.

## 10. Rendimiento (medido en Chromium headless, QA del 2026-12-03, v0.1.0)
- **Peso gzip:** JS core 1.54 KB · html 1.79 KB · react 2.06 KB · CSS 0.99 KB. Presupuesto: 3 KB JS y 2 KB CSS.
- **Fluidez:** 60 fps a CPU 1× y a CPU 4× (3 corridas) con 26 vidrios en la página; 0 long tasks. `backdrop-filter` cuesta GPU: no lo animes ni pongas docenas en una pantalla de gama baja.
- **Sin JS en marcha:** el adaptador HTML se expande una vez y desaparece.
- **Archivo único:** 57.7 KB con todo en línea (sin imágenes todavía; cada imagen que mandes se suma tal cual).

## 11. Accesibilidad
- **Contraste medido con píxeles:** en el banco (5 estilos × 4 variantes × patrones de prueba blanco, negro, rayas y cuadros, más tu imagen cuando exista) se fotografía el fondo real detrás de cada línea con el texto oculto y se compone con el color real del texto. **Peor píxel:** principal ≥ 5.96:1 y secundario ≥ 4.55:1 en las 160 mediciones. En la demo, 91 textos a 1280 y 390 px, todos ≥ 5.3:1, hoy sobre el fondo liso de cada estilo: **falta medirlo sobre tus imágenes**.
- **axe (WCAG 2.2 A/AA + buenas prácticas):** 0 violaciones en las demos HTML y React.
- **Transparencia reducida y contraste alto:** vidrio opaco, sin desenfoque ni grano, con borde visible (emulado y medido).
- **Colores forzados:** el sistema pone fondo y texto; el vidrio conserva su borde en `CanvasText` (emulado y medido).
- **Semántica:** el vidrio es el elemento que elijas (`nav`, `aside`, `form`…), con `aria-label` o `aria-labelledby`; no agrega roles.
- **Teclado y táctil:** el vidrio no es interactivo. En la demo, 35/35 paradas de Tab con foco visible y 19 objetivos ≥ 44 × 44 px a 390 px.
- **No probado:** lectores de pantalla reales; el respaldo sin `backdrop-filter`.

## 12. Estado de verificación
| | |
|---|---|
| Estado declarado | Borrador (respaldado por la QA) |
| QA técnica | Todo en `ok` salvo *Navegadores* (Firefox y WebKit no instalados) e *Imágenes del usuario* (0 de 5). Pruebas propias: contraste medido sobre fondos difíciles (160 textos), contraste en las secciones de la demo (91 textos, 2 anchos), tokens redefinidos dentro del vidrio, respaldos de accesibilidad, objetivos táctiles del contenido, expansión del adaptador HTML e imágenes del usuario |
| Evaluación del director | La de v0.1.0 se hizo sobre escenas ilustradas que ya no existen; se rehace con tus imágenes |
| Aprobación del usuario | Pendiente |
| Qué falta para el siguiente estado | Las 5 imágenes `hero` (ver `imagenes/README.md`), la evaluación del director sobre ellas y tu aprobación visual; para Verificado, además, Firefox y WebKit |
