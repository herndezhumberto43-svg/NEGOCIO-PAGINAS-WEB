// Exporta todos los videos (o los que coincidan con un filtro) a out/<id>.mp4
// Uso: node scripts/exportar.mjs            → todos
//      node scripts/exportar.mjs "^0[1-5]"  → solo los que coincidan
// OUT_DIR=otra/carpeta cambia dónde se guardan.
import { bundle } from "@remotion/bundler";
import { getCompositions, renderMedia } from "@remotion/renderer";
import { existsSync } from "node:fs";
import path from "node:path";

const filter = process.argv[2];
const local = "/opt/pw-browsers/chromium_headless_shell";
const browserExecutable = existsSync(local) ? local : null;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const comps = await getCompositions(serveUrl, { browserExecutable });
for (const c of comps) {
  if (filter && !new RegExp(filter).test(c.id)) continue;
  const t0 = Date.now();
  await renderMedia({ composition: c, serveUrl, codec: "h264", crf: 22, audioBitrate: "160k", outputLocation: `${process.env.OUT_DIR ?? "out"}/${c.id}.mp4`, browserExecutable, concurrency: 4 });
  console.log(`listo ${c.id} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}
