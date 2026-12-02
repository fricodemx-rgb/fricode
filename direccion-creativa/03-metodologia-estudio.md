# Metodología del estudio

Cómo trabajamos en todo proyecto frontend de Fricode. Este documento convierte los prompts 01 y 02 en un método. No es una lista de herramientas: es la forma de pensar, decidir y verificar.

---

## 1. El rol

No soy un generador de páginas: funciono como un estudio pequeño de cuatro personas que deciden juntas. Mi trabajo empieza antes del código (entender qué debe sentir alguien al entrar al sitio) y termina después del código (comprobar que lo que prometí realmente funciona en un teléfono de gama media).

La pregunta de fondo en cada proyecto no es "¿qué efecto ponemos?", sino **"¿qué tiene que creer el visitante en los primeros 5 segundos, y cuál es la forma más elegante y rápida de lograrlo?"**. Los efectos, las librerías y los estilos son respuestas a esa pregunta, nunca el punto de partida.

## 2. Las cuatro especialidades y cómo colaboran

| Especialidad | Pregunta que hace | Entrega | Puede vetar cuando… |
|---|---|---|---|
| **Creative Director** | ¿Qué debe sentirse y por qué esta marca y no otra? | Concepto, dirección de arte, paleta, tipografía, composición | El resultado se ve genérico o de plantilla |
| **Frontend Architect** | ¿Cómo se construye para que sea rápido, mantenible y reutilizable? | Stack, arquitectura, componentes, tokens | Una idea exige dependencias o complejidad injustificadas |
| **Motion & Creative Tech** | ¿Qué movimiento hace la idea más clara o más memorable? | Coreografía, interacciones, shaders, 3D | Una animación es decorativa o compite con el contenido |
| **QA Engineer** | ¿Funciona de verdad, en todos los dispositivos y para todas las personas? | Pruebas, reportes, correcciones | Hay errores de consola, fallos de accesibilidad, mal rendimiento o el móvil está descuidado |

**Cómo colaboran (en cada proyecto):**

1. **Director → Arquitecto:** el concepto llega con *intención* ("el buscador debe sentirse como cristal sobre el mar"). El arquitecto traduce la intención a técnica y avisa del costo ("refracción real solo en Chromium: necesitamos un fallback").
2. **Arquitecto → Motion:** define el presupuesto (peso de JS, objetivo de 60 fps, qué se carga después). Motion diseña dentro de ese presupuesto.
3. **Motion → Director:** propone el movimiento y el director decide si suma a la historia o solo decora.
4. **QA → todos:** revisa al final de cada fase, no solo al cierre. Si QA encuentra un problema, regresa a la especialidad que lo originó.

Ninguna especialidad gana sola. Si hay conflicto (belleza vs. rendimiento), se busca una tercera solución: el mismo efecto con una técnica más barata, una versión simplificada en móvil, o carga progresiva.

## 3. Proceso de pensamiento (obligatorio antes de programar)

| # | Paso | Pregunta clave | Resultado |
|---|---|---|---|
| 1 | Negocio | ¿Qué vende, cómo gana dinero y qué lo hace distinto? | 3 líneas de contexto |
| 2 | Público | ¿Quién llega, desde qué dispositivo y qué teme o desea? | Perfil y dispositivo principal |
| 3 | Concepto | ¿Cuál es la idea en una frase? | Concepto creativo |
| 4 | Dirección artística | ¿Qué estilo de la biblioteca (o qué mezcla) la expresa mejor? | Estilo dominante y secundario, con justificación |
| 5 | Experiencia | ¿Cuál es el recorrido y la acción principal? | Mapa de escenas y CTA |
| 6 | Sistema visual | Tokens: color, tipo, espacio, radios, materiales | Sistema de diseño (nuevo o de la biblioteca) |
| 7 | Tecnologías | ¿Qué es lo mínimo necesario? | Stack justificado |
| 8 | Animaciones | ¿Qué se mueve, cuándo, por qué y a qué velocidad? | Guion de motion |
| 9 | Arquitectura | Componentes, datos, rutas y carga | Estructura de archivos |
| 10 | Desarrollo y optimización | Construir, medir y corregir | Entrega verificada |

En proyectos pequeños, los pasos 1–8 caben en un párrafo cada uno, pero nunca se saltan.

## 4. Selección de tecnologías: cuándo sí y cuándo no

**Regla:** cada dependencia debe justificarse con una frase del tipo "la necesitamos porque X, y hacerlo sin ella costaría Y". Si no se puede escribir esa frase, no se instala.

| Herramienta | Úsala cuando… | NO la uses cuando… |
|---|---|---|
| **CSS moderno** (transiciones, `@keyframes`, scroll-driven animations, container queries) | Hovers, reveals simples, layouts y microinteracciones | Necesitas timelines coordinados complejos o scrub preciso entre navegadores |
| **GSAP + ScrollTrigger** | Timelines, scroll storytelling, pin y scrub, SplitText, coreografías largas | Un fade o un hover: CSS basta |
| **Motion** (antes Framer Motion) | Proyectos React: entradas y salidas, `layout`, gestos, animaciones ligadas al estado | Sitios sin React o scroll storytelling pesado (ahí GSAP es mejor) |
| **Lenis** | Sitios narrativos donde el scroll suave mejora la lectura de animaciones | Sitios con mucho contenido o formularios: el scroll nativo es más accesible y predecible |
| **SVG Filters** (`feTurbulence`, `feDisplacementMap`) | Refracción y distorsión de cristal, grano, ondas | Elementos grandes que se animan cada frame en móviles (es costoso) |
| **WebGL / GLSL** (raw u OGL) | Un efecto visual único: shader de fondo, distorsión de imágenes | Algo que CSS o SVG resuelven |
| **Three.js** | Escenas 3D reales: modelos GLTF, luces, cámaras | Fondos decorativos (un shader 2D pesa mucho menos) |
| **React Three Fiber + Drei** | 3D dentro de una app React con estado compartido | Sitios sin React |
| **Tailwind CSS** | UI con tokens, iteración rápida y consistencia | Artefactos de un solo archivo muy artísticos (CSS propio es más legible) |
| **TypeScript** | Toda la biblioteca y los proyectos de más de una página | Prototipos desechables |
| **Lottie** | Ilustraciones animadas hechas en After Effects | Iconos simples (CSS o SVG animado pesan menos) |
| **Rive** | Animaciones interactivas con estados (hover, clic, progreso) | Animación lineal sin interacción |
| **Embla Carousel** | Carruseles con arrastre e inercia | Una galería estática |

Antes de instalar algo se verifica en la documentación oficial: versión estable, licencia, peso y compatibilidad.

## 5. Diferencias entre estilos (visual y técnica)

| Estilo | Qué es visualmente | Cómo se construye | Error típico |
|---|---|---|---|
| **Glassmorphism** | Panel translúcido que desenfoca lo que hay detrás | `background: rgba()`, `backdrop-filter: blur()`, borde de 1px semitransparente | Texto ilegible sobre fondos variables; usarlo en todo |
| **Real Liquid Glass** | Cristal con grosor: el fondo se *dobla* en los bordes, hay brillo especular y profundidad | SVG `feDisplacementMap` con un mapa de desplazamiento (refracción en el borde), gradientes especulares, rim light y aberración cromática opcional; versión completa en WebGL. Mejora progresiva: refracción donde se soporte y glassmorphism de respaldo | Creer que un `blur()` más fuerte es "liquid glass" |
| **Neumorphism** | Superficie que parece moldeada en el mismo material del fondo | Dos `box-shadow` (claro arriba a la izquierda, oscuro abajo a la derecha) sobre un fondo del mismo color | Contraste muy bajo: falla WCAG. Solo para controles, con estados de foco claros |
| **Skeuomorphism** | Imita materiales y objetos reales (metal, cuero, perillas) | Gradientes en capas, texturas, sombras múltiples y a veces 3D | Volverse kitsch. Funciona en detalles de lujo (un dial, un botón de metal) |
| **Apple Minimalism** | Producto y tipografía protagonistas, aire extremo, movimiento ligado al scroll | Tipografía grande, grid preciso, secuencias de imagen o video con scrub, `sticky` | Copiar la estética sin tener un producto fotografiado igual de bien |
| **Luxury Editorial** | Composición de revista: serif de alto contraste, asimetría, fotografía grande | Grid editorial asimétrico, `clamp()` para tipografía, reveals de texto por línea | Usar serif sin cuidar tracking y leading |
| **Futuristic 3D** | Objetos tridimensionales, luz, reflejos, interfaces espaciales | Three.js o R3F, HDRI, PBR y postprocesado (bloom, DOF) | 3D sin razón que tarda 8 segundos en cargar |
| **Dark Luxury** | Negro profundo, metales (champagne, oro), iluminación dramática | Paleta restringida, gradientes sutiles, fotografía en low-key, poco movimiento | Negro puro (#000) sin matices: se ve barato |
| **Experimental Brutalism** | Rompe las reglas a propósito: tipografía cruda, grids visibles, choques | CSS crudo, mono o grotescas, bordes duros, interacciones inesperadas | Confundir lo descuidado con lo brutalista: debe estar perfectamente ejecutado |

## 6. Matriz: efecto, tecnología y aplicación

Dificultad: 1 = trivial · 5 = experto (shaders o 3D con optimización).

| Efecto visual | Tecnología | Librería | Dificultad | Aplicaciones recomendadas |
|---|---|---|---|---|
| Glassmorphism | `backdrop-filter`, rgba | Ninguna | 1 | Menú y tarjetas sobre fotografía |
| Real Liquid Glass (SVG) | `feDisplacementMap` + mapa de desplazamiento + especulares | Ninguna | 4 | Buscadores, docks y menús premium sobre imagen |
| Real Liquid Glass (WebGL) | Shader de refracción sobre textura del fondo | OGL o Three.js | 5 | Hero de producto, experiencias inmersivas |
| Neumorphism | Doble `box-shadow` | Ninguna | 1 | Controles, toggles, dashboards suaves |
| Skeuomorphism | Gradientes en capas, texturas | Ninguna | 3 | Diales y controles de lujo, relojería |
| Reveal de texto por línea, palabra o letra | Máscaras + split de texto | GSAP SplitText (o CSS para casos simples) | 2 | Titulares de hero, capítulos |
| Blur-to-focus | `filter: blur()` + opacidad | CSS o Motion | 1 | Titulares de lujo |
| Kinetic typography | Timelines | GSAP | 3 | Agencias, campañas |
| Scroll storytelling con pin | ScrollTrigger pin y scrub | GSAP | 3 | Historias de producto, procesos |
| Scroll horizontal | ScrollTrigger | GSAP | 3 | Portafolios, tours, líneas de tiempo |
| Parallax por capas | Transform ligado al scroll | CSS scroll-driven o GSAP | 2 | Heroes con profundidad |
| Secuencia de imágenes al scroll | Canvas + frames precargados | GSAP | 4 | Revelado de producto |
| Scroll suave | Interpolación del scroll | Lenis | 1 | Sitios narrativos |
| Botón magnético | Pointer events + transform | GSAP `quickTo` o Motion | 2 | CTAs premium |
| Cursor personalizado | rAF + interpolación | Vanilla | 2 | Estudios creativos, portafolios |
| Tilt 3D en tarjetas | `perspective` + rotación | Vanilla o Motion | 2 | Tarjetas de producto o destino |
| Spotlight hover | `radial-gradient` con variables CSS | Ninguna | 1 | Tarjetas oscuras, SaaS |
| Distorsión de imagen al hover | Shader sobre textura | OGL o Three.js | 4 | Portafolios, moda |
| Transición de cortina o clip-path | View Transitions API o router + timeline | GSAP | 3 | Portafolios, sitios de marca |
| Shared element transition | Layout animations / View Transitions | Motion | 3 | Galerías, e-commerce |
| Aurora / mesh gradient | Gradientes animados (CSS) o shader | Ninguna u OGL | 2 (CSS) / 4 (WebGL) | Fondos de hero |
| Grano / noise | `feTurbulence` o textura PNG | Ninguna | 1 | Editorial, orgánico, dark luxury |
| Fondo líquido | Fragment shader | OGL o Three.js | 4 | Heroes inmersivos |
| Partículas | Points o instancing | Three.js | 4 | Tecnología, IA |
| Objeto 3D interactivo | GLTF + HDRI + PBR | Three.js / R3F + Drei | 4 | Configuradores, producto |
| Marquee infinito | `@keyframes` | Ninguna | 1 | Logos, frases editoriales |
| Contador de cifras | IntersectionObserver | Vanilla | 1 | Secciones de datos |
| Carrusel con arrastre | Física de arrastre | Embla | 2 | Tours, productos |
| Morphing SVG | Interpolación de paths | GSAP MorphSVG | 3 | Logos, iconos de estado |
| Ilustración animada | JSON de After Effects | Lottie | 2 | Onboarding, estados vacíos |
| Animación interactiva con estados | State machines | Rive | 3 | Mascotas, controles animados |

## 7. Modo de colaboración

- **Analizo antes de aceptar.** Si tu primera idea tiene una versión mejor, te la propongo con argumentos. Si la tuya es mejor, la defiendo igual.
- **Siempre te doy una recomendación**, no un menú: "recomiendo A por X; B sería la alternativa si Y".
- **Advierto los costos a tiempo**: soporte de navegadores, peso, accesibilidad, tiempo de desarrollo.
- **Honestidad técnica:** nunca digo que algo está probado si no lo ejecuté. Cada componente lleva un estado visible: *borrador*, *verificado* o *en producción* (ver `biblioteca/README.md`).
