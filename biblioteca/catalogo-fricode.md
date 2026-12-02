# Catálogo de componentes de fricode.com.mx/estilos

> **Qué es:** el inventario de la galería del sitio de Fricode: **17 categorías × 10 variantes = 170**. Todas usan el mismo sistema visual (el estilo [Fricode](../estilos/05-fricode.md)), así que **no son estilos**, son **componentes**.
> **Fuente:** lo reportó la sesión del repo fricode.com.mx el 2026-12-02. Esta sesión no tiene acceso de red al sitio, así que el código no se ha revisado ni probado aquí.
> **Estado en la biblioteca:** ninguna variante está portada todavía. Para entrar a la biblioteca, cada una se reescribe en un núcleo con adaptadores HTML y React, y pasa la QA y la evaluación visual como cualquier módulo. Hasta entonces son **referencias**, no componentes `Verificados`.

Cada categoría vive en `https://fricode.com.mx/estilos#<id>`. El CSS o la ficha de una variante se pueden pedir por nombre a esa sesión.

## Mapa categoría → módulo de la biblioteca

| # | Categoría (`#id`) | Módulo destino | Etapa | Ya cubierto por |
|---|---|---|---|---|
| 01 | Botones (`botones`) | 14 Premium Buttons | 0 → 1 | Parcial: *Contorno que se llena* ≈ `fantasma`, *Flecha que avanza* ≈ `enlace`, *Brillo magnético* ≈ `magnetico` |
| 02 | Navbars (`navbars`) | 11 Premium Navigation | 2 | — |
| 03 | Tarjetas (`tarjetas`) | 13 Interactive Cards | 2 | — |
| 04 | Formularios (`formularios`) | **Nuevo: Formularios** (propuesta: módulo 19) | 1 | — |
| 05 | Galerías (`galerias`) | **Nuevo: Galerías** (propuesta: módulo 20) | 2 | — |
| 06 | Preguntas (`preguntas`) | 18 Luxury UI Components (acordeón) | 3 | — |
| 07 | Scroll (`efectos`) | 05 Scroll Interactions + 06 Typography Animations | 2 | — |
| 08 | Contacto flotante (`contacto-flotante`) | 18 Luxury UI Components | 3 | — |
| 09 | Redes (`redes`) | 18 Luxury UI Components | 3 | — |
| 10 | Bloque de contacto (`bloque-contacto`) | 15 Responsive Layouts (secciones) | 1 | — |
| 11 | Dashboards (`dashboards`) | 17 Dashboard Components | 6 | — |
| 12 | Portadas (`portadas`) | 12 Hero Sections | 2 | — |
| 13 | Precios (`precios`) | 15 Responsive Layouts (secciones) | 1 | — |
| 14 | Opiniones (`opiniones`) | 13 Interactive Cards + 05 Scroll (cinta) | 2 | — |
| 15 | Precargadores (`cargas`) | 08 Page Transitions | 4 | — |
| 16 | Fondos (`fondos`) | 16 Background Effects | 1 / 5 | — |
| 17 | Asistente (`asistente`) | 18 Luxury UI Components | 3 | — |

**Recomendación:** Formularios y Galerías no caben bien en ningún módulo actual y son de uso diario en los nichos del usuario (reservas, tours, inmobiliaria). Propongo agregarlos como módulos 19 y 20 del roadmap. Esto queda pendiente de tu decisión: no se cambió `lab/plan.ts`.

## Las 170 variantes

| # | Categoría | Variantes |
|---|---|---|
| 01 | Botones | Píldora sólida · Contorno que se llena · Borde degradado · Brillo magnético · Texto que se desliza · Relleno diagonal · Flecha que avanza · Vidrio esmerilado · Neón trazado · Elevado 3D |
| 02 | Navbars | Flotante en píldora · Línea fina · Indicador que se desliza · Mega menú por columnas · Se esconde al bajar · Con barra de progreso · Logo al centro · Con buscador que se abre · Riel lateral · Transparente que se solidifica |
| 03 | Tarjetas | Borde que se enciende · Reflector que sigue el cursor · Se inclina en 3D · Se voltea · Foto con panel que sube · Borde degradado vivo · Apiladas en profundidad · Se expande al tocarla · Cristal con reflejo · Numerada con línea |
| 04 | Formularios | Etiqueta flotante · Subrayado que se dibuja · Contorno que se ilumina · Validación en vivo · Código en casillas · Opciones en píldoras · Interruptor · Deslizador con burbuja · Arrastra tu archivo · Por pasos |
| 05 | Galerías | Rejilla con acercamiento · Mosaico irregular · Carrusel que se arrastra · Antes y después · Cinta infinita · Acordeón horizontal · Ampliar a pantalla completa · Con filtros · Apilado con desplazamiento · Persiana que se abre |
| 06 | Preguntas | Línea simple · Tarjeta que se ilumina · Numerado con línea · Con icono que gira · Dos columnas · Uno abierto a la vez · Con buscador · Pestañas y acordeón · Degradado al abrir · Compacto con separador |
| 07 | Scroll | Aparecer al entrar · Números que suben · Progreso de lectura · Texto que se enciende · Parallax por capas · Tarjetas que se apilan · Sección horizontal · Cortina que abre la foto · Línea de tiempo que se dibuja · Título que crece |
| 08 | Contacto flotante | Con pulso · Etiqueta que se abre · Menú de acciones · Globo de mensaje · Barra inferior en celular · Cristal minimalista · Icono que cambia · Aviso sin leer · Anillo que gira · Aparece al bajar |
| 09 | Redes | Fila en contorno · Sólidos con color de red · Barra al costado · Con seguidores · Píldoras que se abren · Abanico · Icono que se voltea a color · Últimas publicaciones · Neón por red · Barra al pie en celular |
| 10 | Bloque de contacto | Lista simple · Tarjeta centrada · Datos y formulario · Con mapa · Horario "abierto ahora" · Franja WhatsApp · Tres tarjetas de acción · Foto del negocio · Sucursales con pestañas · Hoja que sube |
| 11 | Dashboards | Clásico con menú lateral · Barra arriba y números grandes · Analítica con línea · Corte de caja · Tablero de tarjetas · Inventario con barras · Tabla con estados · Agenda semanal · Panel claro con menú · En el celular |
| 12 | Portadas | Foto con velo · Dividida en dos · Degradado en movimiento · Título gigante · Con formulario · Video de fondo · Carrusel de fondo · Reseñas debajo · Minimal centrada · Datos al pie |
| 13 | Precios | Tres planes uno destacado · Lista con precio · Mensual o anual · Tabla comparativa · Un solo plan · "Desde" con botón · Plan que se despliega · Servicio con foto · Calculadora con deslizador · Carta con puntos |
| 14 | Opiniones | Tarjetas con estrellas · Cita grande · Carrusel automático · Muro mosaico · Cinta continua · Calificación de Google · Con foto · Antes y después · Video del cliente · Compacta con avatares |
| 15 | Precargadores | Logo que late · Barra de progreso · Círculo que gira · Porcentaje que sube · Cortina · Letras que aparecen · Puntos que rebotan · Logo que se dibuja · Número gigante · Difuminado que se aclara |
| 16 | Fondos | Degradado de marca · Aurora · Malla de puntos · Rejilla técnica · Grano fino · Manchas difuminadas · Líneas diagonales · Luz que sigue al cursor · Partículas · Ondas |
| 17 | Asistente | Burbuja redonda · Píldora con texto · Globo que invita · Aviso sin leer · Anillo que gira · Cuadrada con esquina viva · Panel abierto · Barra al pie · Se abre desde el logo · Con voz |

## Cómo se porta una variante
1. Pedir su CSS o JS por nombre a la sesión de fricode.com.mx.
2. Reescribirla en el núcleo del módulo destino como variante nueva (adición compatible: salto *patch* en 0.x o *minor* en ≥ 1.0) con tokens `--fc-*`. Así funciona en los 5 estilos, no solo en Fricode.
3. Pasarla por la QA y la evaluación visual. Hasta entonces, el CHANGELOG la registra como **Añadido** y el estado del módulo no sube.
