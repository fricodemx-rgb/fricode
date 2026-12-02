# Biblioteca Premium Frontend

Componentes reutilizables y verificados para los proyectos de Fricode. Se construye por etapas, con código real y pruebas reales.

> **Estado actual: plan aprobado pendiente. Todavía no hay ningún componente construido.** Cada módulo se marca aquí cuando existe y pasa QA.

---

## 1. Decisión de arquitectura: núcleo agnóstico + adaptadores

Nuestros entregables viven en dos mundos:

1. **Artefactos de un solo archivo** (como las páginas ya publicadas: Tours Salinas, Cuenca CDMX): HTML con librerías por CDN y sin paso de build.
2. **Proyectos de producción**: Next.js o Astro con React, TypeScript y Tailwind.

Por eso cada componente se escribe como un **núcleo agnóstico** (CSS + TypeScript sin framework) y luego se envuelve:

```
núcleo (CSS + TS vanilla)  ──►  demo.html  (standalone, CDN: listo para artefactos)
                           └─►  React     (wrapper fino: listo para Next/Astro)
```

Así un mismo efecto, por ejemplo el Liquid Glass, sirve en ambos mundos sin escribirse dos veces.

## 2. Estructura

```
biblioteca/
├── README.md                ← este archivo: catálogo + estado
├── PLANTILLA-MODULO.md      ← plantilla obligatoria de documentación
├── tokens/                  ← puente con los sistemas de diseño (CSS vars por estilo)
├── modulos/
│   └── 01-liquid-glass/
│       ├── README.md        ← documentación según la plantilla
│       ├── core/            ← liquid-glass.css + liquid-glass.ts (sin framework)
│       ├── react/           ← LiquidGlassPanel.tsx, LiquidGlassButton.tsx…
│       ├── demo.html        ← demo standalone con variantes
│       └── qa/              ← capturas de referencia + reporte de QA
├── lab/                     ← app Vite + TS: galería, comparador y playground
└── tests/                   ← Playwright: visual, consola, accesibilidad, motion, rendimiento
```

## 3. Los 18 módulos

| # | Módulo | Etapa | Estado |
|---|---|---|---|
| 01 | Liquid Glass Effects | 3 | Pendiente |
| 02 | Glassmorphism Components | 1 | Pendiente |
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
| 14 | Premium Buttons | 1 | Pendiente |
| 15 | Responsive Layouts | 1 | Pendiente |
| 16 | Background Effects | 1 (CSS) / 5 (WebGL) | Pendiente |
| 17 | Dashboard Components | 6 | Pendiente |
| 18 | Luxury UI Components | 3 | Pendiente |

**Estados posibles:** `Pendiente` → `Borrador` (existe código, sin QA completo) → `Verificado` (pasó todo el pipeline de QA) → `En producción` (usado en un proyecto real, con enlace).

## 4. Qué contiene cada módulo (plantilla obligatoria)

Cada `modulos/NN-nombre/README.md` sigue `PLANTILLA-MODULO.md`:

1. **Qué es y cuándo usarlo** (y cuándo no).
2. **Explicación técnica**: cómo funciona por dentro.
3. **Tecnologías y dependencias**, cada una justificada.
4. **Código funcional**: rutas a `core/`, `react/` y `demo.html`.
5. **Ejemplo visual**: captura de cada variante en escritorio y móvil.
6. **Variantes**, por ejemplo: sutil, estándar, dramático.
7. **Configuración**: props o variables CSS con valores por defecto.
8. **Responsive**: qué cambia en táctil y en pantallas pequeñas.
9. **Rendimiento**: costo medido, presupuesto y degradación en gama baja.
10. **Accesibilidad**: contraste, foco, teclado, `prefers-reduced-motion`.
11. **Soporte de navegadores y fallback.**
12. **Reporte de QA**: fecha, resultados y pendientes.

## 5. Cómo probamos, comparamos y reutilizamos

### Probar: pipeline de QA (automatizado con Playwright)
Todo componente debe pasar esto antes de marcarse como `Verificado`:

| Prueba | Cómo | Criterio para pasar |
|---|---|---|
| Consola limpia | Cargar la demo y capturar errores y warnings | 0 errores |
| Visual | Capturas a 390, 768, 1280 y 1920 px, comparadas contra la referencia aprobada | Sin diferencias no intencionales |
| Accesibilidad | axe-core + navegación por teclado + contraste | 0 violaciones serias; foco visible |
| Reduced motion | Emular `prefers-reduced-motion: reduce` | La animación se reduce a fade o se desactiva |
| Rendimiento | Medir frames con rAF durante la animación, con CPU throttling 4× | ≥ 55 fps en escritorio; sin long tasks > 50 ms |
| Peso | Tamaño de JS y CSS (gzip) del componente y sus dependencias | Dentro del presupuesto del módulo |
| Navegadores | Chromium, Firefox y WebKit (los tres los trae Playwright) | Funciona, o el fallback se ve digno |

Las pruebas se ejecutan aquí, en la sesión, y los resultados se escriben en `qa/`. Nada se reporta como probado sin esa evidencia.

### Comparar: el Lab
`biblioteca/lab/` es una galería local donde cada módulo muestra sus variantes **lado a lado**, con controles en vivo y una ficha de calificación:

| Criterio | 1–5 |
|---|---|
| Impacto visual (¿se siente caro?) | |
| Claridad (¿ayuda o distrae?) | |
| Rendimiento | |
| Accesibilidad | |
| Facilidad de reutilizar | |

Cuando haya dos implementaciones del mismo efecto (por ejemplo, Liquid Glass con SVG vs. con WebGL), se comparan con datos y nos quedamos con la ganadora para cada caso de uso.

### Reutilizar
- Los componentes leen **tokens** (variables CSS) en vez de colores fijos, así que el mismo botón se ve "Lujo Editorial" o "Cinemático Surreal" según el sistema de diseño.
- El catálogo de este README es la fuente de verdad: al iniciar un proyecto, el arquitecto revisa qué módulos `Verificados` cubren la necesidad antes de escribir algo nuevo.
- Cada mejora hecha durante un proyecto real regresa a la biblioteca (con su QA).

## 6. Roadmap por etapas

Cada etapa termina con una **página piloto** que combina sus módulos: así probamos que funcionan juntos y no solo aislados.

| Etapa | Objetivo | Módulos | Aprendizaje y técnica clave | Piloto |
|---|---|---|---|---|
| **0. Cimientos** | Infraestructura | Lab, tokens, plantilla, pipeline de QA | Vite + TS, Playwright, axe-core, medición de fps | El Lab funcionando con un componente de prueba |
| **1. Fundamentos sin dependencias** | Dominar CSS moderno | 14 Buttons · 02 Glassmorphism · 03 Neumorphism · 15 Layouts · 16 Backgrounds (CSS) | `clamp()`, container queries, scroll-driven animations, `@property`, grano con SVG | Landing estática premium |
| **2. Motion** | Coreografía con GSAP | 04 GSAP · 05 Scroll · 06 Typography · 07 Cursor · 11 Navigation · 12 Hero · 13 Cards | Timelines, ScrollTrigger, SplitText, Lenis, magnetismo | Página narrativa con scroll storytelling |
| **3. Materiales ópticos** | Cristal real | 01 Liquid Glass · 18 Luxury UI | `feDisplacementMap`, mapas de desplazamiento, especulares, fallbacks | Rediseño de **Tours Salinas** (Lujo Editorial + buscador de Liquid Glass) |
| **4. Transiciones** | Navegación cinematográfica | 08 Page Transitions | View Transitions API, layout animations de Motion | Mini portafolio multipágina |
| **5. WebGL y 3D** | Creative coding | 10 Shaders · 09 Three.js · 16 Backgrounds (WebGL) | GLSL, OGL vs. Three.js, R3F, carga diferida, limpieza de recursos | Hero inmersivo (Cinemático Surreal) |
| **6. Producto** | Interfaces de datos premium | 17 Dashboard | Grids densos, visualización, estados | Panel de administración de reservas |

**Por qué este orden:** primero lo que no pesa (CSS), después lo que más usan tus nichos (motion para turismo y servicios), y al final lo más caro y especializado (WebGL). El Liquid Glass va en la etapa 3 y no en la 1 porque necesita las bases de la 1 y 2 para hacerse bien y tener un fallback digno.
