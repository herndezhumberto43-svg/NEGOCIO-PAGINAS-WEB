# Videos de TikTok · Wagner Web

55 videos verticales (1080×1920, 30 fps) con efectos de sonido (sin música, para que pongas tu voz o un sonido de TikTok), listos para subir. Están en `out/`.

- **Solo los diálogos:** `DIALOGOS.md`.
- **Guiones para voz, descripción y hashtags:** `GUIONES.md` (todos juntos) o `guiones/<video>.txt` (uno por video). Cada línea trae el segundo en que empieza, para que tu voz coincida con lo que se ve.
- **Para ponerle tu voz en TikTok:** sube el video → **Voz en off** (el micrófono) → graba leyendo el guion.
- **Efectos de sonido:** originales, sintetizados con `scripts/sonidos.py` (sin derechos de terceros). El script también genera 8 pistas de música, que ya no se usan en los videos.

## Cómo está hecho

| Carpeta | Qué hay |
| --- | --- |
| `src/data/` | Los 55 videos: escenas, textos y diálogo de cada uno. Aquí se cambian textos o se agregan videos. |
| `src/engine/themes.ts` | 35 estilos visuales por tipo de negocio (dental, pizarrón, solar, agua, vivero, taquería, gimnasio, abogado…). |
| `src/engine/scenes.tsx` | 21 tipos de escena: chat de WhatsApp, búsqueda en Google, página de ejemplo en celular, agenda, panel, mapa, ticket, quiz, notificaciones, antes/después, precios, pasos… |
| `src/engine/deco.tsx` | Fondos animados de cada estilo (burbujas, hojas, sol, papel picado, confeti, radar…). |
| `public/` | Capturas de los proyectos reales, letras y sonidos. |

La duración de cada escena se calcula con su diálogo (unas 2.5 palabras por segundo), así que el video siempre dura lo que tarda en leerse.

## Comandos

```bash
npm i
npx remotion studio                  # vista previa en el navegador
node scripts/exportar.mjs            # exporta los 55 videos a out/
node scripts/exportar.mjs "^06"      # exporta solo el 06
node scripts/guiones.mjs             # vuelve a generar GUIONES.md y guiones/
python3 scripts/sonidos.py           # vuelve a generar música y efectos (numpy + ffmpeg)
```

Para un video nuevo: copia uno de `src/data/*.ts`, cambia `id`, `theme`, escenas y `say` (el diálogo), y exporta.
