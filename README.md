# Wagner Web

Páginas web, publicidad y herramientas para negocios. Todas las páginas y apps del negocio en un solo lugar (última versión de cada una).

## Páginas del negocio

| Carpeta | Qué es |
| --- | --- |
| `index.html` | **Página principal de Wagner Web**: tres proyectos reales destacados (uno por paquete: Pizzería Fuoco, La Palapa del Puerto y La Chispita), paquetes y precios, cómo trabajo, preguntas y contacto. |
| `demos/pro.html` | Panel de ejemplo (ventas, inventario y fiados) que se enlaza desde el paquete Pro. |
| `muestras/` | **Página de muestra** con los 7 proyectos: captura, qué incluye y enlace a cada uno. Se abre con `muestras/index.html`. |

## Proyectos

Por respeto a los negocios, los nombres, teléfonos, direcciones, correos y nombres de quienes dejaron reseñas se cambiaron por datos de ejemplo. Los botones de WhatsApp y llamada llevan al número del negocio de páginas (999 659 2548).

| Carpeta | Muestra (nombre de ejemplo) | Tipo | Abrir |
| --- | --- | --- | --- |
| `proyectos/la-palapa-del-puerto/` | La Palapa del Puerto, marisquería | Página con menú y pedidos por llamada | `index.html` (se genera con `python3 src/build.py`) |
| `proyectos/carnitas-el-cazo-de-oro/` | Carnitas El Cazo de Oro | Página con pedidos y reservaciones por WhatsApp | `index.html` |
| `proyectos/estetica-marisol/` | Estética Marisol | Página con citas por WhatsApp | `index.html` |
| `proyectos/pizzeria-bambino/` | Pizzería Bambino | Página con pedidos por WhatsApp | `index.html` |
| `proyectos/pizzeria-fuoco/` | Pizzería Fuoco (ya era de ejemplo) | Página de una sección | `index.html` |
| `proyectos/vigia-seguridad/` | VIGÍA Tecnología & Seguridad | Página con catálogo de servicios y cotizaciones. Se quitó la animación de entrada que bloqueaba la página 2.3 s; queda el botón "Repetir escaneo" en el pie. | `index.html` |
| `proyectos/la-chispita-tienda-app/` | La Chispita (tienda familiar, nombre real) | App de tienda en línea (PWA) con carrito, pedidos a WhatsApp y modo administrador | Necesita Cloudflare (ver su README). Versión de la rama `claude/registro-rapido-179703575122731`. |

## Lo que no se incluyó

- **Estética Automotriz Pitbull y Punto Antojo:** sus repositorios están vacíos; todavía no tienen página.
- **Taquería El Corralón:** solo tiene una guía para prospectar, no página.
- **Anuncios y videos de La Chispita, logos, tarjetas y documentos:** no son páginas ni apps.
- **Proyectos que no son del negocio:** trading, VFX, exposición escolar.
