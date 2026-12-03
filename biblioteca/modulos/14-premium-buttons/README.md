# 14 · Premium Buttons

> **Versión:** 0.2.0 · **Estado:** En revisión visual (ver §12) · **Contrato:** [`api.json`](api.json) · **Cambios:** [`CHANGELOG.md`](CHANGELOG.md) · **QA:** [`qa/reporte.md`](qa/reporte.md)

## 1. Nombre
**Botón premium**. En HTML es `<fc-boton>`; en React, `<Boton>`; en el núcleo, `describirBoton()`.

## 2. Descripción
Botón de acción y de navegación con cuatro variantes y cinco estados (reposo, hover, activo, foco, deshabilitado), pensado para sitios premium en cualquiera de los cinco estilos de la biblioteca. El hover tiene coreografía:
- un relleno que sube desde abajo;
- la etiqueta "rueda": el texto sale hacia arriba y entra su copia;
- la flecha avanza;
- en la órbita, un disco revela el icono invertido.

El efecto magnético es opcional: el botón se acerca al puntero y su etiqueta un poco más, como paralaje.

**Cuándo usarlo:** CTAs principales y secundarios, enlaces editoriales con intención, controles de medios (órbita).
**Cuándo NO:**
- Barras de herramientas densas o tablas, donde basta un botón sobrio y el magnetismo distrae.
- Más de un botón sólido magnético por pantalla: el magnetismo es para la acción principal.
- Acciones destructivas. Este módulo aún no tiene variante de peligro.

## 3. Tecnologías
| Tecnología | Para qué |
|---|---|
| CSS moderno | Propiedades individuales `translate`/`scale`, `clip-path`, `content: attr() / ''`, `:focus-visible`, `@media (hover)`, `(pointer: coarse)` y `(prefers-reduced-motion)` |
| TypeScript (sin framework) | Núcleo: esquema, validación, anatomía y magnetismo con `requestAnimationFrame` |
| Custom Elements v1 (light DOM) | Adaptador HTML `<fc-boton>` |
| React 19 | Adaptador `<Boton>` (`ref` como prop) |

Las animaciones solo tocan `transform`, `translate`, `scale`, `opacity` y `clip-path` (este último en un círculo de 56 px). La excepción es la sombra de elevación de sólido y fantasma (`box-shadow`), medida en la prueba de rendimiento.

**Elevación y ritmo (v0.2.0):** en hover y foco, sólido y fantasma se elevan con `--fc-lift` y proyectan `--fc-sombra-hover` (Cinemático no se eleva). La salida dura el 60 % de la entrada.

## 4. Dependencias
- **Núcleo y adaptador HTML:** ninguna.
- **Adaptador React:** `react >= 19` como *peer dependency*. No se empaqueta.
- **Para verse bien:** las variables `--fc-*` de `tokens/estilos.css` y un ancestro con `data-estilo="…"`. Consume:
  - `--fc-strong` y `--fc-on-strong`
  - `--fc-accent` y `--fc-on-accent`
  - `--fc-ink`
  - `--fc-line-control`
  - `--fc-radius-control`
  - `--fc-font-text`
  - `--fc-dur` y `--fc-ease`
  - `--fc-sombra-hover` y `--fc-lift` (opcionales: sin ellas, el botón no se eleva)

## 5. Código fuente
| Ruta | Contenido |
|---|---|
| `core/boton.ts` | `VARIANTES`, `ICONOS`, `TIPOS`, `PROPIEDADES`, `normalizarProps`, `propsDesdeAtributos` y `describirBoton` (anatomía única) |
| `core/boton.css` | Todos los estilos y estados |
| `core/magnetico.ts` | `aplicarMagnetico(el, opciones)` (registro global, un listener pasivo, rAF) e `iniciarMagnetico(raiz)` |
| `html/fc-boton.ts` | `FcBoton` y `registrarFcBoton(nombre?)` |
| `react/Boton.tsx` | `Boton` |
| `demo.html` / `demo-react.html` | La misma demo con cada adaptador (paridad comprobada) |
| `revision.html` | Banco de revisión: las 4 variantes, habilitadas y deshabilitadas, en los 5 estilos |
| Paquete construido | `dist-core/14-premium-buttons/{core,html,react}.js` + `estilos.css` |
| Versión publicada | `versiones/14-premium-buttons/0.2.0/` (inmutable, con `manifiesto.json`) |

## 6. Variantes visuales
| Variante | Anatomía | Hover / foco | Cuándo |
|---|---|---|---|
| `solido` | Fondo `strong`, texto `on-strong` | El relleno `accent` sube y la etiqueta rueda | Acción principal (una por vista) |
| `fantasma` | Borde `line-control` (≥ 3:1), fondo transparente | Se rellena de `strong` y la etiqueta rueda | Acción secundaria junto a un sólido |
| `enlace` | Texto + subrayado al 40 % + flecha | El subrayado se retira, se redibuja al 100 % y la flecha avanza | Navegación editorial, "leer más" |
| `orbita` | Círculo de 56 px con icono + etiqueta en versalitas | Un disco revela el icono invertido y el borde pasa a `strong` | Medios (reproducir), descargas, "ver proyecto" |

Iconos:
- `ninguno` (por defecto en sólido y fantasma)
- `flecha` (por defecto en enlace y órbita)
- `abajo`
- `reproducir`

Las hojas en `qa/revision/<estilo>.png` muestran cada variante en cada estado y en cada estilo.

## 7. Propiedades configurables
| Prop (React / núcleo) | Atributo HTML | Tipo | Defecto | Efecto |
|---|---|---|---|---|
| `etiqueta` | contenido de texto o `etiqueta` | string | — (requerida) | Texto visible |
| `variante` | `variante` | `solido` \| `fantasma` \| `enlace` \| `orbita` | `solido` | Estilo visual |
| `icono` | `icono` | `ninguno` \| `flecha` \| `abajo` \| `reproducir` | según variante | Icono |
| `href` | `href` | string | — | Renderiza un `<a>` en lugar de `<button>` |
| `deshabilitado` | `deshabilitado` | boolean | `false` | `disabled` (botón) o `aria-disabled` sin `href` (enlace). Sin hover, foco, clic ni magnetismo |
| `magnetico` | `magnetico` | número 0–1 | `0` (atributo vacío = `0.3`) | Fuerza del efecto magnético |
| `tipo` | `tipo` | `button` \| `submit` \| `reset` | `button` | `type` del `<button>` |
| `etiquetaAccesible` | `etiqueta-accesible` | string | — | `aria-label` cuando el texto visible no basta |
| `onClick` (solo React) | — (usa `addEventListener`) | función | — | No se llama si está deshabilitado |

Valores inválidos: se usa el defecto y se avisa en consola; nunca se rompe la página.

**Personalización fina por CSS:** las variables propias del botón son:
- `--fc-boton-bg`
- `--fc-boton-fg`
- `--fc-boton-relleno`
- `--fc-boton-fg-activo`
- `--fc-boton-borde`
- `--fc-boton-t` (interna: duración actual de la transición; no conviene redefinirla)

Se pueden redefinir en un contenedor, y forman parte del contrato público.

## 8. Ejemplos de implementación

**HTML / artefacto (sin build):**
```html
<link rel="stylesheet" href="tokens/estilos.css">
<link rel="stylesheet" href="versiones/14-premium-buttons/0.2.0/estilos.css">
<script type="module" src="versiones/14-premium-buttons/0.2.0/html.js"></script>

<section data-estilo="lujo-editorial">
  <fc-boton variante="solido" icono="flecha" magnetico>Reservar viaje</fc-boton>
  <fc-boton variante="enlace" href="/guia">Leer la guía</fc-boton>
  <fc-boton variante="orbita" icono="reproducir" etiqueta-accesible="Reproducir la película del viaje">Ver la película</fc-boton>
  <fc-boton variante="solido" deshabilitado>Fechas agotadas</fc-boton>
</section>
<script type="module">
  document.querySelector('fc-boton').addEventListener('click', () => abrirReserva());
</script>
```
Para un artefacto de un solo archivo, `standalone/14-premium-buttons.html` muestra el resultado con todo en línea.

**React (Next.js / Astro):**
```tsx
import { Boton } from '@fricode/biblioteca/14-premium-buttons/react'; // → versiones/14-premium-buttons/0.2.0/react.js
import '@fricode/biblioteca/14-premium-buttons/estilos.css';

export function Cta() {
  return (
    <div data-estilo="cinematico-surreal">
      <Boton variante="solido" etiqueta="Iniciar un proyecto" magnetico={0.3} onClick={abrirFormulario} />
      <Boton variante="orbita" etiqueta="Ver nuestro trabajo" href="/trabajo" />
    </div>
  );
}
```
El alias `@fricode/biblioteca` todavía no existe como paquete npm. Hoy se importa por ruta desde `versiones/` (ver "Falta para Etapa 1" en el reporte de entrega).

**Solo el núcleo (markup propio):**
```ts
import { iniciarMagnetico } from './versiones/14-premium-buttons/0.2.0/core.js';
iniciarMagnetico(); // por defecto en document: activa el magnetismo en todo .fc-boton[data-magnetico]
```

## 9. Compatibilidad
| Navegador | Estado | Notas |
|---|---|---|
| Chromium (Chrome, Edge, Brave, Arc) | **Probado** (Playwright 1.63, Chromium 158) | Todas las pruebas de QA |
| Firefox | **No probado** | Según las tablas de compatibilidad, todo lo que usa existe desde Firefox 85 (`:focus-visible`); falta ejecutarlo |
| Safari / WebKit | **No probado** | Según las tablas: `:focus-visible` desde Safari 15.4; `content: attr() / ''` requiere Safari 17.4+; en versiones anteriores la regla con texto alternativo se ignora y se usa la regla previa (`content: attr(data-text)`), así que el roll funciona y el lector de pantalla podría leer la copia. Hay que verificarlo |
| Sin JavaScript | Parcial | `<fc-boton>` no se renderiza sin JS. Para HTML crítico se puede escribir el marcado de `describirBoton` a mano (clases `fc-boton …`): los estados son solo CSS y deberían funcionar sin JS (no probado) |

## 10. Rendimiento (medido en Chromium headless, QA del 2026-12-03, v0.2.0)
- **Peso gzip:**
  - JS core: 2.99 KB
  - JS html: 3.42 KB (incluye core)
  - JS react: 3.62 KB (incluye core; sin React)
  - CSS: 1.39 KB
  - Presupuesto: 4 KB JS y 2 KB CSS.
- **Fluidez:** 60 fps a CPU 1×; ≈ 59–60 fps de mediana a CPU 4× en 3 corridas; 0 long tasks durante 3 s de barrido del puntero sobre 30 botones, incluida la sombra animada.
- **Magnetismo:** un listener pasivo para todos los botones y un rAF que se detiene en reposo. Lee todo y luego escribe; solo escribe `translate`, sin layout.
- **Gama baja y táctil:** con puntero táctil o movimiento reducido, el magnetismo no se activa.

## 11. Accesibilidad
- **Semántica:** `<button>` real o `<a>` real dentro del documento (light DOM), así que formularios, lectores de pantalla y atajos funcionan como en nativo.
- **axe-core (WCAG 2.2 A/AA + buenas prácticas):** 0 violaciones en la demo HTML y en la React. El borde de los controles cumple ≥ 3:1 (`--fc-line-control`).
- **Teclado:** todo alcanzable con Tab, con anillo de foco de 2 px que sigue la forma del control. Los deshabilitados no reciben foco ni clics: `<button disabled>`, y en enlaces `aria-disabled` sin `href`, con los clics bloqueados en ambos adaptadores.
- **Lectores de pantalla:** la copia del roll usa `content: attr(data-text) / ''` (texto alternativo vacío) y los iconos llevan `aria-hidden`. `etiqueta-accesible` sirve para nombres más descriptivos.
- **Movimiento reducido:** las transiciones duran 0.01 ms, no hay escala al presionar, ni elevación, ni magnetismo; el cambio de estado se mantiene.
- **Táctil:** con puntero táctil, los botones miden ≥ 52 px de alto (la órbita, 56 px); todos ≥ 44 × 44 px.

## 12. Estado de verificación
| | |
|---|---|
| Estado declarado | **En revisión visual**, respaldado por la evidencia (prueba *Estado declarado* en ok) |
| QA técnica | Sin fallas. Detalle y números en [`qa/reporte.md`](qa/reporte.md); historial en `qa/historial.jsonl` |
| Evaluación del director | v0.2.0: media 4.00/5 (los 8 criterios aplicables en 4; Reflejos y Refracción N/A). Ver [`evaluacion.json`](evaluacion.json) |
| Aprobación del usuario | v0.1.0: aprobada por chat el 2026-12-03 ("ok continua"), registrada en `evaluacion.json → historial`. **v0.2.0: pendiente** |
| Qué falta para `Verificado` | 1) Tu aprobación visual de v0.2.0. 2) Ejecutar la QA en Firefox y WebKit (no instalados en este entorno) |
