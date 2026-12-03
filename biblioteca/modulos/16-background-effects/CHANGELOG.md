# Changelog · 16 Background Effects

Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado: [SemVer](https://semver.org/lang/es/) con la regla de la biblioteca (ver `biblioteca/README.md` → Versionado): mientras la versión sea `0.x`, un cambio incompatible sube la *minor*.

## [0.1.0] - 2026-12-03

### Añadido
- Núcleo compartido (`core/`): esquema `PROPIEDADES`, validación `normalizarProps`, anatomía única `describirFondo`, estilos `fondo.css` y pausa fuera de pantalla `vigilarVisibilidad` (un solo IntersectionObserver para todos los fondos de la página).
- Seis capas combinables, apiladas siempre en el mismo orden: `aurora`, `halo`, `rejilla`, `puntos`, `haz` y `grano`.
- Tres intensidades (`sutil`, `media`, `alta`) y tres máscaras para rejilla y puntos (`radial`, `superior`, `ninguna`).
- Movimiento ambiental solo con `transform` y `opacity`; `animado="false"` lo apaga; con `prefers-reduced-motion` se detiene siempre.
- Adaptador HTML: elemento `<fc-fondo>` (light DOM, hereda el estilo de `[data-estilo]`). Adaptador React: componente `<Fondo>`.
- Clase `.fc-fondo-contenedor` para la sección que lo aloja (posición y contexto de apilamiento propios).
- Lee solo variables semánticas `--fc-*` (`--fc-glow`, `--fc-luz`, `--fc-ink`): funciona en los cinco estilos de la biblioteca. En los estilos claros, `--fc-luz` es un tono del estilo (acero en Corporativo, dorado en Lujo), no blanco.
