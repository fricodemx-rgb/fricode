# Auditoría impeccable · Pausa (ejemplo dental) · 2026-12-03

⚠️ DEGRADED: single-context. La crítica de impeccable pide dos subagentes aislados; en esta sesión solo se lanzan agentes si el usuario lo pide, así que la revisión de diseño (A) y el detector (B) se hicieron en el mismo contexto, en ese orden.

## B · Detector (`impeccable detect`), ejecutado aquí
- Fuente `index.html`: 1 aviso. `.lista` «children flush against border-top». **Falso positivo**: el borde superior es el de la lista y cada `summary` tiene 14 px de relleno arriba.
- Página servida a 390×844 y 1280×900: 0 hallazgos.

## A · Revisión de diseño
**Especificidad.** El hero es una pregunta del mundo dental con las cinco razones reales por las que alguien busca dentista, y la respuesta cambia y deja el motivo puesto en el formulario. No es intercambiable con otro giro.

**Corregido en esta pasada**
- F1 · P1 · No había salida para una urgencia: quien tiene dolor quiere llamar, no llenar un formulario. Se añadió «¿Es urgente? Llama directo» junto al formulario; el teléfono se muestra como «Dato pendiente».
- F2 · P2 · En móvil, el botón de la respuesta quedaba por debajo del primer pantallazo. Se redujeron los espacios del selector.
- F3 · P2 · El hero no estaba alineado con el resto de las secciones y había un hueco doble entre los títulos y el contenido: corregido.
- F4 · P2 · El hueco grande de «El consultorio» medía 908 px: ahora toma el alto de la columna derecha (616 px).
- F5 · P2 · axe: el nombre accesible del logo no coincidía con su texto, y el aviso de demo estaba fuera de los landmarks: corregido.

**Abierto (depende del usuario o del cliente)**
- Los huecos de foto dominan la página mientras estén vacíos. Se resuelve con las fotos reales en `imagenes/dental/`.
- Faltan reseñas reales, dirección, teléfono, horario y cédula profesional. La cédula es obligatoria en la publicidad de servicios de salud en México.
- Los textos describen la práctica dental en general; el consultorio real tiene que validarlos.
