# Changelog · 02 Glassmorphism

Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado: [SemVer](https://semver.org/lang/es/) con la regla de la biblioteca (ver `biblioteca/README.md` → Versionado): mientras la versión sea `0.x`, un cambio incompatible sube la *minor*.

## [0.1.1] - 2026-12-03

### Cambiado
- Demo y banco de revisión: se quitan las 5 escenas ilustradas que generaba el estudio (`demo/escenas.py`). Regla nueva del estudio: las secciones solo llevan imágenes que manda el usuario. Cada sección usa `imagenes/<giro>/hero.*` (despacho-fiscal, hotel-boutique, tours-aventura, arquitectura, software); si falta, se ve el fondo liso del estilo y el aviso «Imagen pendiente». El banco prueba el vidrio sobre patrones de prueba (blanco, negro, rayas, cuadros) y sobre la imagen del usuario cuando existe.
- QA propia: nueva prueba «Imágenes del usuario» (pendiente mientras falte alguna); la medición de contraste espera a que carguen las imágenes.
- El componente (núcleo, adaptadores, tokens) no cambia.

## [0.1.0] - 2026-12-03

### Añadido
- Núcleo compartido (`core/`): `PROPIEDADES`, `normalizarVidrio`, `propsDesdeAtributos`, anatomía única `describirVidrio` y estilos `vidrio.css`.
- **Vidrio:** contenedor translúcido con `backdrop-filter` del estilo, en dos tonos (`claro` y `oscuro`). Formas `tarjeta`, `pildora`, `control` y `recta`; rellenos `ninguno`, `compacto`, `normal` y `amplio`; grano SVG y sombra opcionales; etiqueta HTML elegible (`div`, `section`, `nav`, `header`, `aside`, `article`, `form`, `figure`).
- **Legible siempre:** la opacidad de cada tinte está calculada para el peor fondo (negro detrás del claro, blanco detrás del oscuro) con el texto secundario a la tinta al 80 %. Dentro del vidrio se redefinen `--fc-ink`, `--fc-muted`, `--fc-line`, `--fc-line-control`, `--fc-strong`, `--fc-on-strong`, `--fc-accent`, `--fc-on-accent`, `--fc-campo`, `--fc-error` y `--fc-foco`: los botones (14) y campos (19) se adaptan sin cambios.
- Respaldos: sin `backdrop-filter`, casi opaco; con `prefers-reduced-transparency: reduce` o `prefers-contrast: more`, opaco, sin desenfoque ni grano y con borde visible; con colores forzados, borde en `CanvasText`.
- Variables semánticas nuevas por estilo (`tokens/semantica.json`): `--fc-vidrio-claro`, `--fc-vidrio-claro-tinta`, `--fc-vidrio-oscuro`, `--fc-vidrio-oscuro-tinta` y `--fc-vidrio-filtro`. Fricode conserva el filtro de su sitio (`blur(6px) saturate(150%)`) y corrige la opacidad de `.32` a `.72`.
- Adaptador HTML `<fc-vidrio>` (se expande una vez a HTML semántico) y adaptador React `<Vidrio>`.
- QA de la biblioteca (`qa/run.mjs`, prueba «Paridad HTML / React»): un `<fc-…>` de otro módulo que queda como envoltura (`display: contents`, como `<fc-boton>`) se compara por su contenido, no por la etiqueta anfitriona.
