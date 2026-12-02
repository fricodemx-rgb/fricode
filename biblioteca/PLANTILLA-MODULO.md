# NN · Nombre del módulo

> **Versión:** x.y.z · **Estado:** (el de `modulo.json`) · **Contrato:** `api.json` · **Cambios:** `CHANGELOG.md` · **QA:** `qa/reporte.md`

Cada módulo de la biblioteca documenta estos 12 campos. Los datos de rendimiento, accesibilidad y compatibilidad se copian del último reporte de QA real, nunca se estiman. Lo que no se probó dice **no probado**.

## 1. Nombre
Nombre del componente y cómo se llama en cada adaptador (elemento HTML, componente React, función del núcleo).

## 2. Descripción
Qué es, qué lo hace premium, **cuándo usarlo y cuándo NO**.

## 3. Tecnologías
| Tecnología | Para qué |
|---|---|

## 4. Dependencias
Cada una justificada en una frase, con versión y peso gzip. Si CSS o SVG lo resuelven, no hay dependencia. Incluye las variables `--fc-*` que consume.

## 5. Código fuente
| Ruta | Contenido |
|---|---|
| `core/…` | Núcleo: esquema, validación, anatomía, estilos, comportamiento |
| `html/…` | Adaptador HTML |
| `react/…` | Adaptador React |
| `demo.html` · `demo-react.html` · `revision.html` | Demos y banco de revisión |

## 6. Variantes visuales
| Variante | Anatomía | Hover / foco | Cuándo |
|---|---|---|---|

Referencia a las hojas `qa/revision/<estilo>.png`.

## 7. Propiedades configurables
| Prop | Atributo HTML | Tipo | Defecto | Efecto |
|---|---|---|---|---|

Y las variables CSS personalizables (forman parte del contrato).

## 8. Ejemplos de implementación
HTML/artefacto, React y, si aplica, núcleo solo. Con rutas de versión fija (`versiones/<modulo>/<versión>/`).

## 9. Compatibilidad
| Navegador | Estado (Probado / No probado) | Notas y fallback |
|---|---|---|

## 10. Rendimiento
Peso gzip por entrada contra el presupuesto, fps a CPU 1× y 4×, long tasks y degradación en gama baja o táctil.

## 11. Accesibilidad
Semántica, resultado de axe, teclado y foco, lectores de pantalla, movimiento reducido y objetivos táctiles.

## 12. Estado de verificación
| | |
|---|---|
| Estado declarado | … (¿respaldado por la evidencia?) |
| QA técnica | … |
| Evaluación del director | media y criterios bajos |
| Aprobación del usuario | Pendiente / fecha |
| Qué falta para el siguiente estado | … |
