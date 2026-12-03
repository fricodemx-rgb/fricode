# Changelog · 14 Premium Buttons

Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado: [SemVer](https://semver.org/lang/es/) con la regla de la biblioteca (ver `biblioteca/README.md` → Versionado): mientras la versión sea `0.x`, un cambio incompatible sube la *minor*.

## [0.2.0] - 2026-12-03

### Añadido
- Estilo **Fricode** (quinto de la biblioteca): tokens copiados de su sistema de diseño, píldora, Inter, ritmo de 0.32s y la sombra real del botón blanco del sitio.
- Elevación en hover y foco para `solido` y `fantasma`: nuevas variables semánticas `--fc-sombra-hover` y `--fc-lift` por estilo. Cinemático Surreal no se eleva (`none` / `0px`): su profundidad es la imagen.

### Cambiado
- Ritmo asimétrico: la entrada dura `--fc-dur` y la salida el 60 % (variable interna `--fc-boton-t`).
- Con `prefers-reduced-motion`, la elevación no desplaza el botón (`--fc-lift: 0px`); la sombra sí cambia.

### Corregido
- Relleno en estilos píldora: la capa `::before` ya no tiene radio propio. Antes dejaba dos "medias lunas" del fondo entre el 30 y el 50 % del recorrido.

### Compatibilidad
- Consume dos variables nuevas (`--fc-sombra-hover`, `--fc-lift`), con valor por defecto en el CSS: un tema propio que no las defina sigue funcionando, sin elevación. La herramienta de contrato decide el salto; en `0.x` se publica como *minor*.

## [0.1.0] - 2026-12-02

### Añadido
- Núcleo compartido (`core/`): esquema de propiedades `PROPIEDADES`, validación `normalizarProps`, anatomía única `describirBoton`, estilos `boton.css` y efecto magnético `aplicarMagnetico`.
- Variantes `solido`, `fantasma`, `enlace` y `orbita`; iconos `ninguno`, `flecha`, `abajo` y `reproducir`.
- Estados reposo, hover, activo (presión), foco visible y deshabilitado (`disabled` en `<button>`, `aria-disabled` en `<a>`).
- Adaptador HTML: elemento `<fc-boton>` (light DOM, hereda el estilo de `[data-estilo]`).
- Adaptador React: componente `<Boton>` (React 19, `ref` como prop).
- Los controles deshabilitados no reciben foco ni clics; en enlaces (`aria-disabled`) el clic se bloquea en ambos adaptadores.
- Lectura únicamente de variables semánticas `--fc-*`: funciona en los cuatro estilos de la biblioteca.
