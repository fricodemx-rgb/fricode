# Changelog · 14 Premium Buttons

Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado: [SemVer](https://semver.org/lang/es/) con la regla de la biblioteca (ver `biblioteca/README.md` → Versionado): mientras la versión sea `0.x`, un cambio incompatible sube la *minor*.

## [0.1.0] - 2026-12-02

### Añadido
- Núcleo compartido (`core/`): esquema de propiedades `PROPIEDADES`, validación `normalizarProps`, anatomía única `describirBoton`, estilos `boton.css` y efecto magnético `aplicarMagnetico`.
- Variantes `solido`, `fantasma`, `enlace` y `orbita`; iconos `ninguno`, `flecha`, `abajo` y `reproducir`.
- Estados reposo, hover, activo (presión), foco visible y deshabilitado (`disabled` en `<button>`, `aria-disabled` en `<a>`).
- Adaptador HTML: elemento `<fc-boton>` (light DOM, hereda el estilo de `[data-estilo]`).
- Adaptador React: componente `<Boton>` (React 19, `ref` como prop).
- Los controles deshabilitados no reciben foco ni clics; en enlaces (`aria-disabled`) el clic se bloquea en ambos adaptadores.
- Lectura únicamente de variables semánticas `--fc-*`: funciona en los cuatro estilos de la biblioteca.
