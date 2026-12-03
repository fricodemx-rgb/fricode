# 19 · Forms

> **Versión:** 0.1.0 · **Estado:** En revisión visual (ver §12) · **Contrato:** [`api.json`](api.json) · **Cambios:** [`CHANGELOG.md`](CHANGELOG.md) · **QA:** [`qa/reporte.md`](qa/reporte.md)

## 1. Nombre
**Formularios**: cuatro piezas.

| Pieza | HTML | React | Núcleo |
|---|---|---|---|
| Formulario | `<fc-formulario>` | `<Formulario>` | `describirFormulario()` + `conectarFormulario()` |
| Campo | `<fc-campo>` | `<Campo>` | `describirCampo()` |
| Opciones (píldoras) | `<fc-opciones>` | `<Opciones>` | `describirOpciones()` |
| Interruptor | `<fc-interruptor>` | `<Interruptor>` | `describirInterruptor()` |

## 2. Descripción
**Concepto: un formulario que conversa en voz baja.** Es el punto donde una landing se convierte en venta (reserva, cotización, contacto) y donde más se pierde: etiquetas que desaparecen, errores en rojo antes de terminar de escribir, mensajes del navegador en inglés. Aquí:

- La **etiqueta siempre se ve** (también en la variante flotante: sube, nunca desaparece). Los opcionales se marcan con la palabra «opcional», no con asteriscos en los obligatorios.
- **Premia pronto, corrige tarde:** mientras escribes no se marca nada; el aviso aparece al salir de un campo que editaste, con texto e icono (no solo color), y se va en vivo en cuanto lo corriges. Pasar por un obligatorio sin escribir no lo marca: eso se avisa al enviar.
- Al **enviar con errores** no se envía, el foco va al primero y una línea de estado dice cuántos y cuáles («Revisa 3 campos: Nombre, Actividades y Tu nivel.»).
- **Controles nativos** (input, select, textarea, radio, checkbox): el autocompletado, el teclado del móvil, FormData y los lectores de pantalla funcionan sin trucos.

**Variantes de campo:** `contorno` (el contorno se ilumina al enfocar), `subrayado` (una línea fina que se recolorea y una gruesa que se dibuja desde el centro; editorial) y `flotante` (la etiqueta vive dentro de la caja; compacto).

**Recomendación del estudio:** `contorno` por defecto; `subrayado` para estilos editoriales (Lujo, Cinemático); `flotante` solo cuando el espacio manda (buscadores, formularios cortos), porque la etiqueta elevada mide 12 px.

**Cuándo usarlo:** reservas, cotizaciones, contacto, registro, filtros de búsqueda con pocos campos.
**Cuándo NO (todavía):**
- Código en casillas (OTP), deslizador con burbuja, arrastrar archivos y formularios por pasos: están en el catálogo y llegan en versiones siguientes.
- Selección de fechas con calendario propio: se usa el selector nativo del navegador.
- Formularios que deben enviar sin recargar: el módulo no envía nada; tu `onSubmit` (React) o tu listener `submit` (HTML) lo hace, y solo se llama con el formulario válido.

## 3. Tecnologías
| Tecnología | Para qué |
|---|---|
| HTML nativo (`form`, `input`, `select`, `textarea`, `fieldset`/`legend`) | Semántica, autocompletado, teclado móvil, FormData |
| Constraint Validation API | Saber qué falla (`validity`) sin reescribir reglas; mensajes propios en español |
| CSS `:has()`, `:focus-within`, `:placeholder-shown` | Etiqueta flotante, píldora elegida y foco sin JS |
| Filas de rejilla `0fr → 1fr` | Desplegar el aviso de error con altura real, sin medir en JS |
| Máscaras SVG en CSS | Flecha de la lista, icono de error, «+»/«✓» de las píldoras, en el color del texto |
| `color-mix()` | Hover y halo del foco derivados de los tokens del estilo |

## 4. Dependencias
**Ninguna.** Ni de validación (la del navegador basta) ni de UI. React es dependencia del adaptador React (externa, no se incluye).

Variables que consume: `--fc-ink`, `--fc-muted`, `--fc-line-control`, `--fc-campo`, `--fc-radius-campo`, `--fc-radius-control`, `--fc-error`, `--fc-foco`, `--fc-strong`, `--fc-on-strong`, `--fc-font-text`, `--fc-dur`, `--fc-ease`. Las cuatro nuevas (`campo`, `radius-campo`, `error`, `foco`) se definieron para los 5 estilos en `tokens/semantica.json`:

| Estilo | `campo` | `radius-campo` | `error` (vs ground / surface) | `foco` (vs ground / surface) |
|---|---|---|---|---|
| Corporativo Azul | blanco (card) | 4 px | #B42318 · 5.84 / 6.57 | steel-strong · 4.77 / 5.37 |
| Lujo Editorial | blanco al 72 % | 14 px | #A1341C · 6.02 / 6.95 | bronze · 5.08 / 5.86 |
| Aventura Bento | cloud | 16 px | #C0261B · 5.94 / 5.35 | accent · 5.17 / 4.66 |
| Cinemático Surreal | perla al 4 % | 0 | #FFA592 · 7.89 / 5.57 | peach · 9.09 / 6.42 |
| Fricode | blanco al 4 % (dato del sitio) | 12 px (radius-field del sitio) | #FF8A80 · 9.09 / 7.78 | focus-ring #A35BC4 · 4.79 / 4.10 |

`radius-campo` existe aparte de `radius-control` porque una píldora de 999 px sirve a un botón pero no a un área de texto de varias líneas.

Variables propias (personalizables): `--fc-campo-alto` (alto mínimo, 3rem), `--fc-campo-t` (transición de color) y `--fc-campo-m` (transición de movimiento).

## 5. Código fuente
| Ruta | Contenido |
|---|---|
| `core/formulario.ts` | Esquema `PROPIEDADES`, validación de props y anatomía de las cuatro piezas |
| `core/validacion.ts` | Comportamiento: cuándo y cómo se avisa (`conectarFormulario`, `validarCampo`, `mensajeDe`) |
| `core/formulario.css` | Estilos (solo `--fc-*`) |
| `html/fc-formulario.ts` | Adaptador HTML: elementos que se expanden una vez |
| `react/Formularios.tsx` | Adaptador React (no controlado) |
| `demo.html` · `demo-react.html` · `revision.html` | Un formulario real por estilo (HTML y React) y el banco de estados |
| `qa/pruebas.mjs` | Pruebas propias del módulo (ver §12) |

## 6. Variantes visuales
| Pieza / variante | Reposo | Hover | Foco | Error |
|---|---|---|---|---|
| Campo contorno | Borde `line-control`, relleno `campo` | Borde hacia `ink` | Borde `foco` + halo de 3 px, al instante | Borde `error` + aviso con icono |
| Campo subrayado | Línea fina inferior | Línea hacia `ink` | La fina se vuelve `foco` y una de 2 px se dibuja desde el centro | Línea de 2 px en `error` |
| Campo flotante | Etiqueta dentro, a 16 px | Igual que contorno | La etiqueta sube y baja a 12 px | Igual que contorno |
| Lista | Contorno + flecha propia | Igual que el campo | Igual que el campo | Igual que el campo |
| Opciones | Píldoras con borde | Borde hacia `ink` | Anillo `foco` de 2 px | Píldoras sin elegir en `error` |
| Interruptor | Pista con borde, perilla gris | Borde hacia `ink` | Anillo `foco` | Borde `error` |

Hojas con capturas reales de cada estado: `qa/revision/<estilo>.png`.

## 7. Propiedades configurables
**Comunes a Campo, Opciones e Interruptor**

| Prop | Atributo HTML | Tipo | Defecto | Efecto |
|---|---|---|---|---|
| `nombre` | `nombre` | string (obligatorio) | — | `name` del control |
| `etiqueta` | `etiqueta` | string (obligatorio) | — | Texto de la etiqueta |
| `id` | `id` | string | `fc-<nombre>` | id del control; ayuda y aviso usan `<id>-ayuda` y `<id>-error` |
| `clase` | `clase` | string | — | Clases extra |
| `ayuda` | `ayuda` | string | — | Texto bajo el control |
| `requerido` | `requerido` | boolean | `false` | Obligatorio |
| `deshabilitado` | `deshabilitado` | boolean | `false` | Deshabilitado |
| `mensaje` | `mensaje` | string | — | Mensaje propio para cualquier error |

**Campo:** `tipo` (`texto` · `correo` · `telefono` · `numero` · `fecha` · `url` · `contrasena` · `area` · `lista`), `variante` (`contorno` · `subrayado` · `flotante`), `marcador` (placeholder: un ejemplo, nunca la etiqueta), `valor`, `autocompletar` (por defecto `email`/`tel`/`url` según el tipo), `largoMin`/`largo-min`, `largoMax`/`largo-max`, `min`, `max`, `patron`, `filas` (área; 4) y `opciones` (lista; en HTML, hijos `<option>`).

**Opciones:** `tipo` (`unica` = radio · `multiple` = checkbox) y `opciones` (`{ valor, texto, seleccionada? }[]`; en HTML, hijos `<option value selected>`).

**Interruptor:** `activo` (encendido al cargar) y `valor` (`value` enviado; `si`).

**Formulario:** `id`, `clase`, `etiquetaAccesible`/`etiqueta-accesible`, `tituladoPor`/`titulado-por`, `accion`, `metodo` (`post`). React: `onSubmit` (solo se llama si todo es válido) y `ref`.

Los atributos se leen una vez (al expandirse); después, se trabaja con el HTML nativo resultante.

## 8. Ejemplos de implementación
**HTML / artefacto** (versión fija):

```html
<link rel="stylesheet" href="versiones/19-forms/0.1.0/estilos.css">
<script type="module" src="versiones/19-forms/0.1.0/html.js"></script>

<fc-formulario titulado-por="t-contacto" accion="/contacto">
  <fc-campo nombre="nombre" etiqueta="Nombre" requerido autocompletar="name"></fc-campo>
  <fc-campo nombre="correo" etiqueta="Correo" tipo="correo" requerido></fc-campo>
  <fc-campo nombre="servicio" etiqueta="Servicio" tipo="lista" requerido>
    <option value="web">Sitio web</option>
    <option value="app">App móvil</option>
  </fc-campo>
  <fc-opciones nombre="nivel" etiqueta="Tu nivel" requerido>
    <option value="inicial">Principiante</option>
    <option value="medio">Intermedio</option>
  </fc-opciones>
  <fc-interruptor nombre="boletin" etiqueta="Recibir el boletín"></fc-interruptor>
  <fc-boton variante="solido" tipo="submit">Enviar</fc-boton>
</fc-formulario>
<script>
  // Solo llega aquí con el formulario válido.
  document.addEventListener('submit', (e) => { e.preventDefault(); /* fetch(…, { body: new FormData(e.target) }) */ });
</script>
```

**React:**

```tsx
import { Formulario, Campo, Opciones, Interruptor } from 'versiones/19-forms/0.1.0/react.js';
import 'versiones/19-forms/0.1.0/estilos.css';

<Formulario tituladoPor="t-contacto" onSubmit={(e) => { e.preventDefault(); enviar(new FormData(e.currentTarget)); }}>
  <Campo nombre="correo" etiqueta="Correo" tipo="correo" requerido />
  <Opciones nombre="nivel" etiqueta="Tu nivel" requerido opciones={[{ valor: 'inicial', texto: 'Principiante' }]} />
  <Interruptor nombre="boletin" etiqueta="Recibir el boletín" />
</Formulario>
```

**Un `<form>` propio:** `conectarFormulario(miForm)` (exportado por `core` y `html`) le da el mismo comportamiento a cualquier formulario cuyos campos usen la anatomía del núcleo.

## 9. Compatibilidad
| Navegador | Estado | Notas |
|---|---|---|
| Chromium (Chrome, Edge, Brave, Arc) | **Probado** (Playwright 1.63) | Todas las pruebas de QA |
| Firefox | **No probado** | Según las tablas: `:has()` desde Firefox 121; sin él, la etiqueta flotante no sube (queda encima del texto) y la píldora elegida no se rellena. Hay que verificarlo |
| Safari / WebKit | **No probado** | Según las tablas: `:has()` desde Safari 15.4, filas `0fr → 1fr` animables en versiones recientes (si no, el aviso aparece sin despliegue, legible). Hay que verificarlo |

El selector de fecha es el del navegador: su formato depende del idioma del sistema (en la QA, en inglés, se ve mm/dd/yyyy).

## 10. Rendimiento (medido en Chromium headless, QA del 2026-12-03, v0.1.0)
- **Peso gzip:** JS core 5.17 KB · html 5.57 KB · react 6.14 KB (incluyen el núcleo, el comportamiento y el esquema de props; sin React) · CSS 2.24 KB. Presupuesto: 6.5 KB JS y 3 KB CSS. *El presupuesto inicial era 4 KB JS; se estimó antes de escribir la validación y los mensajes, y se subió a 6.5 KB con el dato medido.*
- **Fluidez:** 60 fps a CPU 1×; 58–59 fps a CPU 4× en 3 corridas; 0 long tasks.
- **Sin JS en marcha** salvo los listeners delegados del formulario (cinco por formulario, no por campo).
- **Archivo único:** 51.3 KB con todo en línea (incluye el módulo 14 de la demo).

## 11. Accesibilidad
- **axe (WCAG 2.2 A/AA + buenas prácticas):** 0 violaciones en las demos HTML y React.
- **Etiquetas:** `<label for>` en campos, `<legend>` en grupos; nunca solo placeholder.
- **Errores:** `aria-invalid` en el control, `aria-describedby` hacia ayuda y aviso, aviso con `aria-live="polite"` y línea de estado con `role="status"`. El error tiene icono y texto, no solo color.
- **Teclado:** todo alcanzable con Tab (39/39 paradas en la demo); flechas en las opciones únicas, espacio en píldoras múltiples e interruptor; el foco se ve al instante en todo control.
- **Contraste:** error ≥ 5.35:1 y foco ≥ 4.10:1 en los 5 estilos (tabla en §4); bordes de control con `line-control` ≥ 3:1.
- **Táctil:** 41 objetivos a 390 px, todos ≥ 44 × 44 px. Texto escrito a 16 px.
- **Movimiento reducido:** nada se desliza, crece ni se dibuja (0 s); los colores cambian en 0.12 s.
- **No probado:** lectores de pantalla reales (NVDA, VoiceOver, TalkBack).

## 12. Estado de verificación
| | |
|---|---|
| Estado declarado | En revisión visual (respaldado por la QA) |
| QA técnica | Todo en `ok` salvo *Navegadores* (Firefox y WebKit no instalados) y la línea base de regresión visual. Pruebas propias: estados de los campos (35 combinaciones), contraste de error y foco, flujo de validación en HTML y React (15 pasos cada uno), deshabilitado, objetivos táctiles, movimiento reducido y expansión del adaptador HTML |
| Evaluación del director | Media 4.00/5; 7 criterios en 4, Iluminación, Reflejos y Refracción N/A (`evaluacion.json`) |
| Aprobación del usuario | Pendiente |
| Qué falta para el siguiente estado | Tu aprobación visual de v0.1.0 y ejecutar Firefox y WebKit |
