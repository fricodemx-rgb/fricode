# 16 · Background Effects

> **Versión:** 0.1.0 · **Estado:** En revisión visual (ver §12) · **Contrato:** [`api.json`](api.json) · **Cambios:** [`CHANGELOG.md`](CHANGELOG.md) · **QA:** [`qa/reporte.md`](qa/reporte.md)

## 1. Nombre
**Fondo premium**. En HTML es `<fc-fondo>`; en React, `<Fondo>`; en el núcleo, `describirFondo()`.

## 2. Descripción
Fondo decorativo para heros y secciones, hecho solo con CSS y una textura SVG. Tiene seis capas que se combinan:
- **aurora:** dos manchas de luz del color `--fc-glow`, abajo, con ritmos de 24 s y 31 s;
- **halo:** luz que respira desde el borde inferior, con una línea de horizonte;
- **rejilla:** plano técnico de 72 px (48 px en móvil) que se desliza una celda cada 34 s;
- **puntos:** malla de puntos de 24 px;
- **haz:** franja diagonal de luz que cruza y descansa;
- **grano:** textura de papel o película, estática.

Lo que lo hace premium es la contención: la luz vive abajo y en los bordes, la zona del texto queda limpia y el contraste se **mide** en cada cuadro de la animación (no se supone).

Cada estilo tiene su **firma** (la que usa la demo):

| Estilo | Firma | Por qué |
|---|---|---|
| Corporativo Azul | aurora + rejilla, `sutil` | Plano técnico y luz acero muy baja: orden y método |
| Lujo Editorial | aurora + grano, `media` | Luz dorada de atardecer y grano de papel |
| Aventura Bento | puntos + aurora, `sutil`, máscara `superior` | Limpio y con energía |
| Cinemático Surreal | halo + haz + grano, `media`, sin máscara | Horizonte de luz y grano de película; sin rejillas, la imagen manda |
| Fricode | aurora + halo + rejilla + haz, `media` | La firma del sitio |

**Cuándo usarlo:** heros, cierres de página (CTA final), separadores de sección con carácter.
**Cuándo NO:**
- Detrás de texto largo (artículos, formularios, tablas): la lectura sostenida pide un fondo liso.
- Más de dos secciones seguidas con fondo animado: se pausa fuera de pantalla, pero el ojo se cansa.
- Encima de una foto o un video: ahí la imagen ya es el fondo.
- `intensidad="alta"` detrás de texto secundario: en alta solo se garantiza el contraste de los titulares (`ink`).

## 3. Tecnologías
| Tecnología | Para qué |
|---|---|
| CSS moderno | Degradados radiales y lineales, `color-mix()`, `mask-image`, propiedades individuales `translate`/`rotate`, `contain`, `isolation`, `@media (prefers-reduced-motion)` |
| SVG `feTurbulence` (data URI) | Grano: una textura estática de 160 px, sin peticiones |
| TypeScript (sin framework) | Núcleo: esquema, validación, anatomía e `IntersectionObserver` compartido para pausar fuera de pantalla |
| Custom Elements v1 (light DOM) | Adaptador HTML `<fc-fondo>` |
| React 19 | Adaptador `<Fondo>` |

Las animaciones solo tocan `transform` y `opacity` (verificado por la prueba *Solo compositor*). No hay `filter: blur()` animado: las manchas ya vienen difuminadas en el degradado.

## 4. Dependencias
- **Núcleo y adaptador HTML:** ninguna.
- **Adaptador React:** `react >= 19` como *peer dependency*. No se empaqueta.
- **Para verse bien:** las variables `--fc-*` de `tokens/estilos.css` y un ancestro con `data-estilo="…"`. Consume:
  - `--fc-glow`: color de la aurora;
  - `--fc-luz`: color del halo y del haz. En estilos oscuros es la luz más clara; en claros, un tono del estilo (el blanco no se ve sobre blanco);
  - `--fc-ink`: trazo de la rejilla y de los puntos.

## 5. Código fuente
| Ruta | Contenido |
|---|---|
| `core/fondo.ts` | `CAPAS`, `INTENSIDADES`, `MASCARAS`, `PROPIEDADES`, `normalizarProps`, `propsDesdeAtributos` y `describirFondo` (anatomía única) |
| `core/fondo.css` | Capas, intensidades, máscaras y movimiento |
| `core/visibilidad.ts` | `vigilarVisibilidad(el)`: un solo `IntersectionObserver` para todos los fondos; pone `data-visible` |
| `html/fc-fondo.ts` | `FcFondo` y `registrarFcFondo(nombre?)` |
| `react/Fondo.tsx` | `Fondo` |
| `demo.html` / `demo-react.html` | Un hero real por estilo con su firma (paridad comprobada) |
| `revision.html` | Banco de revisión: cada capa sola, la firma y la firma en alta, en los 5 estilos |
| `qa/pruebas.mjs` | Pruebas propias: contraste por cuadro, pausa fuera de pantalla, solo compositor y hojas de revisión |
| Paquete construido | `dist-core/16-background-effects/{core,html,react}.js` + `estilos.css` |
| Versión publicada | `versiones/16-background-effects/0.1.0/` (inmutable, con `manifiesto.json`) |

## 6. Variantes visuales
| Capa | Anatomía | Movimiento | Cuándo |
|---|---|---|---|
| `aurora` | 2 manchas radiales de `--fc-glow`, caída en 5 paradas, abajo | Derivan y escalan (24 s / 31 s, alternado) | Calidez o color de marca sin ocupar el centro |
| `halo` | Elipse de `--fc-luz` centrada en el borde inferior + línea de 1 px | Respira (14 s) | Horizonte, escena, producto "iluminado desde abajo" |
| `rejilla` | Líneas de 1 px de `ink` al 7 %, celda 72 / 48 px | Se desliza una celda (34 s, lineal) | Tecnología, arquitectura, despachos |
| `puntos` | Puntos de 1 px de `ink` al 16 %, paso 24 / 20 px | Se desliza un paso (34 s) | Lo mismo que rejilla, más ligero |
| `haz` | Franja diagonal a 28° de `--fc-luz`, desvanecida a lo ancho y a lo largo | Cruza en 8 s y descansa 5 s | Un momento de luz; no en más de una sección |
| `grano` | Ruido SVG a 5 % de opacidad | Ninguno | Textura de papel o película |

Intensidad: `sutil` (×0.6), `media` (×1), `alta` (×1.5). Máscara de rejilla y puntos: `radial` (centrada al 42 % de alto), `superior` (se desvanece hacia abajo) o `ninguna`.

Las hojas en `qa/revision/<estilo>.png` muestran cada capa y la firma en 4 cuadros congelados del ciclo y en movimiento reducido, con el peor contraste medido de `ink` y `muted`.

## 7. Propiedades configurables
| Prop (React / núcleo) | Atributo HTML | Tipo | Defecto | Efecto |
|---|---|---|---|---|
| `capas` | `capas` | lista de `aurora` \| `halo` \| `rejilla` \| `puntos` \| `haz` \| `grano` (array o texto separado por espacios) | `aurora grano` | Capas activas; se apilan siempre en ese orden |
| `intensidad` | `intensidad` | `sutil` \| `media` \| `alta` | `media` | Cuánto se notan |
| `mascara` | `mascara` | `radial` \| `superior` \| `ninguna` | `radial` | Desvanecido de rejilla y puntos |
| `animado` | `animado` | boolean | `true` | `"false"` apaga el movimiento |

Valores inválidos: se ignoran con un aviso en consola; nunca se rompe la página.

**Personalización por CSS** (forma parte del contrato): `--fc-fondo-k` (multiplicador de intensidad), `--fc-fondo-celda` (tamaño de la rejilla) y `--fc-fondo-paso` (separación de los puntos), redefinibles en la sección.

## 8. Ejemplos de implementación

**HTML / artefacto (sin build):**
```html
<link rel="stylesheet" href="tokens/estilos.css">
<link rel="stylesheet" href="versiones/16-background-effects/0.1.0/estilos.css">
<script type="module" src="versiones/16-background-effects/0.1.0/html.js"></script>

<section class="fc-fondo-contenedor" data-estilo="fricode">
  <fc-fondo capas="aurora halo rejilla haz"></fc-fondo>
  <h1>Tu idea, nuestro código</h1>
</section>
```
Para un artefacto de un solo archivo, `standalone/16-background-effects.html` muestra el resultado con todo en línea.

**React (Next.js / Astro):**
```tsx
import { Fondo } from '@fricode/biblioteca/16-background-effects/react'; // → versiones/16-background-effects/0.1.0/react.js
import '@fricode/biblioteca/16-background-effects/estilos.css';

export function Hero() {
  return (
    <section className="fc-fondo-contenedor" data-estilo="lujo-editorial">
      <Fondo capas={['aurora', 'grano']} />
      <h1>El viaje empieza antes de llegar</h1>
    </section>
  );
}
```
El alias `@fricode/biblioteca` todavía no existe como paquete npm: hoy se importa por ruta desde `versiones/`.

**Solo CSS (sin JS):** se puede escribir a mano el marcado de `describirFondo` (`div.fc-fondo.fc-fondo--media.fc-fondo--mascara-radial` con sus `span.fc-fondo__capa--…`). Se ve y anima igual; lo único que se pierde es la pausa fuera de pantalla (no probado).

## 9. Compatibilidad
| Navegador | Estado | Notas |
|---|---|---|
| Chromium (Chrome, Edge, Brave, Arc) | **Probado** (Playwright 1.63) | Todas las pruebas de QA |
| Firefox | **No probado** | Según las tablas de compatibilidad, `color-mix()` existe desde Firefox 113 y `mask-image` sin prefijo desde 53; falta ejecutarlo |
| Safari / WebKit | **No probado** | Según las tablas: `color-mix()` desde Safari 16.2; `mask-image` lleva también el prefijo `-webkit-`. Sin `color-mix()`, las capas quedarían sin color (fondo liso), no rotas. Hay que verificarlo |

## 10. Rendimiento (medido en Chromium headless, QA del 2026-12-03, v0.1.0)
- **Peso gzip:** JS core 1.67 KB · html 1.95 KB · react 2.21 KB (incluyen el núcleo; sin React) · CSS 1.44 KB. Presupuesto: 3 KB JS y 2 KB CSS.
- **Fluidez:** 60 fps a CPU 1×; 59.7–60 fps a CPU 4× en 3 corridas; 0 long tasks.
- **Solo compositor:** las animaciones solo tocan `transform` y `opacity`.
- **Fuera de pantalla:** pausado. En la demo, al cargar, 2 fondos animan y 3 están pausados (12 animaciones detenidas); al bajar, el primero se pausa y el último arranca.
- **Archivo único:** 19.0 KB con todo en línea.

## 11. Accesibilidad
- **Decorativo:** `aria-hidden="true"`, `pointer-events: none`, sin foco. Los lectores de pantalla no lo anuncian.
- **axe-core (WCAG 2.2 A/AA + buenas prácticas):** 0 violaciones en la demo HTML y en la React.
- **Contraste medido:** en 40 casos (5 estilos × 6 capas, firma y firma en alta), en 4 cuadros del ciclo y en movimiento reducido, `ink` y `muted` mantienen AA (≥ 4.5:1) en la zona de texto (12–88 % de ancho, 20–75 % de alto) en `sutil` y `media`. En `alta` solo se exige `ink`. La zona de la franja inferior de la aurora no está cubierta por la prueba: no pongas texto ahí.
- **Movimiento reducido:** con `prefers-reduced-motion: reduce`, nada se mueve (duración máxima medida: 0 ms).

## 12. Estado de verificación
| | |
|---|---|
| Estado declarado | **En revisión visual**, respaldado por la evidencia (prueba *Estado declarado* en ok) |
| QA técnica | Sin fallas. Detalle y números en [`qa/reporte.md`](qa/reporte.md); historial en `qa/historial.jsonl` |
| Evaluación del director | v0.1.0: media 4.00/5 (8 criterios aplicables en 4; Reflejos y Refracción N/A). Ver [`evaluacion.json`](evaluacion.json) |
| Aprobación del usuario | v0.1.0: aprobada por chat el 2026-12-03 ("Continua"), registrada en `evaluacion.json → usuario` |
| Qué falta para `Verificado` | 1) Tu aprobación visual de v0.1.0. 2) Ejecutar la QA en Firefox y WebKit (no instalados en este entorno) |
