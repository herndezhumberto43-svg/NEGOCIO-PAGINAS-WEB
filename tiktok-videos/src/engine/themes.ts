import { ff } from "./fonts";

export type Deco =
  | "glow" | "sparkle" | "paper" | "chalk" | "sun" | "bubbles" | "leaves" | "picado"
  | "neon" | "lines" | "grid" | "paws" | "hazard" | "blueprint" | "waves" | "dots"
  | "barber" | "bokeh" | "petals" | "confetti" | "steam" | "radar" | "plus" | "none" | "stars";

export type Transition = "fade" | "slide" | "wipe" | "flip" | "clock" | "slideUp";
export type Music = "pop" | "lofi" | "corporativo" | "cumbia" | "calma" | "trap" | "jugueton" | "energia";

export type Theme = {
  bg: string; // fondo (puede ser degradado)
  fg: string;
  muted: string;
  accent: string;
  accentFg: string; // texto sobre el color de acento
  card: string;
  cardFg: string;
  line: string;
  head: string; // familia de titulares
  headWeight: number;
  body: string;
  upper?: boolean;
  italicAccent?: boolean;
  radius: number;
  deco: Deco;
  decoColor?: string;
  transition: Transition;
  music: Music;
  phone: string; // color del marco del celular
};

const T = (t: Omit<Theme, "radius" | "phone"> & Partial<Pick<Theme, "radius" | "phone">>): Theme => ({
  radius: 28,
  phone: "#16181c",
  ...t,
});

export const THEMES = {
  wagner: T({ bg: "#07080a", fg: "#f5f6f7", muted: "#a3a9b3", accent: "#ff5a1f", accentFg: "#fff", card: "#0f1114", cardFg: "#f5f6f7", line: "#23272e", head: ff("Archivo"), headWeight: 900, body: ff("Inter"), deco: "glow", transition: "fade", music: "pop" }),
  marcador: T({ bg: "#ffffff", fg: "#0a0a0a", muted: "#525252", accent: "#ff4d00", accentFg: "#ffffff", card: "#f4f4f5", cardFg: "#0a0a0a", line: "#e4e4e7", head: ff("Poppins"), headWeight: 900, body: ff("Poppins"), deco: "none", transition: "slide", music: "pop", radius: 20 }),
  dental: T({ bg: "linear-gradient(180deg,#f2fbfa,#e3f4f7)", fg: "#0f2a3a", muted: "#4b6575", accent: "#14b8a6", accentFg: "#fff", card: "#ffffff", cardFg: "#0f2a3a", line: "#cfe7ea", head: ff("Poppins"), headWeight: 800, body: ff("Poppins"), deco: "sparkle", decoColor: "#14b8a6", transition: "slideUp", music: "calma", radius: 36, phone: "#0f2a3a" }),
  cuaderno: T({ bg: "#fffdf3", fg: "#1e293b", muted: "#475569", accent: "#2563eb", accentFg: "#fff", card: "#ffffff", cardFg: "#1e293b", line: "#bfdbfe", head: ff("Caveat"), headWeight: 700, body: ff("Nunito"), deco: "paper", transition: "flip", music: "jugueton", radius: 18, phone: "#1e293b" }),
  pizarron: T({ bg: "radial-gradient(circle at 50% 40%,#2c5a3f,#173524)", fg: "#f1f5e9", muted: "#c8d5c0", accent: "#fde047", accentFg: "#173524", card: "rgba(255,255,255,0.08)", cardFg: "#f1f5e9", line: "rgba(255,255,255,0.25)", head: ff("Caveat"), headWeight: 700, body: ff("Nunito"), deco: "chalk", transition: "wipe", music: "lofi", radius: 16 }),
  solar: T({ bg: "linear-gradient(180deg,#0b1d3a 0%,#123a6b 60%,#f59e0b 140%)", fg: "#ffffff", muted: "#bfd3f2", accent: "#fbbf24", accentFg: "#0b1d3a", card: "rgba(255,255,255,0.1)", cardFg: "#fff", line: "rgba(255,255,255,0.2)", head: ff("Space Grotesk"), headWeight: 700, body: ff("Space Grotesk"), deco: "sun", transition: "clock", music: "energia" }),
  agua: T({ bg: "linear-gradient(180deg,#e0f7ff,#b3e8fb)", fg: "#063b5c", muted: "#2f6a8a", accent: "#0284c7", accentFg: "#fff", card: "#ffffff", cardFg: "#063b5c", line: "#bae6fd", head: ff("Nunito"), headWeight: 900, body: ff("Nunito"), deco: "bubbles", decoColor: "#38bdf8", transition: "slideUp", music: "pop", radius: 40, phone: "#063b5c" }),
  vivero: T({ bg: "linear-gradient(180deg,#f3f7ec,#e2ecd3)", fg: "#1f3b16", muted: "#4d6b40", accent: "#4d7c0f", accentFg: "#fff", card: "#fffdf7", cardFg: "#1f3b16", line: "#cfdcbc", head: ff("Fraunces"), headWeight: 800, body: ff("Nunito"), deco: "leaves", transition: "fade", music: "lofi", radius: 32, phone: "#1f3b16", italicAccent: true }),
  taqueria: T({ bg: "#facc15", fg: "#111111", muted: "#3f3f00", accent: "#dc2626", accentFg: "#fff", card: "#111111", cardFg: "#facc15", line: "#111", head: ff("Anton"), headWeight: 400, body: ff("Poppins"), upper: true, deco: "picado", transition: "slide", music: "cumbia", radius: 8 }),
  gym: T({ bg: "#050505", fg: "#ffffff", muted: "#a1a1aa", accent: "#a3e635", accentFg: "#050505", card: "#111111", cardFg: "#fff", line: "#27272a", head: ff("Bebas Neue"), headWeight: 400, body: ff("Space Grotesk"), upper: true, deco: "neon", decoColor: "#a3e635", transition: "wipe", music: "trap", radius: 6 }),
  abogado: T({ bg: "linear-gradient(180deg,#0f1e3d,#0a1428)", fg: "#f4efe3", muted: "#b7b2a5", accent: "#c9a227", accentFg: "#0f1e3d", card: "rgba(255,255,255,0.05)", cardFg: "#f4efe3", line: "rgba(201,162,39,0.4)", head: ff("Playfair Display"), headWeight: 700, body: ff("Inter"), deco: "lines", decoColor: "#c9a227", transition: "fade", music: "corporativo", radius: 4, italicAccent: true }),
  contador: T({ bg: "#ffffff", fg: "#0f172a", muted: "#475569", accent: "#16a34a", accentFg: "#fff", card: "#f8fafc", cardFg: "#0f172a", line: "#e2e8f0", head: ff("JetBrains Mono"), headWeight: 800, body: ff("Inter"), deco: "grid", decoColor: "#e2e8f0", transition: "slide", music: "corporativo", radius: 10 }),
  veterinaria: T({ bg: "#fff4e6", fg: "#3b2414", muted: "#7a5a43", accent: "#f97316", accentFg: "#fff", card: "#ffffff", cardFg: "#3b2414", line: "#fed7aa", head: ff("Nunito"), headWeight: 900, body: ff("Nunito"), deco: "paws", transition: "slideUp", music: "jugueton", radius: 44, phone: "#3b2414" }),
  taller: T({ bg: "#18181b", fg: "#fafafa", muted: "#a1a1aa", accent: "#facc15", accentFg: "#18181b", card: "#27272a", cardFg: "#fafafa", line: "#3f3f46", head: ff("Anton"), headWeight: 400, body: ff("Space Grotesk"), upper: true, deco: "hazard", transition: "wipe", music: "energia", radius: 4 }),
  plano: T({ bg: "#0b3a6e", fg: "#e8f1ff", muted: "#a9c3e6", accent: "#ffd166", accentFg: "#0b3a6e", card: "rgba(255,255,255,0.08)", cardFg: "#e8f1ff", line: "rgba(255,255,255,0.3)", head: ff("Space Grotesk"), headWeight: 700, body: ff("Space Grotesk"), deco: "blueprint", transition: "slide", music: "energia", radius: 2 }),
  inmobiliaria: T({ bg: "#f7f3ec", fg: "#1c1917", muted: "#57534e", accent: "#b45309", accentFg: "#fff", card: "#ffffff", cardFg: "#1c1917", line: "#e7e0d4", head: ff("DM Serif Display"), headWeight: 400, body: ff("Inter"), deco: "lines", decoColor: "#d6c7ae", transition: "fade", music: "corporativo", radius: 6 }),
  mariscos: T({ bg: "linear-gradient(180deg,#0369a1,#075985 60%,#0c4a6e)", fg: "#ffffff", muted: "#bae6fd", accent: "#fde68a", accentFg: "#0c4a6e", card: "rgba(255,255,255,0.12)", cardFg: "#fff", line: "rgba(255,255,255,0.25)", head: ff("Righteous"), headWeight: 400, body: ff("Nunito"), deco: "waves", transition: "slideUp", music: "cumbia", radius: 30 }),
  panaderia: T({ bg: "#fdf0d5", fg: "#4a2511", muted: "#7c4a2b", accent: "#c2410c", accentFg: "#fff", card: "#fffaf0", cardFg: "#4a2511", line: "#f2d7a8", head: ff("Fraunces"), headWeight: 900, body: ff("Nunito"), deco: "dots", decoColor: "#e9c48a", transition: "flip", music: "lofi", radius: 26, italicAccent: true }),
  barberia: T({ bg: "#141414", fg: "#f3ead8", muted: "#b8ad98", accent: "#d63a3a", accentFg: "#fff", card: "#1f1f1f", cardFg: "#f3ead8", line: "#333", head: ff("Bebas Neue"), headWeight: 400, body: ff("Inter"), upper: true, deco: "barber", transition: "slide", music: "trap", radius: 4 }),
  salud: T({ bg: "linear-gradient(180deg,#f1f4ff,#e6ebff)", fg: "#1e1b4b", muted: "#4f4c7a", accent: "#4f46e5", accentFg: "#fff", card: "#ffffff", cardFg: "#1e1b4b", line: "#d9dcf7", head: ff("Poppins"), headWeight: 700, body: ff("Poppins"), deco: "bokeh", decoColor: "#a5b4fc", transition: "fade", music: "calma", radius: 34, phone: "#1e1b4b" }),
  flores: T({ bg: "linear-gradient(180deg,#fff1f5,#fde2ec)", fg: "#4a0d26", muted: "#86415d", accent: "#db2777", accentFg: "#fff", card: "#ffffff", cardFg: "#4a0d26", line: "#f9c6d9", head: ff("Playfair Display"), headWeight: 800, body: ff("Nunito"), deco: "petals", transition: "fade", music: "calma", radius: 40, phone: "#4a0d26", italicAccent: true }),
  fiesta: T({ bg: "linear-gradient(160deg,#4c1d95,#7e22ce)", fg: "#ffffff", muted: "#e9d5ff", accent: "#facc15", accentFg: "#3b0764", card: "rgba(255,255,255,0.12)", cardFg: "#fff", line: "rgba(255,255,255,0.25)", head: ff("Righteous"), headWeight: 400, body: ff("Poppins"), deco: "confetti", transition: "clock", music: "pop", radius: 30 }),
  industria: T({ bg: "#0b1220", fg: "#e2e8f0", muted: "#94a3b8", accent: "#38bdf8", accentFg: "#0b1220", card: "#111a2e", cardFg: "#e2e8f0", line: "#1e293b", head: ff("Space Grotesk"), headWeight: 700, body: ff("Inter"), deco: "grid", decoColor: "#16233b", transition: "slide", music: "corporativo", radius: 12 }),
  cafe: T({ bg: "#2a1b12", fg: "#f6e8d6", muted: "#c9ae92", accent: "#e09b3d", accentFg: "#2a1b12", card: "#3a2619", cardFg: "#f6e8d6", line: "#4a3324", head: ff("DM Serif Display"), headWeight: 400, body: ff("Nunito"), deco: "steam", transition: "fade", music: "lofi", radius: 22 }),
  tech: T({ bg: "radial-gradient(circle at 70% 10%,#2e1065,#050816 60%)", fg: "#f5f3ff", muted: "#a5a3c9", accent: "#8b5cf6", accentFg: "#fff", card: "#0f0c24", cardFg: "#f5f3ff", line: "#272350", head: ff("Space Grotesk"), headWeight: 700, body: ff("Inter"), deco: "stars", transition: "flip", music: "energia", radius: 22 }),
  playa: T({ bg: "linear-gradient(180deg,#22d3ee,#a5f3fc 55%,#fde68a)", fg: "#083344", muted: "#155e75", accent: "#f97316", accentFg: "#fff", card: "rgba(255,255,255,0.85)", cardFg: "#083344", line: "#cffafe", head: ff("Playfair Display"), headWeight: 900, body: ff("Nunito"), deco: "waves", decoColor: "#ffffff", transition: "slideUp", music: "calma", radius: 34, phone: "#083344", italicAccent: true }),
  seguridad: T({ bg: "#0a0a0b", fg: "#f4f4f5", muted: "#a1a1aa", accent: "#ef4444", accentFg: "#fff", card: "#141416", cardFg: "#f4f4f5", line: "#27272a", head: ff("Space Grotesk"), headWeight: 700, body: ff("Inter"), deco: "radar", transition: "wipe", music: "energia", radius: 8 }),
  farmacia: T({ bg: "#f5fff8", fg: "#052e16", muted: "#3f6b50", accent: "#16a34a", accentFg: "#fff", card: "#ffffff", cardFg: "#052e16", line: "#c8efd5", head: ff("Nunito"), headWeight: 900, body: ff("Nunito"), deco: "plus", decoColor: "#bbf7d0", transition: "slide", music: "corporativo", radius: 28, phone: "#052e16" }),
  limpio: T({ bg: "linear-gradient(180deg,#f0fbff,#dff3ff)", fg: "#0c2d48", muted: "#3b6383", accent: "#06b6d4", accentFg: "#fff", card: "#ffffff", cardFg: "#0c2d48", line: "#c7ecf7", head: ff("Poppins"), headWeight: 800, body: ff("Nunito"), deco: "bubbles", decoColor: "#7dd3fc", transition: "flip", music: "pop", radius: 30, phone: "#0c2d48" }),
  pizza: T({ bg: "#b91c1c", fg: "#fff7ed", muted: "#fecaca", accent: "#fde047", accentFg: "#7f1d1d", card: "#fff7ed", cardFg: "#7f1d1d", line: "rgba(255,255,255,0.3)", head: ff("Fraunces"), headWeight: 900, body: ff("Poppins"), deco: "dots", decoColor: "rgba(255,255,255,0.12)", transition: "clock", music: "cumbia", radius: 30, italicAccent: true }),
  marcadorNegro: T({ bg: "#0a0a0a", fg: "#ffffff", muted: "#a3a3a3", accent: "#ff3b6b", accentFg: "#fff", card: "#171717", cardFg: "#fff", line: "#262626", head: ff("Permanent Marker"), headWeight: 400, body: ff("Poppins"), deco: "confetti", transition: "slide", music: "trap", radius: 18 }),
  mapa: T({ bg: "#ffffff", fg: "#202124", muted: "#5f6368", accent: "#1a73e8", accentFg: "#fff", card: "#f8f9fa", cardFg: "#202124", line: "#dadce0", head: ff("Poppins"), headWeight: 800, body: ff("Inter"), deco: "dots", decoColor: "#eef3fd", transition: "slideUp", music: "pop", radius: 24, phone: "#202124" }),
  mercado: T({ bg: "linear-gradient(180deg,#9a3412,#7c2d12)", fg: "#fff7ed", muted: "#fed7aa", accent: "#fbbf24", accentFg: "#431407", card: "#fff7ed", cardFg: "#431407", line: "rgba(255,255,255,0.25)", head: ff("Anton"), headWeight: 400, body: ff("Poppins"), upper: true, deco: "picado", transition: "slide", music: "cumbia", radius: 14 }),
  boda: T({ bg: "linear-gradient(180deg,#3b0a1e,#1f0510)", fg: "#fdf2f8", muted: "#f5c2d8", accent: "#f9a8d4", accentFg: "#3b0a1e", card: "rgba(255,255,255,0.07)", cardFg: "#fdf2f8", line: "rgba(249,168,212,0.35)", head: ff("Playfair Display"), headWeight: 700, body: ff("Nunito"), deco: "petals", transition: "clock", music: "calma", radius: 36, italicAccent: true }),
  pastel: T({ bg: "linear-gradient(180deg,#fdf4ff,#fae8ff)", fg: "#4a044e", muted: "#86198f", accent: "#c026d3", accentFg: "#fff", card: "#ffffff", cardFg: "#4a044e", line: "#f5d0fe", head: ff("Righteous"), headWeight: 400, body: ff("Nunito"), deco: "confetti", transition: "flip", music: "jugueton", radius: 40, phone: "#4a044e" }),
} satisfies Record<string, Theme>;

export type ThemeName = keyof typeof THEMES;
