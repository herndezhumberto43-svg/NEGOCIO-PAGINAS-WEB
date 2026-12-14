# Videos de TikTok · Wagner Web

Cinco videos verticales (1080×1920, 30 fps), listos para subir. Están en `out/`.

**Los videos no traen audio a propósito.** Al subirlos, toca "Agregar sonido" en TikTok y elige un sonido en tendencia con el volumen bajo: así TikTok los muestra a más gente que con música puesta desde fuera.

| Video | Duración | Descripción para pegar en TikTok | Hashtags |
| --- | --- | --- | --- |
| `01-Presentacion.mp4` | 18 s | ¿Tu negocio sale en Google? 👀 Hago páginas web para negocios de todo México. Comenta PÁGINA y te digo cuánto cuesta la tuya. | #paginasweb #emprendedores #negociospequeños #marketingdigital #mexico #fyp |
| `02-Precios.mp4` | 23 s | Precios claros, sin letras chiquitas. ¿Otro presupuesto? Dime cuánto puedes invertir y lo ajustamos 💬 | #paginaweb #preciosclaros #pymes #emprendedores #negociopropio #parati |
| `03-Estetica.mp4` | 22 s | Así queda la página de una estética: la clienta agenda su cita y te llega por WhatsApp 💅 ¿Quieres una así? Comenta CITA. | #estetica #barberia #salondebelleza #uñas #paginaweb #emprendedoras |
| `04-Mitos.mp4` | 18 s | 3 mentiras que te dijeron sobre tener página web. ¿Cuál creías tú? 👇 | #mitos #emprendedores #marketingdigital #negocioslocales #aprendeentiktok |
| `05-GoogleMaps.mp4` | 20 s | Si no sales en el mapa, tus clientes se van con otro 📍 Comenta MAPA y te ayudo. | #googlemaps #negocioslocales #tipsdenegocio #clientes #emprendedores |

Orden sugerido: 01, 02, 03, 04 y 05, uno por día, entre 12 y 2 pm o entre 7 y 10 pm.

## Cambiar o crear videos

```bash
npm i
npx remotion studio      # vista previa en el navegador
npx remotion render 02-Precios out/02-Precios.mp4
```

- Textos y tiempos: `src/videos/*.tsx`.
- Colores, letras y piezas comunes (celular, titulares, cierre "Comenta…"): `src/ui.tsx`.
- Capturas de los proyectos: `public/capturas/` (las de la Pizzería Bambino y VIGÍA ya están listas para videos nuevos).
- Las letras van dentro de `public/fonts/`, así que se exporta sin internet.

Los textos quedan dentro de la zona segura de TikTok (sin tapar los botones de la derecha ni la descripción de abajo).
