# 15 · Responsive Layouts

> **Versión:** 0.1.0 · **Estado:** En revisión visual (ver §12) · **Contrato:** [`api.json`](api.json) · **Cambios:** [`CHANGELOG.md`](CHANGELOG.md) · **QA:** [`qa/reporte.md`](qa/reporte.md)

## 1. Nombre
**Layouts responsivos**: cuatro primitivas de composición.

| Primitiva | HTML | React | Núcleo |
|---|---|---|---|
| Sección | `<fc-seccion>` | `<Seccion>` | `describirSeccion()` |
| Rejilla | `<fc-rejilla>` | `<Rejilla>` | `describirRejilla()` |
| Bento | `<fc-bento>` | `<Bento>` | `describirBento()` |
| Dividido | `<fc-dividido>` | `<Dividido>` | `describirDividido()` |

## 2. Descripción
El esqueleto de cualquier landing de la biblioteca. Lo que lo hace premium es el **ritmo**: cada estilo define cuánto aire hay entre secciones, cuánto mide el contenido y cuánto separa las celdas, y las primitivas lo aplican sin que el proyecto escriba un solo breakpoint.

- **Sección:** pone el espacio vertical del estilo y una rejilla de *sangrado*: el contenido va centrado a `--fc-ancho` con al menos `--fc-margen` a cada lado; un hijo con `data-fc-sangre` va de borde a borde (foto, cinta de logos, fondo).
- **Rejilla:** tantas columnas como quepan con un ancho mínimo, sin pasar de un máximo. Con `separadores`, líneas finas en lugar de hueco (la sección de enfoque de Corporativo Azul).
- **Bento:** 1 → 2 → 4 columnas según el ancho de **su contenedor**; celdas `ancho`, `alto` y `grande`.
- **Dividido:** texto e imagen (o dos bloques) con proporción sobre 12; se apilan cuando el contenedor es estrecho.

Rejilla, Bento y Dividido **responden al contenedor, no a la pantalla** (rejilla intrínseca y container queries): el mismo bento funciona en una sección de 1200 px y en una columna lateral de 380 px.

**Cuándo usarlo:** toda página construida con la biblioteca; listas de servicios, procesos, precios, equipos, galerías simples, presentaciones texto + imagen.
**Cuándo NO:**
- Tablas de datos (usa `<table>`).
- Carruseles o cintas que se desplazan: son del módulo 05 (Scroll) y de 13 (Cards).
- Formularios: el módulo 19 tendrá su propia rejilla de campos.
- Cuando el contenido se monta sobre una imagen (superposición): este módulo aún no lo ofrece.

## 3. Tecnologías
| Tecnología | Para qué |
|---|---|
| CSS Grid | Rejilla de sangrado con líneas nombradas, `auto-fit` + `minmax()`, `grid-auto-flow: dense` |
| Container queries (`container-type: inline-size`, `@container`, `cqi`) | Bento y Dividido responden al ancho de su contenedor |
| `min()`, `max()`, `clamp()` | Columnas intrínsecas y ritmo fluido de cada estilo |
| TypeScript (sin framework) | Núcleo: esquema, validación y anatomía |
| Custom Elements v1 | Adaptador HTML que se expande una vez a HTML semántico |
| React 19 | Adaptador con `children` en la ranura |

No hay animación ni JavaScript en marcha después de cargar.

## 4. Dependencias
- **Núcleo y adaptador HTML:** ninguna.
- **Adaptador React:** `react >= 19` como *peer dependency*. No se empaqueta.
- **Para verse bien:** las variables `--fc-*` de `tokens/estilos.css` y un ancestro con `data-estilo="…"`. Consume (todas con valor por defecto en el CSS):
  - `--fc-ancho`: ancho máximo del contenido;
  - `--fc-margen`: margen lateral mínimo;
  - `--fc-seccion`: espacio vertical de cada sección;
  - `--fc-hueco`: separación entre celdas;
  - `--fc-line`: color de los separadores.

**Ritmo por estilo** (`tokens/semantica.json`):

| Estilo | ancho | margen | sección | hueco | Origen |
|---|---|---|---|---|---|
| Corporativo Azul | 1200px | 16 → 40px | 64 → 112px | 24px | Propuesta |
| Lujo Editorial | 1280px | 16 → 64px | 72 → 144px | 20px | Propuesta |
| Aventura Bento | 1240px | 16 → 48px | 56 → 104px | 16px | Propuesta |
| Cinemático Surreal | 1440px | 20 → 96px | 80 → 176px | 32px | Propuesta |
| Fricode | 1220px | 16 → 24px | 100 → 150px | 20px | **Datos de su CSS** (hueco: propuesta) |

Fricode: el `clamp` pasa por los tres puntos medidos del sitio (100 px a ≤ 480, 120 px a ≤ 700, 150 px en escritorio). Se ignora a propósito el 52 px que el sitio usa en tableta, porque rompe el ritmo.

## 5. Código fuente
| Ruta | Contenido |
|---|---|
| `core/layout.ts` | Constantes, `PROPIEDADES`, `normalizar…`, `propsDesdeAtributos`, `describir…` y `DESCRIPTORES` |
| `core/layout.css` | Las cuatro primitivas |
| `html/fc-layout.ts` | `expandir()`, `FcSeccion`, `FcRejilla`, `FcBento`, `FcDividido` y `registrarFcLayouts()` |
| `react/Layouts.tsx` | `Seccion`, `Rejilla`, `Bento`, `Dividido` |
| `demo.html` / `demo-react.html` | El esqueleto de una landing por estilo (paridad comprobada) |
| `revision.html` | Banco de revisión: cada primitiva en marcos de 360, 640 y 1040 px |
| `qa/pruebas.mjs` | Pruebas propias del módulo |
| Paquete construido | `dist-core/15-responsive-layouts/{core,html,react}.js` + `estilos.css` |
| Versión publicada | `versiones/15-responsive-layouts/0.1.0/` (inmutable, con `manifiesto.json`) |

`nucleo/react.ts` ganó un parámetro opcional (`ranura`) para colocar `children` en el nodo marcado con `data-fc-ranura`.

## 6. Variantes visuales
| Primitiva | Contenedor estrecho | Mediano | Ancho |
|---|---|---|---|
| Rejilla (máx. 3, mín. `m`) | 1 columna | 2 | 3 |
| Rejilla con separadores (máx. 4, mín. `s`) | 1, líneas horizontales | 2 | 4, líneas verticales |
| Bento | 1, alto según contenido (la grande conserva altura) | 2 desde 34rem | 4 desde 56rem |
| Dividido | Apilado en orden del DOM | Apilado | 2 columnas desde 45rem |

Celdas del bento (`data-fc-tam` en cada hijo): `ancho` ocupa 2 columnas, `alto` ocupa 2 filas y `grande` ocupa 2 × 2. Desde 2 columnas, `dense` rellena los huecos.

Las hojas `qa/revision/<estilo>.png` muestran cada caso en los tres marcos.

## 7. Propiedades configurables
Comunes a las cuatro:

| Prop | Atributo HTML | Efecto |
|---|---|---|
| `id` | `id` | id del elemento |
| `clase` | `clase` | Clases extra del proyecto |
| `etiquetaAccesible` | `etiqueta-accesible` | `aria-label` |
| `tituladoPor` | `titulado-por` | `aria-labelledby` (id del titular) |

| Primitiva | Prop / atributo | Valores | Defecto |
|---|---|---|---|
| Sección | `etiqueta` | `section` · `div` · `header` · `footer` · `article` · `aside` | `section` |
| | `ancho` | `normal` (`--fc-ancho`) · `estrecho` (46rem) · `amplio` (+12rem) | `normal` |
| | `alto` | `auto` · `pantalla` (100svh, contenido centrado) | `auto` |
| Rejilla | `etiqueta` | `div` · `ul` · `ol` | `div` |
| | `columnas` | 1–6 (máximo) | 3 |
| | `minimo` | `s` 13rem · `m` 16rem · `l` 20rem · `xl` 24rem | `m` |
| | `separadores` | boolean | `false` |
| Bento | `etiqueta` | `div` · `ul` · `ol` | `div` |
| | `fila` | `baja` 9rem · `media` 11rem · `alta` 14rem | `media` |
| Dividido | `proporcion` | `1:1` · `5:7` · `7:5` · `4:8` · `8:4` | `1:1` |
| | `invertir` | boolean (solo visual) | `false` |
| | `alinear` | `centro` · `inicio` · `estirar` | `centro` |

Valores inválidos: se usa el defecto y se avisa en consola.

**Los `<fc-…>` se expanden una vez.** Al conectarse, cada elemento construye su HTML final, mueve su contenido adentro y se reemplaza por él. Cambiar sus atributos después no tiene efecto. Para cambiar un layout ya cargado, se cambian las clases del elemento resultante (por ejemplo `fc-rejilla--4`), que forman parte del contrato.

**Variables propias** (contrato público, redefinibles en un contenedor): `--fc-seccion-ancho`, `--fc-rejilla-n`, `--fc-rejilla-min`, `--fc-bento-fila`, `--fc-dividido-a`, `--fc-dividido-b`.

## 8. Ejemplos de implementación

**HTML / artefacto (sin build):**
```html
<link rel="stylesheet" href="tokens/estilos.css">
<link rel="stylesheet" href="versiones/15-responsive-layouts/0.1.0/estilos.css">
<script type="module" src="versiones/15-responsive-layouts/0.1.0/html.js"></script>

<div data-estilo="fricode">
  <fc-seccion alto="pantalla" titulado-por="t-hero">
    <fc-dividido proporcion="5:7">
      <div><h1 id="t-hero">Tu idea, nuestro código</h1><p>…</p></div>
      <img src="producto.webp" alt="Panel de la app" width="1200" height="900">
    </fc-dividido>
  </fc-seccion>
  <fc-seccion titulado-por="t-servicios">
    <h2 id="t-servicios">Servicios</h2>
    <fc-bento etiqueta="ul">
      <li data-fc-tam="grande">…</li>
      <li>…</li>
      <li data-fc-tam="alto">…</li>
      <li>…</li>
      <li data-fc-tam="ancho">…</li>
      <li data-fc-tam="ancho">…</li>
    </fc-bento>
  </fc-seccion>
</div>
```
Para un artefacto de un solo archivo, `standalone/15-responsive-layouts.html` muestra el resultado con todo en línea.

**React (Next.js / Astro):**
```tsx
import { Seccion, Rejilla } from '@fricode/biblioteca/15-responsive-layouts/react'; // → versiones/15-responsive-layouts/0.1.0/react.js
import '@fricode/biblioteca/15-responsive-layouts/estilos.css';

export function Proceso() {
  return (
    <Seccion tituladoPor="t-proceso">
      <h2 id="t-proceso">Cómo trabajamos</h2>
      <Rejilla etiqueta="ol" columnas={4} minimo="s" separadores>
        <li>Diagnóstico</li><li>Plan</li><li>Ejecución</li><li>Seguimiento</li>
      </Rejilla>
    </Seccion>
  );
}
```
El alias `@fricode/biblioteca` todavía no existe como paquete npm: hoy se importa por ruta desde `versiones/`.

**Solo CSS (sin JS):** el marcado de `describir…` se puede escribir a mano (por ejemplo `<ul class="fc-rejilla fc-rejilla--3 fc-rejilla--min-m">`). Los layouts son solo CSS, así que deberían funcionar sin JS (no probado).

## 9. Compatibilidad
| Navegador | Estado | Notas |
|---|---|---|
| Chromium (Chrome, Edge, Brave, Arc) | **Probado** (Playwright 1.63) | Todas las pruebas de QA |
| Firefox | **No probado** | Según las tablas de compatibilidad, container queries existen desde Firefox 110; falta ejecutarlo |
| Safari / WebKit | **No probado** | Según las tablas: container queries desde Safari 16; `svh` desde 15.4 (con `100vh` como respaldo). Sin container queries, Bento queda en 1 columna y Dividido apilado: legible, no roto. Hay que verificarlo |

## 10. Rendimiento (medido en Chromium headless, QA del 2026-12-03, v0.1.0)
- **Peso gzip:** JS core 2.42 KB · html 2.71 KB · react 2.95 KB (incluyen el núcleo; sin React) · CSS 0.96 KB. Presupuesto: 3 KB JS y 2 KB CSS. React está a 0.05 KB del límite (subió 0.03 KB el 2026-12-03 por el parámetro de ajuste que añadió el módulo 19 a `aReact`): el siguiente cambio de este módulo debe revisar su peso.
- **Fluidez:** 60 fps a CPU 1×; 59.4–60 fps a CPU 4× en 3 corridas; 0 long tasks.
- **Sin JS en marcha:** tras cargar no queda ningún `<fc-…>` en la página (prueba *Expansión del adaptador HTML*).
- **Archivo único:** 26.8 KB con todo en línea.

## 11. Accesibilidad
- **Semántica:** `section`, `ul`/`ol` y `div` reales, sin envolturas. Con `tituladoPor`, la sección se convierte en una región con nombre.
- **axe-core (WCAG 2.2 A/AA + buenas prácticas):** 0 violaciones en la demo HTML y en la React.
- **Orden de lectura y de foco:** nunca cambia. `invertir` mueve solo la posición visual en contenedores anchos; apilado, respeta el DOM (30 casos medidos).
- **Movimiento reducido:** no hay movimiento.
- **Reflujo (WCAG 1.4.10):** sin scroll horizontal a 390 px.

## 12. Estado de verificación
| | |
|---|---|
| Estado declarado | **En revisión visual**, respaldado por la evidencia (prueba *Estado declarado* en ok) |
| QA técnica | Sin fallas. Detalle y números en [`qa/reporte.md`](qa/reporte.md); historial en `qa/historial.jsonl` |
| Evaluación del director | v0.1.0: media 4.00/5 (7 criterios aplicables en 4; Iluminación, Reflejos y Refracción N/A). Ver [`evaluacion.json`](evaluacion.json) |
| Aprobación del usuario | **Pendiente** |
| Qué falta para `Verificado` | 1) Tu aprobación visual de v0.1.0. 2) Ejecutar la QA en Firefox y WebKit (no instalados en este entorno) |
