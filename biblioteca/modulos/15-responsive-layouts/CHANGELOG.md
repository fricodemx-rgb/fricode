# Changelog · 15 Responsive Layouts

Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado: [SemVer](https://semver.org/lang/es/) con la regla de la biblioteca (ver `biblioteca/README.md` → Versionado): mientras la versión sea `0.x`, un cambio incompatible sube la *minor*.

## [0.1.0] - 2026-12-03

### Añadido
- Núcleo compartido (`core/`): `PROPIEDADES`, validación (`normalizarSeccion`, `normalizarRejilla`, `normalizarBento`, `normalizarDividido`), anatomía única (`describir…`) y estilos `layout.css`.
- **Sección:** ritmo vertical del estilo (`--fc-seccion`), rejilla de sangrado (contenido a `--fc-ancho` con `--fc-margen` mínimo; `data-fc-sangre` a todo lo ancho), anchos `normal`/`estrecho`/`amplio` y alto `pantalla` (100svh).
- **Rejilla:** columnas intrínsecas con máximo (1–6) y mínimo (`s`/`m`/`l`/`xl`), sin media queries; variante con separadores de línea fina.
- **Bento:** 1 → 2 → 4 columnas por container queries (34rem y 56rem de contenedor), celdas `ancho`, `alto` y `grande` con `data-fc-tam`, relleno `dense`.
- **Dividido:** dos columnas con proporción sobre 12 (`1:1`, `5:7`, `7:5`, `4:8`, `8:4`) desde 45rem de contenedor; `invertir` cambia solo la posición visual.
- Adaptador HTML: `<fc-seccion>`, `<fc-rejilla>`, `<fc-bento>`, `<fc-dividido>`, que se expanden una vez a HTML semántico. Adaptador React: `<Seccion>`, `<Rejilla>`, `<Bento>`, `<Dividido>`.
- Variables semánticas nuevas por estilo: `--fc-ancho`, `--fc-margen`, `--fc-seccion` y `--fc-hueco` (Fricode con los datos de su CSS; el resto, propuesta del estudio).
- `nucleo/react.ts`: `aReact` acepta contenido para la ranura `data-fc-ranura` (parámetro opcional; los módulos 14 y 16 no cambian).
