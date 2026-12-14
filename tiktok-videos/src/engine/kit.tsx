import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import type { Theme } from "./themes";

export const ThemeCtx = createContext<Theme | null>(null);
export const useTheme = () => useContext(ThemeCtx)!;

export const easeOut = Easing.bezier(0.23, 1, 0.32, 1);
export const easeInOut = Easing.bezier(0.77, 0, 0.175, 1);
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0 → 1 desde `start` con curva de salida fuerte. */
export const useIn = (start = 0, dur = 16) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: easeOut });
};

/** Texto con *palabras resaltadas* en el color de acento. */
export const Rich: React.FC<{ text: string; mode?: "color" | "marker" | "box" }> = ({ text, mode = "color" }) => {
  const t = useTheme();
  const parts = text.split(/\*(.*?)\*/);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 0 ? (
          <React.Fragment key={i}>{p}</React.Fragment>
        ) : mode === "marker" ? (
          <span key={i} style={{ background: `linear-gradient(transparent 55%, ${t.accent} 55%)`, padding: "0 6px" }}>{p}</span>
        ) : mode === "box" ? (
          <span key={i} style={{ background: t.accent, color: t.accentFg, padding: "0 14px", borderRadius: 10 }}>{p}</span>
        ) : (
          <span key={i} style={{ color: t.accent, fontStyle: t.italicAccent ? "italic" : undefined }}>{p}</span>
        ),
      )}
    </>
  );
};

/** Zona segura de TikTok: libre la barra de botones (derecha) y la descripción (abajo). */
export const Safe: React.FC<{ children: React.ReactNode; justify?: React.CSSProperties["justifyContent"]; gap?: number; align?: React.CSSProperties["alignItems"] }> = ({ children, justify = "center", gap = 36, align = "stretch" }) => (
  <AbsoluteFill style={{ padding: "230px 150px 480px 80px", display: "flex", flexDirection: "column", justifyContent: justify, alignItems: align, gap }}>
    {children}
  </AbsoluteFill>
);

export const headStyle = (t: Theme, size: number): React.CSSProperties => ({
  fontFamily: t.head,
  fontWeight: t.headWeight,
  fontSize: size,
  lineHeight: t.upper ? 0.98 : 1.05,
  letterSpacing: t.upper ? "0.01em" : "-0.02em",
  textTransform: t.upper ? "uppercase" : undefined,
  color: t.fg,
});

/** Titular que entra palabra por palabra. */
export const Words: React.FC<{ text: string; size?: number; start?: number; stagger?: number; align?: "left" | "center"; mode?: "color" | "marker" | "box" }> = ({ text, size = 110, start = 0, stagger = 2, align = "left", mode = "color" }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  // separa respetando los *resaltados*
  const tokens: { w: string; acc: boolean }[] = [];
  text.split(/(\*.*?\*)/).forEach((chunk) => {
    const acc = chunk.startsWith("*");
    chunk.replace(/\*/g, "").split(" ").filter(Boolean).forEach((w) => tokens.push({ w, acc }));
  });
  return (
    <div style={{ ...headStyle(t, size), display: "flex", flexWrap: "wrap", justifyContent: align === "center" ? "center" : "flex-start", columnGap: size * 0.24, rowGap: size * 0.04, textAlign: align }}>
      {tokens.map(({ w, acc }, i) => {
        const s = start + i * stagger;
        const accStyle: React.CSSProperties = !acc ? {} : mode === "marker" ? { background: `linear-gradient(transparent 58%, ${t.accent} 58%)` } : mode === "box" ? { background: t.accent, color: t.accentFg, padding: "0 12px", borderRadius: 8 } : { color: t.accent, fontStyle: t.italicAccent ? "italic" : undefined };
        return (
          <span key={i} style={{ display: "inline-block", ...accStyle, opacity: interpolate(frame, [s, s + 8], [0, 1], clamp), translate: interpolate(frame, [s, s + 16], ["0px 36px", "0px 0px"], { ...clamp, easing: easeOut }) }}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

export const Body: React.FC<{ children: React.ReactNode; start?: number; size?: number; color?: string; align?: "left" | "center"; weight?: number }> = ({ children, start = 0, size = 48, color, align = "left", weight = 500 }) => {
  const t = useTheme();
  const p = useIn(start, 18);
  return (
    <div style={{ fontFamily: t.body, fontSize: size, lineHeight: 1.3, fontWeight: weight, color: color ?? t.muted, textAlign: align, opacity: p, translate: `0px ${(1 - p) * 26}px` }}>
      {children}
    </div>
  );
};

export const Kicker: React.FC<{ children: React.ReactNode; start?: number; align?: "flex-start" | "center" }> = ({ children, start = 0, align = "flex-start" }) => {
  const t = useTheme();
  const p = useIn(start, 14);
  return (
    <div style={{ alignSelf: align, fontFamily: t.body, fontSize: 32, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: t.accent, opacity: p, translate: `0px ${(1 - p) * 14}px` }}>
      {children}
    </div>
  );
};

export const Card: React.FC<{ children: React.ReactNode; start?: number; style?: React.CSSProperties; from?: "up" | "left" | "right" }> = ({ children, start = 0, style, from = "up" }) => {
  const t = useTheme();
  const p = useIn(start, 16);
  const tr = from === "up" ? `0px ${(1 - p) * 40}px` : `${(1 - p) * (from === "left" ? -60 : 60)}px 0px`;
  return (
    <div style={{ background: t.card, color: t.cardFg, borderRadius: t.radius, border: `2px solid ${t.line}`, padding: "28px 34px", boxShadow: "0 18px 50px rgba(0,0,0,0.12)", opacity: p, translate: tr, scale: String(0.97 + 0.03 * p), fontFamily: t.body, ...style }}>
      {children}
    </div>
  );
};

/** Marco de celular. Muestra `children` dentro de la pantalla. */
export const PhoneFrame: React.FC<{ width?: number; start?: number; children: React.ReactNode; tilt?: number }> = ({ width = 520, start = 0, children, tilt = 0 }) => {
  const t = useTheme();
  const p = useIn(start, 20);
  const screenW = width - 28;
  const screenH = screenW * (844 / 390);
  return (
    <div style={{ width, height: screenH + 28, borderRadius: width * 0.13, background: t.phone, padding: 14, boxShadow: "0 40px 110px rgba(0,0,0,0.35), 0 0 0 2px rgba(255,255,255,0.08)", opacity: p, translate: `0px ${(1 - p) * 80}px`, scale: String(0.96 + 0.04 * p), rotate: `${tilt * (1 - p * 0.5)}deg`, flexShrink: 0 }}>
      <div style={{ width: screenW, height: screenH, borderRadius: width * 0.105, overflow: "hidden", position: "relative", background: "#fff" }}>{children}</div>
    </div>
  );
};

/** Captura real de una página que hace scroll. */
export const ScrollShot: React.FC<{ src: string; imgHeight: number; width: number; stops: [number, number][] }> = ({ src, imgHeight, width, stops }) => {
  const frame = useCurrentFrame();
  const screenW = width - 28;
  const screenH = screenW * (844 / 390);
  const imgH = imgHeight * (screenW / 780);
  const pct = interpolate(frame, stops.map((s) => s[0]), stops.map((s) => s[1]), { ...clamp, easing: easeInOut });
  return <Img src={staticFile(src)} style={{ width: screenW, position: "absolute", top: 0, left: 0, translate: `0px ${-(imgH - screenH) * pct}px` }} />;
};
