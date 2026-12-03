# Changelog · 19 Forms

Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado: [SemVer](https://semver.org/lang/es/) con la regla de la biblioteca (ver `biblioteca/README.md` → Versionado): mientras la versión sea `0.x`, un cambio incompatible sube la *minor*.

## [0.1.0] - 2026-12-03

### Añadido
- Núcleo compartido (`core/`): `PROPIEDADES`, validación de props (`normalizarFormulario`, `normalizarCampo`, `normalizarOpciones`, `normalizarInterruptor`), anatomía única (`describir…`), estilos `formulario.css` y comportamiento `validacion.ts` (`conectarFormulario`, `validarCampo`, `mensajeDe`).
- **Formulario:** `<form novalidate>` con ranura para los campos y línea de estado (`role="status"`) que resume los errores al enviar.
- **Campo:** etiqueta siempre visible, ayuda y aviso de error con icono. Tipos `texto`, `correo`, `telefono`, `numero`, `fecha`, `url`, `contrasena`, `area` y `lista`. Variantes `contorno` (el contorno se ilumina), `subrayado` (una línea que se dibuja desde el centro) y `flotante` (la etiqueta vive dentro de la caja y sube; nunca desaparece). Los opcionales se marcan con la palabra «opcional».
- **Opciones:** píldoras con radio (`unica`) o checkbox (`multiple`) reales dentro de `<fieldset>` y `<legend>`; en múltiple, un «+» que se vuelve «✓». Grupo múltiple obligatorio con validación propia.
- **Interruptor:** checkbox con `role="switch"` en una fila táctil completa.
- Validación «premia pronto, corrige tarde»: nada se marca mientras escribes; el error aparece al salir de un campo editado y se va en vivo al corregirlo; al enviar con errores no se envía, el foco va al primero y la línea de estado dice cuántos y cuáles. Mensajes propios en español por tipo de problema; `mensaje` los reemplaza.
- Adaptador HTML: `<fc-formulario>`, `<fc-campo>`, `<fc-opciones>`, `<fc-interruptor>`, que se expanden una vez a HTML nativo (las opciones se escriben como hijos `<option>`). Adaptador React: `<Formulario>` (su `onSubmit` solo se llama con el formulario válido), `<Campo>`, `<Opciones>`, `<Interruptor>`, no controlados.
- Variables semánticas nuevas por estilo: `--fc-campo`, `--fc-radius-campo`, `--fc-error` (≥ 4.5:1) y `--fc-foco` (≥ 3:1). Fricode usa su `radius-field` (12 px) y su `focus-ring` corregido (#A35BC4).
- `nucleo/react.ts`: `aReact` acepta un ajuste opcional por nodo (`AjusteReact`, último parámetro). El del módulo (`react/noControlado.ts`) traduce `value`, `checked` y `selected` a `defaultValue`/`defaultChecked` (controles no controlados, igual que el atributo en el DOM) y los nombres React de `novalidate`, `autocomplete`, `inputmode` y `minlength`. Los módulos 14, 15 y 16 no cambian ni pagan ese peso.
- QA de la biblioteca (`qa/run.mjs`, prueba «Teclado y foco visible»): un grupo de radios cuenta como una sola parada de Tab, se excluyen listas y áreas deshabilitadas (también dentro de un `<fieldset disabled>`) y se admiten controles con paradas internas (el campo de fecha).
