# Pausa · odontología sin prisas (página de ejemplo)

Ejemplo pedido por el usuario el 2026-12-03: «dame un ejemplo de cómo saldría una página de dentistas con esas skills».
No es un cliente real: el nombre «Pausa» es de ejemplo y los textos describen cómo trabaja un consultorio dental en general.
**No hay datos inventados**: ni precios, ni años de experiencia, ni reseñas, ni teléfono. Donde el consultorio real tiene que
poner un dato, la página lo dice («Dato pendiente»). Las fotos son las que mande el usuario a `imagenes/dental/`; mientras no
lleguen, cada hueco dice «Imagen pendiente».

Archivo que se entrega: `dist/pausa-dental.html` (un solo archivo). Construir: `node construir.mjs`. QA: `node qa/run.mjs`.

## Qué aportó cada skill
| Skill | Qué hizo aquí |
|---|---|
| `ui-ux-pro-max` | Consulta `"dental clinic" --design-system`: patrón Hero + prueba social + CTA, estilo «Soft UI Evolution», azul cielo #0EA5E9 y Poppins/Open Sans, checklist de entrega (foco visible, 4.5:1, movimiento reducido, 375–1440 px). Se usó el checklist y la lógica de conversión; la paleta y la tipografía se descartaron por genéricas (ver revisión). |
| `frontend-design` | Plan de tokens, tipografía y layout; revisión del plan contra los clichés antes de programar; un solo elemento audaz. |
| `impeccable` | Crítica y detector antes de entregar: 5 hallazgos corregidos, entre ellos la salida para urgencias (ver `qa/auditoria.md`). |

## Concepto (pasos 1–9 de la metodología)
1. **Negocio y objetivo.** Consultorio dental de barrio que quiere que la gente pida cita por la web. Trabajo principal de la página: que alguien con miedo o con dolor llegue a «pedir cita» en menos de un minuto.
2. **Público.** Adultos de 25–60 que buscan dentista cuando ya les duele algo, papás que buscan para sus hijos y gente que pospone la revisión por miedo. Móvil primero: la mayoría llega desde Google Maps en el teléfono.
3. **Emoción.** Calma. El miedo al dentista es el obstáculo número uno; la página tiene que bajar el pulso, no venderle nada.
4. **Idea central.** «Dinos qué te pasa y te decimos qué va a pasar.» El hero no es una foto de sonrisa perfecta: es una pregunta y cinco respuestas que la gente reconoce («Me duele una muela», «Se me rompió un diente»…). Al elegir una, la página explica en tres frases qué se hace en la primera cita y deja el motivo ya puesto en el formulario.
5. **Paleta.** Esmalte y encía (abajo). Nada de azul hospital.
6. **Tipografía.** Bricolage Grotesque para títulos (cálida, con carácter, eje de ancho para ajustar titulares largos en móvil) y Atkinson Hyperlegible Next para el texto: la diseñó el Braille Institute para personas con baja visión; en un consultorio que atiende a gente mayor, la legibilidad es parte del servicio.
7. **Layout.** Alineado a la izquierda, una idea por pantalla, mucho aire. Huecos de foto con proporción fija para cuando lleguen las imágenes.
8. **Movimiento.** Solo como respuesta: el panel de respuesta del selector cambia con un fundido corto (≤ 220 ms) y los tratamientos se abren con `<details>`. Nada se mueve solo. Con movimiento reducido, nada se anima.
9. **Stack.** HTML + CSS + un JS pequeño, empaquetado en un archivo con Vite (ya instalado en la biblioteca). Componentes de la biblioteca en versiones fijas: 14 Botones 0.2.0, 15 Layouts 0.1.0 y 19 Formularios 0.1.0. No se instala nada nuevo; las fuentes salen de Google Fonts.

## Plan de diseño (frontend-design)
**Color**
| Nombre | Hex | Uso |
|---|---|---|
| Esmalte | `#F5F6F4` | Fondo. Blanco frío-neutro, ni crema ni azul. |
| Porcelana | `#E6EAE8` | Superficies: panel de respuesta, huecos de foto. |
| Tinta | `#132029` | Texto y botones sólidos. |
| Pizarra | `#4A5761` | Texto secundario (7.0:1 sobre esmalte). |
| Encía | `#9E3249` | Único acento: opción elegida, enlaces y foco. 6.9:1 sobre esmalte. |
| Encía clara | `#F2DCE1` | Fondo del panel de la opción elegida. |

**Tipo**: Bricolage Grotesque 500–700 (títulos, opciones del selector) · Atkinson Hyperlegible Next 400/700 (texto, 17–18 px, interlineado 1.6). Escala 1.25 en móvil, 1.333 en escritorio.

**Layout**
```
HERO (escritorio)                              HERO (móvil)
┌───────────────────────────┬──────────────┐   ┌──────────────────┐
│ ¿Qué te trae al dentista? │              │   │ ¿Qué te trae…?   │
│ [Me duele una muela]      │  Imagen      │   │ [Me duele…]      │
│ [Revisión y limpieza]     │  pendiente   │   │ [Revisión…]      │
│ [Se me rompió un diente]  │  (consulto-  │   │ …                │
│ [Mejorar mi sonrisa]      │   rio)       │   │ ┌──────────────┐ │
│ [Es para mi hija o hijo]  │              │   │ │ respuesta    │ │
│ ┌ respuesta + Pedir cita ┐│              │   │ └──────────────┘ │
└───────────────────────────┴──────────────┘   │ Imagen pendiente │
                                               └──────────────────┘
TU PRIMERA CITA  → 4 pasos en secuencia real (aquí sí van números)
TRATAMIENTOS     → lista tipográfica con <details>, no tarjetas
EL CONSULTORIO   → 2 huecos de foto (equipo, sala) + «Opiniones: pendientes de pacientes reales»
PEDIR CITA       → formulario del módulo 19 con el motivo ya elegido
PIE              → dirección, teléfono, horario y cédula profesional: «Dato pendiente»
```
**Principios**: la página contesta antes de vender · un solo elemento audaz (el selector del hero) · todo lo demás callado · cada dato real que falte se ve como pendiente, nunca se inventa.

## Revisión del plan contra lo genérico
- **ui-ux-pro-max propuso azul cielo + Poppins/Open Sans + «Soft UI».** Es exactamente lo que tiene cualquier plantilla dental. Cambio: esmalte, tinta y encía; Bricolage + Atkinson. El rosa encía es del mundo dental y le da calidez humana sin parecer hospital.
- **Propuso un carrusel de testimonios.** Sin pacientes reales, eso sería inventar reseñas. Cambio: la sección existe pero dice que las opiniones están pendientes; cuando el consultorio las tenga (con permiso), se ponen sin carrusel, que además oculta contenido.
- **Hero de foto de sonrisa + titular + botón** era el primer reflejo. Cambio: el hero es una pregunta con respuestas; la foto queda al lado, como apoyo.
- **Numeración 01/02/03 por todas partes**: solo en «Tu primera cita», que sí es una secuencia.
- **Tarjetas iguales con sombra para los tratamientos**: cambiadas por una lista con `<details>`, que además en móvil es más corta.
- **Etiquetas en MAYÚSCULAS encima de cada título y flechas en los botones**: fuera.
- **Revisión cliché 1 (crema + serif + terracota)**: el fondo es frío-neutro y no hay serif; el acento es un rosa frío, no terracota.

## Imágenes que pide (`imagenes/dental/`)
| Archivo | Sección | Qué conviene |
|---|---|---|
| `consultorio` | Hero | El sillón o la sala de tratamiento con luz natural; horizontal o cuadrada. |
| `equipo` | El consultorio | La doctora o el doctor y su equipo, de frente, sin pose de catálogo. |
| `recepcion` | El consultorio | La sala de espera o la recepción. |
