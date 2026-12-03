# Pausa · consultorio dental (página de ejemplo)

Ejemplo pedido por el usuario el 2026-12-03. No es un cliente real: «Pausa» es un nombre de ejemplo y los textos
describen cómo trabaja un consultorio dental en general. **No hay datos inventados**: ni precios, ni años, ni reseñas,
ni teléfono, ni dirección. Las fotos son las que mande el usuario a `imagenes/dental/`; mientras no lleguen, cada
hueco dice «Imagen pendiente».

- **v2 (actual):** `index.html` + `pagina.css` + `pagina.js`, con el kit de design-taste-frontend en `assets/` y los
  módulos de la biblioteca en `lib/`. Pedida así: «esto se ve muy simple, quiero que utilices igual lo que creamos
  ahorita y que utilices al máximo la skill».
- **v1:** `v1/pausa-dental-v1.html` (un solo archivo; se conserva para comparar).

Ver: servir la carpeta por http (el kit carga sus módulos por URL, no funciona con `file://`).
QA: `node qa/run.mjs` (consola, 4 anchos, axe, componentes, teclado, formulario, imágenes, movimiento reducido y video).

## v2: qué aportó cada cosa
| Fuente | Qué hizo aquí |
|---|---|
| `design-taste-frontend` 2.5.1 | Proceso completo: tipo `service`, puerta de calidad armada antes de escribir, hero, paleta, tipografía, momentos y piezas **repartidos** (no elegidos a gusto), una sección por pantalla, bordes iguales con la rejilla de 12, entrada del hero, capa de hover, dos momentos (`word-highlight`, `pinned-chapters`) y sus revisiones (`copy-lint`, `consistency`, `check`, `perf`, `gate`). |
| `frontend-design` | Concepto y revisión contra lo genérico (de la v1, se mantiene la idea central: los motivos de consulta). |
| `impeccable` | Crítica de la v1 y criterio de la v2 (una sola cosa audaz, lo demás callado). |
| Biblioteca 14 · Botones 0.2.0 | Todos los botones (`fc-boton`: sólido, fantasma, enlace con flecha). |
| Biblioteca 02 · Vidrio 0.1.0 (Borrador) | La tarjeta flotante del hero, sobre la foto del consultorio. Sigue en Borrador: falta evaluarla sobre una foto real. |
| Biblioteca 19 · Formularios 0.1.0 | El formulario de cita, con el motivo elegido ya puesto. |
| Biblioteca 15 y 16 | No se usaron: la rejilla y las secciones de la skill hacen el trabajo de 15, y una página de servicio pide fondos lisos (16 queda para tech). |

## v2: el reparto (plan línea 2)
- **Hero:** `split`. El primer reparto con `--has photo` dio `photo`; se descartó porque todavía no hay fotos del cliente.
- **Paleta:** `three-stones`, piedra clara y verde oliva: superficies lisas y plantas de un consultorio, sin azul de hospital.
- **Tipo:** Source Serif 4 + Libre Franklin. La primera pareja (Hanken) falló `hero-lines` y la skill permite la siguiente.
- **Piezas:** nav-split, footer-columns, close-type, ritmo surface-pairs, botones block y marca ring.
- **Momentos:** `word-highlight` en «Antes de empezar» (la promesa del costo por escrito se enciende al leerla) y
  `pinned-chapters` en «Cómo es tu primera cita» (cuatro pasos, uno a la vez junto a su foto). `picture-develops` y
  `photo-chapters` salieron del reparto porque piden fotos.

## v2: resultado de las revisiones (2026-12-03)
- **Gate:** `OPEN 3 (rounds used up)`. Quedan 3 FAIL, los tres por las fotos que faltan:
  - `section-air` en `#consultorio`/`#cita` y en `#consultorio`: los huecos vacíos se leen como aire.
  - `screen-height` en `#primera-cita` a 390 px.
- **Waivers:** 5 en `.taste-skill/waivers.json`, cada uno con su razón. El de `section-air #consultorio` no contó
  porque coincide con 2 hallazgos.
- **copy-lint:** 0 FAIL. **perf:** PASS.
- **QA del estudio:** 8 de 8 en `qa/resultado.json`. axe da 0 violaciones y 1 contraste para revisión manual.
- **Arreglos sobre el kit, hechos desde `pagina.css` y sin tocar sus archivos:** el texto de `word-highlight` en
  reposo daba 2.9:1 y ahora pasa de 4.5:1; el kit ponía `aria-label` en un `<p>` y ahora va en un grupo.
- **Evidencia:** `qa/capturas/` (390, 768, 1440, 1920) y `qa/video/recorrido.mp4` (34 s).

## v2.1: más color y más movimiento (2026-12-03)
Pedido: «busca imágenes de internet y agrégalas, pon más colores de acuerdo al nicho dental, animaciones».
- **Fotos de internet: no se pudieron poner.** La red de la sesión rechaza Unsplash, Pexels, Wikimedia Commons y
  Openverse (403 del proxy), y el entorno «fricode» tampoco los permite. Además, la regla de imágenes de `CLAUDE.md`
  solo admite fotos del usuario; meter fotos de stock pide su permiso explícito para esta página.
- **Color** (`start.mjs brand`): esmalte `#F3F8F6`, menta `#D9EEE7`, verde azulado `#0B7A68` (acción, marca),
  petróleo `#0F2E2A` (tinta y banda oscura) y amarillo de marcador `#F6D46A` como segundo acento. El marcador solo va
  de fondo, bajo tinta petróleo. Ritmo: menta en «Motivos» y «Tratamientos» más una banda oscura en «El presupuesto,
  antes de empezar».
- **Movimiento:** todo responde a algo, y nada sale solo al bajar la página fuera de los momentos repartidos.
  - En la portada, la tarjeta de vidrio llega después de la foto.
  - El motivo elegido se pinta de verde azulado, con un punto amarillo que entra y una pequeña presión al hacer clic.
  - La respuesta cambia con un fundido y un desplazamiento corto.
  - En la banda oscura, «lo que cuesta» se subraya con marcador cuando la lectura llega a esa frase.
  - Las filas de «Tratamientos» se tiñen al pasar el puntero.
  - Con movimiento reducido no se anima nada y se ve el estado final.
- **Revisiones:**
  - QA del estudio: 8 de 8.
  - `copy-lint`: 0 FAIL.
  - `consistency` a 1440: siguen los FAIL de las fotos que faltan (`no-visual` en «Preguntas» y «Cita»,
    `section-air` en «El consultorio»), más `copy-fact` en el h1, que ya tenía su excepción en la v2.
  - El `gate` no se volvió a correr: la v2 ya cerró su construcción.

## Imágenes que pide (`imagenes/dental/`, 13)
| Archivo | Sección | Qué conviene |
|---|---|---|
| `consultorio` | Hero | Sillón o sala de tratamiento con luz natural; vertical o cuadrada. Lleva encima la tarjeta de vidrio. |
| `motivo-dolor` | Motivos | Paciente en revisión por una muela. |
| `motivo-revision` | Motivos | Limpieza en el sillón. |
| `motivo-roto` | Motivos | Revisión de un diente roto. |
| `motivo-estetica` | Motivos | Una sonrisa después de un tratamiento estético. |
| `motivo-ninos` | Motivos | Una niña o un niño en su revisión. |
| `tratamiento` | Tratamientos | La doctora o el doctor trabajando, vertical. |
| `paso-llegada` | Primera cita | La recepción del consultorio al llegar. |
| `paso-revision` | Primera cita | La revisión con radiografía. |
| `paso-plan` | Primera cita | La dentista explicando el plan al paciente. |
| `paso-tratamiento` | Primera cita | El paciente con su plan, tranquilo, en el sillón. |
| `equipo` | El consultorio | El equipo de frente, sin pose de catálogo. |
| `recepcion` | El consultorio | La sala de espera. |

## Datos pendientes del consultorio real
Dirección (calle y colonia), teléfono, horario, cédula profesional, opiniones reales con permiso y dominio.
El formulario envía a `mailto:citas@pausa.example`, una dirección de prueba que hay que cambiar por la real.
