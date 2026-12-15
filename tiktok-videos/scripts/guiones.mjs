// Genera GUIONES.md y guiones/<id>.txt a partir de los datos de los videos.
// Uso: node scripts/guiones.mjs
import { build } from "esbuild";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const out = path.resolve("node_modules/.guiones-data.mjs");
await build({ entryPoints: ["src/data/index.ts"], bundle: true, format: "esm", platform: "node", outfile: out, logLevel: "error" });
const { VIDEOS } = await import(out + "?" + Date.now());

const FPS = 30, TRANS = 12;
const MIN = { hook: 70, cta: 110, phone: 150, site: 160, chat: 150, list: 120, stat: 100, split: 140, search: 150, price: 130, steps: 140, quiz: 140, calendar: 140, dashboard: 140, grid: 120, myth: 120, receipt: 140, notif: 140, map: 140 };
const frames = (s) => Math.max(MIN[s.type] ?? 90, Math.round((s.say.trim().split(/\s+/).length / 2.5) * FPS) + 20);
const ts = (f) => { const s = Math.round(f / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

mkdirSync("guiones", { recursive: true });
let md = "# Guiones para voz · 55 videos de TikTok\n\nLos videos traen solo efectos de sonido, sin música. Graba tu voz leyendo el diálogo; los tiempos dicen en qué segundo empieza cada parte para que coincida con lo que se ve en pantalla.\n\n**Cómo ponerle tu voz en TikTok:** sube el video → toca **Voz en off** (el micrófono) → graba leyendo el guion → baja un poco el volumen del sonido original si hace falta.\n\n";
for (const v of VIDEOS) {
  let start = 0;
  const lines = v.scenes.map((s) => { const l = `[${ts(start)}] ${s.say}`; start += frames(s) - TRANS; return l; });
  const total = v.scenes.reduce((a, s) => a + frames(s), 0) - (v.scenes.length - 1) * TRANS;
  const txt = `${v.id} · ${v.title} (${ts(total)})\n\nDIÁLOGO PARA VOZ\n${lines.join("\n")}\n\nDESCRIPCIÓN\n${v.caption}\n\nHASHTAGS\n${v.tags}\n`;
  writeFileSync(`guiones/${v.id}.txt`, txt);
  md += `---\n\n## ${v.id} · ${v.title} · ${ts(total)}\n\n**Diálogo:**\n\n${lines.map((l) => `- ${l}`).join("\n")}\n\n**Descripción:** ${v.caption}\n\n**Hashtags:** ${v.tags}\n\n`;
}
writeFileSync("GUIONES.md", md);

// Solo los diálogos, para leerlos al grabar.
let dl = "# Diálogos para grabar tu voz\n\nUn bloque por video. El número entre corchetes es el segundo del video en que empieza cada frase.\n\n";
for (const v of VIDEOS) {
  let start = 0;
  const lines = v.scenes.map((s) => { const l = `[${ts(start)}] ${s.say}`; start += frames(s) - TRANS; return l; });
  dl += `## ${v.id.slice(0, 2)} · ${v.title}\n\n${lines.join("  \n")}\n\n`;
}
writeFileSync("DIALOGOS.md", dl);
console.log("ok", VIDEOS.length, "guiones");
