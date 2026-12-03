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

**Fotos:** pon cada archivo en `img/<id>.webp` (los id están en `fotos.json`), escribe su crédito y ejecuta `node construir.mjs && node qa/run.mjs`. Hoy no hay ninguna: este entorno no puede descargar de Wikimedia, Unsplash ni Pexels (la red lo bloquea).
