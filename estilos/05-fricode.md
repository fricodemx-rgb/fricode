# 05 · Fricode

> **Referencia:** fricode.com.mx (sitio propio del usuario). Captura pendiente: el entorno de esta sesión no tiene acceso de red a fricode.com.mx. Se agregará en `referencias/05-fricode.jpg` desde una sesión en el entorno `fricode`, que sí lo permite.
> **Fuente de los datos:** la sesión que trabaja el repo de fricode.com.mx los extrajo de su CSS en dos entregas (2026-12-02). La segunda trajo tipografía, radios, sombras, fondos y espaciado exactos, y corrigió la rejilla: es de **72px**, no de 60. Aquí solo se calcularon los contrastes. Lo marcado como *propuesta* es criterio del estudio, no un dato del sitio.

**Sensación:** oscuro, premium, minimalista y tecnológico, tipo Apple. Casi todo es blanco y negro. La luz (halos, haz diagonal y brillo en el titular) hace el trabajo del color.

**Lema de la marca:** "Tu idea, nuestro código".

**Nichos ideales (como estilo para otros clientes):**
- Software y SaaS
- Startups tecnológicas
- Agencias digitales y de desarrollo
- Apps
- Ciberseguridad e IA
- Fintech moderna
- Producto tech B2B

En general, cualquier marca que quiera verse como "producto de Silicon Valley" sin depender de fotografía.

## Paleta
| Token | Valor | Uso | Contraste |
|---|---|---|---|
| `void` | `#020202` | Fondo de página | — |
| `void-soft` | `#0B0B0D` | Fondo de secciones alternas | — |
| `surface` | `#16181D` | Tarjetas | — |
| `surface-high` | `#1B1E24` | Tarjetas elevadas y hover | — |
| `ink` | `#FFFFFF` | Texto principal y botón primario (texto negro encima) | 20.7:1 sobre `void` |
| `muted` | `#9DA0A8` | Texto secundario | 7.9:1 sobre `void`, 6.4:1 sobre `surface-high` |
| `line` | `rgba(255,255,255,.13)` | Divisores | 1.3:1, solo decorativo |
| `card-border` | `rgba(255,255,255,.14)` | Borde de tarjeta | 1.35:1, solo decorativo |
| `edge-light` | `rgba(255,255,255,.07)` | Filo de luz superior en tarjetas y vidrio | — |
| `glass` | `rgba(8,8,8,.32)` + blur | Nav flotante y paneles de vidrio | — |
| `brand-purple` | `#7D2E9C` | Logo `</>` y luz de aurora | **2.7:1: nunca para texto ni como único indicador** |
| `focus-ring` | `#A35BC4` | Anillo de foco (ajuste del estudio, ver abajo) | 4.8:1 sobre `void` |
| `metal` | `#9A9A9A` | Gris metálico del logo | 7.4:1 |

Galería de componentes (fricode.com.mx/estilos): `#030303` fondo, `#101113` superficie, líneas `rgba(255,255,255,.08)`, secundario `#9D9D9D`.

**Ajuste de accesibilidad del estudio:** para bordes de controles (campos, botón fantasma, casillas) se usa un `line-control` con blanco al 40 % (≥ 3:1 sobre `void`). Las líneas del sitio al 13 % no alcanzan el mínimo para un control.

**⚠️ Foco de campos (problema del sitio):** el formulario marca el foco con borde `#7D2E9C` y anillo `rgba(125,46,156,.26)`. Ese morado da 2.7:1 sobre `void`, por debajo del 3:1 que pide WCAG 2.2 para un indicador de foco. **Corrección del estudio:** el token `focus-ring` `#A35BC4` es el mismo morado aclarado. Da 4.8:1 sobre `void`, 4.1:1 sobre `surface` y 3.9:1 sobre `surface-high`. Conviene corregirlo también en fricode.com.mx.

## Tipografía
- Una sola familia: **Inter**, pesos 300–800. El impacto viene del peso, la escala y el tracking muy cerrado, no del color.

| Uso | Tamaño | Peso | Interlineado | Tracking |
|---|---|---|---|---|
| H1 (hero) | `clamp(48px, 8vw, 94px)` · ≤ 700px: `clamp(42px, 13vw, 72px)` · ≤ 480px: `clamp(36px, 11vw, 56px)` | 800 | .95 | −0.06em |
| H2 | `clamp(34px, 6vw, 66px)` | 700 *(propuesta)* | 1 | −0.05em |
| H3 de tarjeta | 34px (móvil 25px) | 700 *(propuesta)* | — | −0.04em |
| H3 de "por qué" | 25px | 700 *(propuesta)* | — | — |
| Entradilla `.large` | `clamp(17px, 2vw, 22px)` en `muted` | 400 | 1.8 | — |
| Botón | — | 600 | — | — |
| Botón del nav | 13.5px | 600 | — | — |
| Botón grande de contacto | — | 700 | — | — |

**Brillo del titular:** texto con degradado a `background-size: 280%` que se desplaza en 9.5s `ease-in-out` (keyframes `lujoBrilloTexto`).

## Radios
| Elemento | Radio |
|---|---|
| Nav y botones | 999px (píldora) |
| Tarjeta de contacto | 44px (móvil 28px) |
| Tarjeta de servicio | 38px |
| Modal | 32px |
| FAQ y tarjeta de reseña | 22px |
| Menú desplegable | 16px (sus opciones 11px) |
| Campos del formulario de reseña | 14px |
| Campos del formulario de proyecto | 12px, fondo `rgba(255,255,255,.04)`, borde `rgba(255,255,255,.12)` |

Los radios grandes (38–44px) en tarjetas son parte de la firma: suavizan el negro y se leen "tipo Apple".

## Sombras y material
- **Tarjeta:** borde `rgba(255,255,255,.14)`, fondo `linear-gradient(180deg, rgba(255,255,255,.05), transparent 44%)`, sombra `inset 0 1px 0 rgba(255,255,255,.07), 0 22px 48px -30px rgba(0,0,0,.9)`. Es luz cenital más una sombra larga y apretada.
- **Botón blanco:** `inset 0 1px 0 rgba(255,255,255,.65), 0 8px 22px -10px rgba(0,0,0,.9)`. Al hover sube `translateY(-2px)` y cambia a `0 16px 34px -12px rgba(0,0,0,.95), 0 0 0 1px rgba(255,255,255,.14)`.
- **Nav:** sin sombra (solo vidrio).
- **Menú desplegable:** fondo `rgba(12,12,14,.97)` y sombra `0 24px 60px -20px rgba(0,0,0,.85)`.

## Composición y componentes
- **Nav flotante en píldora:** 66px de alto, 90 % de ancho (máx. 1220px), vidrio (`glass` + `blur(6px) saturate(150%)`). Botón del nav con relleno de 13px × 26px.
- **Botones:** píldora con relleno de 18px × 36px; el grande de contacto, 20px × 42px. El primario es blanco con texto negro y va junto a un CTA de WhatsApp.
- **Hero:** centrado, con brillo en el titular y un haz de luz diagonal en bucle.
- **Prueba social:** carrusel de logos y reseñas. FAQ en acordeón.
- **Secciones:** en escritorio `min-height: 100vh` y relleno de 150px × 24px. En tableta 52px × 28px (hero 132px 28px 24px); a ≤ 700px 120px × 20px; a ≤ 480px 100px × 16px. El aire es parte del estilo.

## Fondos
| Capa | Valores |
|---|---|
| Rejilla técnica (`malla`) | Celda de **72px** (48px a ≤ 640px), líneas `rgba(255,255,255,.055)`, máscara radial y desplazamiento lento de 34s |
| Halo base | `min(1080px, 90%)` de ancho, proporción 2.4/1, `blur(40px)`, respira en 14s |
| Línea de luz | 1px × `min(680px, 72%)`, 14s |
| Haz diagonal (`.haz`) | 13s `cubic-bezier(.5,0,.2,1)`, keyframes `lujoHaz` |

## Motion
| Uso | Curva | Duración |
|---|---|---|
| Curva base | `cubic-bezier(.4,0,.2,1)` | — |
| Microinteracciones | `cubic-bezier(.22,.9,.3,1)` | `.32s` |
| Brillo al pasar por el botón (`linear-gradient(105deg, …)`) | `cubic-bezier(.22,.9,.3,1)` | `.7s` |
| Entradas | — | `.5–.9s` |
| Brillo del titular | `ease-in-out` | `9.5s` |
| Haz de luz | `cubic-bezier(.5,0,.2,1)` | `13s` |
| Halo y línea (respiración) | — | `14s` |
| Rejilla | — | `34s` |

También hay revelado al hacer scroll. **Con `prefers-reduced-motion`** se detiene todo el movimiento y el haz se oculta.

## Cómo elevarlo (dirección creativa)
1. **El riesgo es parecer plantilla SaaS oscura.** Lo que lo aleja de eso son la **luz** (haz y brillo, que son su firma) y la **escala tipográfica**. Más tarjetas o más degradados no ayudan.
2. **Morado solo como luz.** Una aurora `brand-purple` detrás del hero o en el footer, a baja opacidad, une la interfaz con el logo sin bajar el contraste. Nunca botones morados.
3. **Trabajo real como protagonista:** capturas de proyectos reales en marcos de dispositivo, sobre `surface`. El estilo es sobrio para que el trabajo luzca.
4. **Un solo blanco sólido por vista:** el CTA primario. Todo lo demás, contorno o vidrio.
5. **Vidrio con mesura:** el nav y, como mucho, un panel. Si todo es vidrio, nada lo es.

## Diferencia con Cinemático Surreal
Los dos son oscuros, pero:
- **Cinemático:** lo lleva la **imagen**. Usa Outfit ligero, cero radios y casi nada de interfaz.
- **Fricode:** lo lleva la **interfaz y la luz**. Usa Inter pesado, píldoras, vidrio y rejilla técnica.

Para tecnología, Fricode encaja cuando se vende software o servicio, y Cinemático cuando se vende una visión o un portafolio.

## Combina bien con
- **Cinemático Surreal** (secundario): un hero con escena 3D o render para producto de IA; el resto en Fricode.
- **Aventura Bento** (secundario): rejilla bento para mostrar funciones de una app, con la paleta y tipografía Fricode.

## Componentes disponibles
La galería de fricode.com.mx/estilos tiene 170 variantes en 17 categorías. Ver `biblioteca/catalogo-fricode.md`: no son estilos, son componentes que se portan a la biblioteca.
