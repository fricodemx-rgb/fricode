# Biblioteca Premium Frontend

Componentes reutilizables y verificados para los proyectos de Fricode. Se construye por etapas, con código real y pruebas reales.

> **Estado actual: Etapa 1 en curso.** La Etapa 0 (cimientos) quedó aprobada por chat el 2026-12-03. Hay **cinco** componentes. Cuatro en estado **En revisión visual**: `14 Premium Buttons v0.2.0`, `15 Responsive Layouts v0.1.0`, `16 Background Effects v0.1.0` (la parte CSS; la de WebGL es de la Etapa 5) y `19 Forms v0.1.0`; su apariencia ya tiene tu aprobación por chat y les faltan Firefox y WebKit. `02 Glassmorphism v0.1.1` está en **Borrador**: espera las imágenes de cada giro que vas a mandar (`imagenes/README.md`), porque el estudio ya no genera ilustraciones. No hay ningún componente `Verificado` todavía. El estado real de cada módulo vive en su `modulo.json` y lo comprueba la QA.

---

## 1. Arquitectura: un núcleo, varios adaptadores

Nuestros entregables viven en dos mundos: **artefactos de un solo archivo** (HTML sin paso de build) y **proyectos de producción** (Next.js / Astro con React y TypeScript). Para no mantener dos implementaciones, todo lo que define a un componente vive **una sola vez** en su núcleo:

```
                  ┌──────────────── núcleo (core/) ────────────────┐
                  │ PROPIEDADES   esquema público de props          │
                  │ normalizarProps  validación + valores por defecto│
                  │ describirX    anatomía única → árbol VNodo      │
                  │ x.css         estilos (solo variables --fc-*)   │
                  │ comportamiento (p. ej. magnetismo), sin framework│
                  └───────────────┬───────────────────┬─────────────┘
                                  │                   │
             nucleo/vnodo.ts aDOM()│                   │aReact() nucleo/react.ts
                                  ▼                   ▼
                  html/  <fc-boton> (Web Component,    react/  <Boton> (componente
                         light DOM)                           React 19)
                                  │                   │
                                  ▼                   ▼
                  standalone/*.html (artefactos)     Next.js / Astro
```

- **Un solo marcado:** `describirBoton()` devuelve un árbol neutro (`VNodo`). El adaptador HTML lo convierte en DOM y el de React en elementos React. La prueba **Paridad HTML / React** verifica que ambos producen el mismo marcado y los mismos píxeles.
- **Un solo esquema:** `PROPIEDADES` alimenta la validación, los atributos del elemento HTML, la documentación y el contrato de versión.
- **Un solo CSS**, que solo lee variables semánticas `--fc-*`. El mismo componente adopta cualquier estilo de la biblioteca con `data-estilo="lujo-editorial"` (o el que sea) en un ancestro.
- **Los adaptadores son delgados:** ~0.4 KB (HTML) y ~0.6 KB (React) gzip encima del núcleo. React es dependencia externa (`peer`) y nunca se empaqueta.

## 2. Estructura

```
biblioteca/
├── README.md                 ← este archivo: arquitectura, procesos y catálogo
├── PLANTILLA-MODULO.md       ← plantilla obligatoria de documentación (12 campos)
├── package.json              ← scripts (ver §8)
├── vite.config.ts            ← Lab + todas las páginas .html de cada módulo
├── tsconfig.json             ← TypeScript estricto
├── index.html · lab/         ← el Lab: galería con estado, versión y QA de cada módulo
├── nucleo/                   ← infraestructura compartida por todos los módulos
│   ├── vnodo.ts              ←   árbol neutro + aDOM()
│   ├── react.ts              ←   aReact()
│   └── registro.ts           ←   registro de errores en tiempo de ejecución
├── tokens/
│   ├── fuentes/*.json        ← tokens de cada sistema de diseño (copiados de los artefactos)
│   ├── semantica.json        ← roles --fc-* y su valor en cada estilo
│   └── estilos.css           ← GENERADO: un bloque [data-estilo="…"] por estilo
├── modulos/
│   ├── 02-glassmorphism/
│   ├── 15-responsive-layouts/
│   ├── 16-background-effects/
│   ├── 19-forms/
│   └── 14-premium-buttons/   (todos los módulos tienen esta estructura)
│       ├── modulo.json       ← id, versión, ESTADO declarado, presupuestos y páginas de QA
│       ├── README.md         ← documentación (12 campos)
│       ├── CHANGELOG.md      ← historial de versiones
│       ├── api.json          ← contrato público registrado (lo que un proyecto puede usar)
│       ├── evaluacion.json   ← evaluación visual: director + aprobación del usuario
│       ├── core/ html/ react/
│       ├── demo.html · demo-react.html · revision.html · demo/
│       └── qa/               ← resultado.json, reporte.md, historial.jsonl, capturas/, referencia/, revision/
│                               y, si el tipo de componente lo pide, pruebas.mjs (pruebas propias del módulo)
├── qa/
│   ├── run.mjs               ← pipeline de QA (Playwright + axe-core + pixelmatch)
│   └── rubrica.json          ← rúbrica de evaluación visual (10 criterios)
├── scripts/
│   ├── tokens.mjs            ← genera tokens/estilos.css
│   ├── empaquetar.mjs        ← dist-core/ (paquete) + standalone/ (archivo único)
│   ├── contrato.mjs          ← extrae y compara el contrato público
│   ├── publicar.mjs          ← publica una versión inmutable en versiones/
│   ├── semver.mjs · estados.mjs
│   └── pruebas-infraestructura.test.mjs   ← pruebas unitarias del versionado y los estados
└── versiones/<modulo>/<versión>/   ← versiones publicadas, INMUTABLES (lo que consumen los proyectos)
```

## 3. Sistema de estados

Un módulo **declara** su estado en `modulo.json`. La QA **comprueba** que la evidencia lo respalda (prueba *Estado declarado*). Si un módulo declara más de lo que demuestra, la QA falla e indica el estado máximo que sí está respaldado.

| Estado | Requisitos comprobados automáticamente |
|---|---|
| `Pendiente` | Planificado, sin código. |
| `Borrador` | Existe `core/index.ts` y compila. |
| `En revisión visual` | QA técnica **sin fallas** (solo se toleran *no ejecutado* en Navegadores y *pendiente* en la línea base visual), contrato al día y evaluación visual del director registrada **para esta versión**. |
| `Verificado` | **Todas** las pruebas en `ok`, incluidos Firefox y WebKit, y evaluación visual **aprobada por el usuario** con todos los criterios ≥ 4 (o N/A justificado). |
| `En producción` | Verificado + al menos un proyecto real en `modulo.json → produccion`. |
| `Deprecado` | Motivo y reemplazo declarados; la versión sigue publicada para no romper a nadie. |

## 4. Versionado (biblioteca evolutiva)

- Cada módulo tiene su propia versión [SemVer](https://semver.org/lang/es/) en `modulo.json` y su `CHANGELOG.md`.
- **Regla**, igual que el `^` de npm:

  | Tipo de cambio | Versión ≥ 1.0 | Versión 0.x |
  |---|---|---|
  | Incompatible (se quita o cambia algo del contrato) | major | minor |
  | Adición compatible (variante, prop, clase o export nuevos) | minor | patch |
  | Solo visual o documentación | patch | patch |

- **Contrato público (`api.json`):** se extrae del **paquete construido** (no del código fuente). Incluye las exportaciones de cada entrada, el esquema de propiedades, el elemento HTML y sus atributos, las clases CSS, las variables `--fc-*` que consume y las variables propias personalizables. La QA compara el contrato actual con el registrado. Si cambió sin el salto de versión exigido o sin entrada en el CHANGELOG, **falla**.
- **Versiones inmutables:** `npm run publicar -- 14` copia el paquete a `versiones/14-premium-buttons/<versión>/`, con un manifiesto (estado, resultado de QA y hash SHA-256 de cada archivo). Una versión publicada no se puede sobrescribir. Un proyecto fija una versión exacta y las mejoras llegan como versiones nuevas, nunca bajo sus pies.

## 5. Calidad visual: no basta con pasar las pruebas

La QA técnica no aprueba un componente por sí sola. Son tres capas:

1. **Mediciones automáticas de estados:** la QA recorre el banco de revisión con interacciones reales (ratón, presión, teclado) y **mide** que cada estado se vea. Hover y foco deben cambiar ≥ 2 % del área del botón, la presión debe cambiar la imagen, el deshabilitado debe distinguirse del reposo y **no** responder al hover (0 píxeles).
2. **Hoja de revisión por estilo** (`qa/revision/<estilo>.png`): matriz variante × estado (reposo, hover, activo, foco, deshabilitado, deshabilitado + hover) y una **tira de animación**. La tira congela las animaciones en fracciones exactas de su duración mediante la Web Animations API, para juzgar la suavidad frame a frame.
3. **Evaluación con rúbrica** (`qa/rubrica.json`, guardada en `evaluacion.json`), con 10 criterios de 1 a 5:
   - Fidelidad visual
   - Iluminación
   - Profundidad
   - Reflejos
   - Refracción
   - Suavidad de animaciones
   - Consistencia tipográfica
   - Composición
   - Responsive
   - UX

   N/A solo si el componente no usa ese recurso, y con la razón escrita. El director califica con evidencia citada: un criterio < 3 reprueba. Para `Verificado` hacen falta todos los criterios ≥ 4 **y la aprobación explícita del usuario**.

## 6. Pipeline de QA

`npm run qa` construye todo y ejecuta, por módulo:

| Prueba | Criterio para pasar |
|---|---|
| Consola limpia | 0 errores/warnings/peticiones fallidas en demo HTML, demo React y banco de revisión; también se lee `window.__fcErrores` |
| Registro de errores | Autoprueba: un error y una promesa rechazada provocados quedan registrados y el panel aparece |
| Visual (4 anchos) | 390/768/1280/1920 px contra la referencia de regresión: ≤ 0.1 % de píxeles distintos |
| Sin scroll horizontal | En los 4 anchos, demo HTML y React |
| Accesibilidad (axe) | WCAG 2.2 A/AA + buenas prácticas: 0 violaciones serias o críticas |
| Teclado y foco visible | Todo alcanzable con Tab y con foco visible; los deshabilitados no reciben foco |
| Objetivos táctiles | Emulación móvil táctil: todo control habilitado ≥ 44 × 44 px |
| Estados interactivos | Ver §5.1; genera las hojas de revisión |
| Movimiento reducido | Nada se desplaza con el puntero; duración máxima ≤ 200 ms |
| Rendimiento | CPU 1× y 3 corridas a CPU 4×: mediana ≥ 55 fps y long tasks en ≤ 1 de 3 corridas |
| Paridad HTML / React | Mismo marcado y 0 % de diferencia de píxeles |
| Peso | JS por entrada (incluido el núcleo) y CSS, gzip, dentro del presupuesto de `modulo.json` |
| Archivo único | El standalone abre desde `file://`, sin archivos locales y con consola limpia |
| Contrato público | Ver §4 |
| Navegadores | Chromium, Firefox y WebKit; si un navegador no está instalado: **no ejecutado** |
| Evaluación visual | Ver §5.3 |
| Estado declarado | Ver §3 |

**Reglas de honestidad:** lo que no se pudo ejecutar se reporta *no ejecutado*, y lo que espera una decisión humana, *pendiente*. Nunca se reporta como *ok*. Cada ejecución añade una línea a `qa/historial.jsonl`. La propia QA tiene **controles negativos**: un módulo roto a propósito (8 de 10 pruebas de la versión original fallaron como se esperaba), las pruebas unitarias del versionado y los estados, y la autoprueba del registro de errores.

**Línea base visual ≠ aprobación estética.** `npm run qa:aprobar` fija las capturas actuales como referencia de **regresión** (detecta cambios no intencionales). La aprobación estética es tuya y queda en `evaluacion.json → usuario`.

## 7. Los 20 módulos

| # | Módulo | Etapa | Estado |
|---|---|---|---|
| 01 | Liquid Glass Effects | 3 | Pendiente |
| 02 | [Glassmorphism](modulos/02-glassmorphism/README.md) (vidrio claro y oscuro con contraste garantizado sobre cualquier fondo; tokens redefinidos por dentro) | 1 | **Borrador · v0.1.1** (faltan tus imágenes) |
| 03 | Neumorphism Components | 1 | Pendiente |
| 04 | GSAP Animations (núcleo de timelines) | 2 | Pendiente |
| 05 | Scroll Interactions | 2 | Pendiente |
| 06 | Typography Animations | 2 | Pendiente |
| 07 | Cursor Effects | 2 | Pendiente |
| 08 | Page Transitions | 4 | Pendiente |
| 09 | Three.js Experiences | 5 | Pendiente |
| 10 | WebGL Shaders | 5 | Pendiente |
| 11 | Premium Navigation | 2 | Pendiente |
| 12 | Hero Sections | 2 | Pendiente |
| 13 | Interactive Cards | 2 | Pendiente |
| 14 | [Premium Buttons](modulos/14-premium-buttons/README.md) | 0 → 1 | **En revisión visual · v0.2.0** (apariencia aprobada por ti; faltan Firefox y WebKit) |
| 15 | [Responsive Layouts](modulos/15-responsive-layouts/README.md) | 1 | **En revisión visual · v0.1.0** (apariencia aprobada por ti; faltan Firefox y WebKit) |
| 16 | [Background Effects](modulos/16-background-effects/README.md) | 1 (CSS) / 5 (WebGL) | **CSS: En revisión visual · v0.1.0** (apariencia aprobada por ti; faltan Firefox y WebKit) · WebGL: Pendiente |
| 17 | Dashboard Components | 6 | Pendiente |
| 18 | Luxury UI Components | 3 | Pendiente |
| 19 | [Forms](modulos/19-forms/README.md) (campos, validación, píldoras, interruptor; código en casillas, deslizador, archivos y pasos en versiones siguientes) | 1 | **En revisión visual · v0.1.0** |
| 20 | Galleries (rejillas, carruseles, antes/después) · añadido el 2026-12-03 | 2 | Pendiente |

## 8. Uso diario

```bash
cd biblioteca
npm install
npm run dev              # Lab en vivo (http://localhost:5173)
npm run build            # tokens + typecheck + build del Lab + paquetes y standalone
npm run qa -- 14         # QA completa del módulo 14 (o sin filtro: todos)
npm run qa:aprobar -- 14 # fija la referencia de regresión visual (tras revisar las capturas)
npm run contrato -- 14   # registra el contrato público si el salto de versión es correcto
npm run publicar -- 14   # publica la versión actual en versiones/ (inmutable)
npm run test:infra       # pruebas unitarias de versionado y estados
```

**Flujo para cambiar un componente:**
1. Edita.
2. Sube la versión en `modulo.json` y añade la entrada en `CHANGELOG.md`.
3. Ejecuta `npm run build` y `npm run contrato`.
4. Ejecuta `npm run qa`.
5. Revisa las hojas de `qa/revision/` y actualiza `evaluacion.json`.
6. Si el cambio visual es intencional, ejecuta `qa:aprobar`.
7. Ejecuta `publicar`.

## 9. Roadmap por etapas

Cada etapa termina con una **página piloto** que combina sus módulos, para probar que funcionan juntos y no solo aislados.

| Etapa | Objetivo | Módulos | Aprendizaje y técnica clave | Piloto |
|---|---|---|---|---|
| **0. Cimientos** ✔ aprobada (2026-12-03) | Infraestructura | Lab, tokens, núcleo + adaptadores, QA, versionado, estados, evaluación visual · primer componente: 14 Buttons | Vite + TS, Playwright, axe-core, medición de fps, Web Animations API | El Lab funcionando con el botón premium |
| **1. Fundamentos sin dependencias** · en curso | Dominar CSS moderno | 14 Buttons (cierre) · 16 Backgrounds (CSS) · 15 Layouts · 19 Forms · 02 Glassmorphism · 03 Neumorphism | `clamp()`, container queries, scroll-driven animations, `@property`, grano con SVG | Landing estática premium |
| **2. Motion** | Coreografía con GSAP | 04 GSAP · 05 Scroll · 06 Typography · 07 Cursor · 11 Navigation · 12 Hero · 13 Cards · 20 Galleries | Timelines, ScrollTrigger, SplitText, Lenis, magnetismo | Página narrativa con scroll storytelling |
| **3. Materiales ópticos** | Cristal real | 01 Liquid Glass · 18 Luxury UI | `feDisplacementMap`, mapas de desplazamiento, especulares, fallbacks | Rediseño de **Tours Salinas** (Lujo Editorial + buscador de Liquid Glass) |
| **4. Transiciones** | Navegación cinematográfica | 08 Page Transitions | View Transitions API, layout animations de Motion | Mini portafolio multipágina |
| **5. WebGL y 3D** | Creative coding | 10 Shaders · 09 Three.js · 16 Backgrounds (WebGL) | GLSL, OGL vs. Three.js, R3F, carga diferida, limpieza de recursos | Hero inmersivo (Cinemático Surreal) |
| **6. Producto** | Interfaces de datos premium | 17 Dashboard | Grids densos, visualización, estados | Panel de administración de reservas |

**Por qué este orden:** primero lo que no pesa (CSS), después lo que más usan tus nichos (motion para turismo y servicios), y al final lo más caro y especializado (WebGL).
