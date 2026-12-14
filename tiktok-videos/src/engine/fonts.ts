import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Todas las letras van en public/fonts: se exporta sin internet.
const FILES: Record<string, string[]> = {
  Archivo: ["700", "800", "900"],
  Inter: ["400", "500", "600"],
  Poppins: ["400", "600", "700", "800", "900"],
  Nunito: ["400", "600", "700", "800", "900"],
  "Playfair Display": ["400", "700", "800", "900"],
  Fraunces: ["400", "700", "800", "900"],
  "DM Serif Display": ["400"],
  "Space Grotesk": ["400", "500", "700"],
  "JetBrains Mono": ["400", "700", "800"],
  "Bebas Neue": ["400"],
  Anton: ["400"],
  Caveat: ["400", "700"],
  "Permanent Marker": ["400"],
  Righteous: ["400"],
};

for (const [family, weights] of Object.entries(FILES)) {
  const slug = family.toLowerCase().replace(/ /g, "-");
  for (const w of weights) {
    loadFont({ family, weight: w, url: staticFile(`fonts/${slug}-latin-${w}-normal.woff2`) });
  }
}

export const EMOJI = '"Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji"';
export const ff = (family: string) => `"${family}", ${EMOJI}, sans-serif`;
