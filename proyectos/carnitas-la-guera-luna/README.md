# Carnitas estilo Michoacán · La Güera Luna

Sitio web de una sola página (HTML + CSS + JS, sin dependencias) para **Carnitas estilo Michoacán la Güera Luna**, C. 140 #587, Nora Quintana, 97238 Mérida, Yuc.

## Funciones
- Estado **Abierto / Cerrado en vivo** (hora de Mérida) y horario con el día de hoy resaltado.
- **Menú** del letrero: maciza, cuerito, buche, orejita, surtido · tacos, tortas, quesadillas y por gramaje (tarjetas que se deslizan con el dedo o el mouse).
- **Pedidos**: carrito, para recoger, a domicilio o en el local, hora y notas → se envía a WhatsApp.
- **Reservaciones**: personas, día (los martes aparecen bloqueados) y hora → se envía a WhatsApp.
- **Reseñas** reales de Google Maps (carrusel automático), **galería** con visor que se desliza, horas concurridas, servicios, **mapa** y botón de cómo llegar.
- Botones de WhatsApp, Facebook, Instagram y llamada; barra inferior en celulares; vibración al tocar y animaciones.

## Datos que se deben completar
En `js/app.js`, objeto `CONFIG`:
- `facebook` e `instagram`: pegar los enlaces oficiales. Mientras estén vacíos, los botones abren una búsqueda del negocio en esa red.
- `whatsapp`: se usa el teléfono de la ficha de Google (983 339 5942). Hay que confirmar que ese número tiene WhatsApp.

## Fuente de la información
Todo sale de la ficha de Google Maps que aparece en el video: nombre, 4.9★ (37 reseñas), $100–200 por persona, horario, dirección, teléfono, servicios, reseñas y fotos. No se inventaron precios: la página invita a pedirlos por WhatsApp.

## Publicar
Es un sitio estático: se puede subir tal cual a GitHub Pages, Netlify o Vercel.
