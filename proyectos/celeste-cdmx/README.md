# Celeste · CDMX (landing de prueba)

Landing de turismo para la Ciudad de México hecha con la Biblioteca Premium Frontend, en versiones fijas:

- 15 Responsive Layouts 0.1.0
- 16 Background Effects 0.1.0
- 14 Premium Buttons 0.2.0

"Celeste" es una marca de prueba.

**Concepto: tezontle y cielo.** La base es negro de piedra volcánica. El celeste es solo luz y detalle: palabras en serif itálica, el botón de buscar y el fondo del cierre. Los materiales se reparten así:
- **Vidrio:** solo sobre las fotos (nav, buscador y etiquetas del bento).
- **Neumorfismo:** solo en los controles sobre negro (filtro de barrios).

| Archivo | Qué es |
|---|---|
| `index.html`, `estilo.css`, `main.js` | La página y el tema `celeste-noche` (variables `--fc-*`) |
| `fotos.json` | Las 8 ranuras de fotografía: lugar, uso y crédito |
| `construir.mjs` | Genera `fotos.css` y `fotos.js`, y `dist/celeste-cdmx.html` (un solo archivo) |
| `qa/run.mjs` | QA sobre el archivo entregado; evidencia en `qa/resultado.json` y `qa/capturas/` |

**Imágenes:** solo fotos que mandes tú (regla del estudio; las ilustraciones generadas se quitaron). Cada foto va en `imagenes/turismo-cdmx/<id>.jpg` en la raíz del repositorio (los id y el uso de cada una están en `fotos.json`); escribe su crédito en `fotos.json` y ejecuta `node construir.mjs && node qa/run.mjs`. Mientras falte, la ranura se ve vacía y marcada como «Imagen pendiente · <lugar>».

**Títulos:** sin cursiva. El acento de cada título es `.acento` (misma Inter Tight, solo cambia a celeste).
