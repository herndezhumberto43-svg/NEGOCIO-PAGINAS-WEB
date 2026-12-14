import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";

// Letras de la marca, guardadas en public/fonts para no depender de internet al exportar.
for (const w of ["700", "800", "900"]) {
  loadFont({ family: "Archivo", url: staticFile(`fonts/archivo-latin-${w}-normal.woff2`), weight: w });
}
for (const w of ["400", "500", "600"]) {
  loadFont({ family: "Inter", url: staticFile(`fonts/inter-latin-${w}-normal.woff2`), weight: w });
}
const archivo = "Archivo, sans-serif";
const inter = "Inter, sans-serif";

export const C = {
  bg: "#07080a",
  s: "#0f1114",
  line: "#23272e",
  t: "#f5f6f7",
  m: "#a3a9b3",
  a: "#ff5a1f",
};
export const F = { head: archivo, body: inter };

// Curvas de la marca (las mismas de la página)
export const easeOut = Easing.bezier(0.23, 1, 0.32, 1);
export const easeInOut = Easing.bezier(0.77, 0, 0.175, 1);

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** 0 → 1 con la curva de entrada, empezando en `start` (frames). */
export const useIn = (start = 0, dur = 16) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [start, start + dur], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
};

export const Bg: React.FC<{ children: React.ReactNode; glow?: boolean }> = ({
  children,
  glow = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: F.body, color: C.t }}>
    {glow && (
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(900px 700px at 85% 8%, rgba(255,90,31,0.22), transparent 70%)",
        }}
      />
    )}
    {children}
  </AbsoluteFill>
);

/** Zona segura de TikTok: deja libre la barra derecha y el texto de abajo. */
export const Safe: React.FC<{
  children: React.ReactNode;
  justify?: "center" | "flex-start" | "flex-end";
  gap?: number;
}> = ({ children, justify = "center", gap = 40 }) => (
  <AbsoluteFill
    style={{
      padding: "220px 150px 470px 80px",
      display: "flex",
      flexDirection: "column",
      justifyContent: justify,
      gap,
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Titular que entra palabra por palabra. Palabras entre *asteriscos* van en naranja. */
export const Headline: React.FC<{
  text: string;
  size?: number;
  start?: number;
  stagger?: number;
  align?: "left" | "center";
}> = ({ text, size = 110, start = 0, stagger = 2, align = "left" }) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  return (
    <div
      style={{
        fontFamily: F.head,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.02,
        letterSpacing: "-0.02em",
        textAlign: align,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: size * 0.26,
      }}
    >
      {words.map((w, i) => {
        const accent = w.startsWith("*");
        const clean = w.replace(/\*/g, "");
        const s = start + i * stagger;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              color: accent ? C.a : C.t,
              opacity: interpolate(frame, [s, s + 10], [0, 1], clamp),
              translate: interpolate(frame, [s, s + 16], ["0px 40px", "0px 0px"], {
                ...clamp,
                easing: easeOut,
              }),
            }}
          >
            {clean}
          </span>
        );
      })}
    </div>
  );
};

export const Body: React.FC<{
  children: React.ReactNode;
  start?: number;
  size?: number;
  color?: string;
  align?: "left" | "center";
}> = ({ children, start = 0, size = 50, color = C.m, align = "left" }) => {
  const p = useIn(start, 18);
  return (
    <div
      style={{
        fontSize: size,
        lineHeight: 1.3,
        fontWeight: 500,
        color,
        textAlign: align,
        opacity: p,
        translate: `0px ${(1 - p) * 30}px`,
      }}
    >
      {children}
    </div>
  );
};

export const Kicker: React.FC<{ children: React.ReactNode; start?: number }> = ({
  children,
  start = 0,
}) => {
  const p = useIn(start, 14);
  return (
    <div
      style={{
        alignSelf: "flex-start",
        fontSize: 34,
        fontWeight: 600,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: C.a,
        opacity: p,
      }}
    >
      {children}
    </div>
  );
};

/** Celular con una página real que hace scroll. `stops` = [frame, % de scroll] */
export const Phone: React.FC<{
  src: string;
  imgHeight: number; // alto de la captura en px (ancho 780)
  stops: [number, number][];
  width?: number;
  start?: number;
}> = ({ src, imgHeight, stops, width = 560, start = 0 }) => {
  const frame = useCurrentFrame();
  const screenW = width - 28;
  const screenH = screenW * (844 / 390);
  const imgH = imgHeight * (screenW / 780);
  const maxScroll = imgH - screenH;
  const p = useIn(start, 20);
  const pct = interpolate(
    frame,
    stops.map((s) => s[0]),
    stops.map((s) => s[1]),
    { ...clamp, easing: easeInOut },
  );
  return (
    <div
      style={{
        width,
        height: screenH + 28,
        borderRadius: 72,
        background: "#1a1c20",
        padding: 14,
        boxShadow: "0 40px 120px rgba(0,0,0,0.6), 0 0 0 2px #2c3037",
        opacity: p,
        translate: `0px ${(1 - p) * 80}px`,
        scale: String(0.96 + 0.04 * p),
      }}
    >
      <div
        style={{
          width: screenW,
          height: screenH,
          borderRadius: 58,
          overflow: "hidden",
          position: "relative",
          background: "#fff",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: screenW,
            position: "absolute",
            top: 0,
            left: 0,
            translate: `0px ${-maxScroll * pct}px`,
          }}
        />
      </div>
    </div>
  );
};

/** Barra de progreso arriba: ayuda a que la gente se quede hasta el final. */
export const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        height: 10,
        width: 1080,
        background: C.a,
        transformOrigin: "left",
        scale: `${frame / (durationInFrames - 1)} 1`,
      }}
    />
  );
};

/** Escena final con la llamada a la acción. */
export const Cta: React.FC<{ word?: string; line?: string }> = ({
  word = "PÁGINA",
  line = "y te digo cuánto cuesta la de tu negocio.",
}) => {
  const frame = useCurrentFrame();
  const box = useIn(8, 18);
  const pulse = 1 + 0.03 * Math.sin(Math.max(0, frame - 30) / 6);
  return (
    <Bg>
      <Safe gap={50}>
        <Headline text="Comenta" size={120} />
        <div
          style={{
            alignSelf: "flex-start",
            background: C.a,
            color: "#fff",
            fontFamily: F.head,
            fontWeight: 900,
            fontSize: 150,
            padding: "10px 40px 18px",
            borderRadius: 28,
            opacity: box,
            scale: String((0.95 + 0.05 * box) * pulse),
            transformOrigin: "left center",
          }}
        >
          {word}
        </div>
        <Body start={20} size={56} color={C.t}>
          {line}
        </Body>
        <div style={{ marginTop: 40 }}>
          <Body start={34} size={40}>
            Wagner Web · Páginas para negocios
            <br />
            WhatsApp 999 659 2548
          </Body>
        </div>
      </Safe>
    </Bg>
  );
};
