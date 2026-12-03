# Imágenes por tipo de negocio

Regla del estudio (ver `CLAUDE.md`): **las secciones solo llevan imágenes que manda el usuario.** No se generan ilustraciones, escenas ni formas para usarlas como imagen. Si falta una imagen, el hueco se ve vacío y marcado como «Imagen pendiente».

## Dónde va cada imagen
```
imagenes/<giro>/<seccion>.<ext>
```
- `<giro>`: tipo de negocio, en minúsculas y con guiones (`despacho-fiscal`, `hotel-boutique`…).
- `<seccion>`: `hero`, `servicios`, `galeria-1`, `galeria-2`, `equipo`, `contacto`…
- `<ext>`: `jpg`, `jpeg`, `png`, `webp` o `avif`. Si hay varias, gana la primera de esa lista que exista.

Tamaño recomendado: `hero` de 2400 px de ancho como mínimo (horizontal); el resto, de 1600 px. Se cargan tal cual: comprímelas antes (≤ 400 KB cada una).

## Giros en uso
| Giro (carpeta) | Lo usa | Imágenes que pide | Estado |
|---|---|---|---|
| `despacho-fiscal` | Demo del módulo 02 · estilo Corporativo Azul | `hero` | Pendiente |
| `hotel-boutique` | Demo del módulo 02 · estilo Lujo Editorial | `hero` | Pendiente |
| `tours-aventura` | Demo del módulo 02 · estilo Aventura Bento | `hero` | Pendiente |
| `arquitectura` | Demo del módulo 02 · estilo Cinemático Surreal | `hero` | Pendiente |
| `software` | Demo del módulo 02 · estilo Fricode | `hero` | Pendiente |
| `tours-salinas` | Página de tours y reservas (dirección «Mapa vivo») | Catálogo completo en `imagenes/tours-salinas/README.md` | Pendiente de descarga (red bloqueada) |
| `turismo-cdmx` | `proyectos/celeste-cdmx` | `bellas-artes` (hero), `centro-historico`, `xochimilco`, `coyoacan`, `chapultepec`, `roma-condesa`, `antropologia`, `angel` (uso de cada una en `proyectos/celeste-cdmx/fotos.json`) | Pendiente |
| `dental` | `proyectos/pausa-dental` (página de ejemplo, v2) | `consultorio` (hero), `motivo-dolor`, `motivo-revision`, `motivo-roto`, `motivo-estetica`, `motivo-ninos`, `tratamiento`, `paso-llegada`, `paso-revision`, `paso-plan`, `paso-tratamiento`, `equipo`, `recepcion` (13) | Pendiente |

Para el **vidrio** (módulo 02) conviene un `hero` con zonas claras y oscuras y algo de detalle detrás de donde va el texto: es lo que hace que el material se lea como vidrio.
