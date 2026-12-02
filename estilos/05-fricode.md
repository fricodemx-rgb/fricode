# 05 · Fricode

> **Referencia:** fricode.com.mx (sitio propio del usuario). Captura pendiente: el entorno de esta sesión no tiene acceso de red a fricode.com.mx. Se agregará en `referencias/05-fricode.jpg` desde una sesión en el entorno `fricode`, que sí lo permite.
> **Fuente de los datos:** la sesión que trabaja el repo de fricode.com.mx los extrajo de su CSS (2026-12-02). Aquí solo se calcularon los contrastes. Los tamaños tipográficos exactos y el radio de tarjetas no se reportaron: lo marcado como *propuesta* es criterio del estudio, no un dato del sitio.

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
| `metal` | `#9A9A9A` | Gris metálico del logo | 7.4:1 |

Galería de componentes (fricode.com.mx/estilos): `#030303` fondo, `#101113` superficie, líneas `rgba(255,255,255,.08)`, secundario `#9D9D9D`.

**Ajuste de accesibilidad del estudio:** para bordes de controles (campos, botón fantasma, casillas) se usa un `line-control` con blanco al 40 % (≥ 3:1 sobre `void`). Las líneas del sitio al 13 % no alcanzan el mínimo para un control.

## Tipografía
- Una sola familia: **Inter**, pesos 300–800.
- Display en peso **800** con tracking ≈ **−0.04em**. El impacto viene del peso y la escala, no del color.
- Escala (*propuesta* del estudio, sin confirmar con el sitio):

  | Uso | Tamaño | Peso | Interlineado |
  |---|---|---|---|
  | Display | `clamp(44px, 7vw, 96px)` | 800 | 1.0 |
  | H2 | `clamp(32px, 4vw, 56px)` | 700 | — |
  | Cuerpo | 17px | 400 | 1.6 |
  | Etiquetas | 13px | 500 | tracking 0.02em |

## Composición y componentes
- **Nav flotante en píldora:** 66px de alto, 90 % de ancho (máx. 1220px), radio 999px, vidrio (`glass` + `blur(6px) saturate(150%)`).
- **Botones:** píldora (radio 999px). El primario es blanco con texto negro y lleva un CTA de WhatsApp.
- **Hero:** centrado, con brillo que recorre el titular y un haz de luz diagonal en bucle (13s).
- **Fondo técnico:** rejilla tenue de 60px con máscara radial y halos blancos al 3–5 %.
- **Prueba social:** carrusel de logos y reseñas. FAQ en acordeón.
- **Aire:** mucho.
- **Pendiente de confirmar:** radio de tarjetas y sombras.

## Motion
| Uso | Curva | Duración |
|---|---|---|
| Curva base | `cubic-bezier(.4,0,.2,1)` | — |
| Microinteracciones | `cubic-bezier(.22,.9,.3,1)` | `.32s` |
| Entradas | — | `.5–.9s` |
| Haz de luz (bucle) | — | `13s` |

También hay revelado al hacer scroll.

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
