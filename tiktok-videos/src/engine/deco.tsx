import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { EMOJI } from "./fonts";
import type { Theme } from "./themes";

const W = 1080, H = 1920;
const n = (k: number) => Array.from({ length: k }, (_, i) => i);

const Floaters: React.FC<{ chars: string[]; count: number; size: [number, number]; opacity: number; dir: "up" | "down"; speed?: number; seed: string; spin?: boolean }> = ({ chars, count, size, opacity, dir, speed = 1, seed, spin }) => {
  const f = useCurrentFrame();
  return (
    <>
      {n(count).map((i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const s = size[0] + r("s") * (size[1] - size[0]);
        const v = (0.6 + r("v")) * 2.2 * speed;
        const travel = H + 300;
        const y0 = r("y") * travel;
        const y = dir === "up" ? ((y0 - f * v) % travel + travel) % travel - 150 : ((y0 + f * v) % travel) - 150;
        const x = r("x") * W + Math.sin(f / (30 + r("w") * 40) + i) * 30;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, fontSize: s, opacity, fontFamily: EMOJI, rotate: spin ? `${f * (r("r") - 0.5) * 3}deg` : `${(r("r") - 0.5) * 40}deg` }}>
            {chars[i % chars.length]}
          </div>
        );
      })}
    </>
  );
};

export const Deco: React.FC<{ t: Theme }> = ({ t }) => {
  const f = useCurrentFrame();
  const c = t.decoColor ?? t.accent;
  switch (t.deco) {
    case "glow":
      return <AbsoluteFill style={{ background: `radial-gradient(900px 700px at ${80 + Math.sin(f / 60) * 6}% 8%, ${t.accent}38, transparent 70%)` }} />;
    case "sparkle":
      return (
        <AbsoluteFill>
          {n(14).map((i) => {
            const tw = (Math.sin(f / 10 + i * 1.7) + 1) / 2;
            return <div key={i} style={{ position: "absolute", left: random(`sp${i}x`) * 1000, top: random(`sp${i}y`) * 1850, color: c, fontSize: 30 + random(`sp${i}s`) * 50, opacity: 0.15 + tw * 0.5, scale: String(0.7 + tw * 0.4) }}>✦</div>;
          })}
        </AbsoluteFill>
      );
    case "paper":
      return (
        <AbsoluteFill>
          <AbsoluteFill style={{ backgroundImage: `repeating-linear-gradient(transparent 0 70px, ${t.line} 70px 73px)`, backgroundPositionY: 20 }} />
          <div style={{ position: "absolute", left: 58, top: 0, bottom: 0, width: 4, background: "#f87171", opacity: 0.7 }} />
          {n(5).map((i) => <div key={i} style={{ position: "absolute", left: 18, top: 260 + i * 330, width: 22, height: 22, borderRadius: 99, background: "#e5e7eb" }} />)}
        </AbsoluteFill>
      );
    case "chalk":
      return (
        <AbsoluteFill>
          <AbsoluteFill style={{ background: "radial-gradient(600px 300px at 30% 75%, rgba(255,255,255,0.07), transparent), radial-gradient(500px 260px at 75% 25%, rgba(255,255,255,0.06), transparent)" }} />
          <AbsoluteFill style={{ border: "26px solid #6b4423", boxShadow: "inset 0 0 0 6px #4a2e17" }} />
          <div style={{ position: "absolute", bottom: 26, left: 120, width: 260, height: 26, background: "#4a2e17" }}>
            <div style={{ position: "absolute", top: -14, left: 40, width: 90, height: 16, background: "#f8fafc", borderRadius: 4 }} />
          </div>
        </AbsoluteFill>
      );
    case "sun":
      return (
        <AbsoluteFill>
          <div style={{ position: "absolute", right: -320, top: -320, width: 760, height: 760, borderRadius: "50%", background: `repeating-conic-gradient(from ${f * 0.4}deg, ${c}22 0deg 8deg, transparent 8deg 20deg)` }} />
          <div style={{ position: "absolute", right: -110, top: -130, width: 330, height: 330, borderRadius: "50%", background: `radial-gradient(circle, #fde68a, ${c})`, boxShadow: `0 0 160px ${c}` }} />
        </AbsoluteFill>
      );
    case "bubbles":
      return (
        <AbsoluteFill>
          {n(18).map((i) => {
            const s = 20 + random(`b${i}`) * 90;
            const v = 1.5 + random(`bv${i}`) * 3;
            const y = ((random(`by${i}`) * 2200 - f * v) % 2200 + 2200) % 2200 - 150;
            return <div key={i} style={{ position: "absolute", left: random(`bx${i}`) * 1080 + Math.sin(f / 20 + i) * 20, top: y, width: s, height: s, borderRadius: "50%", border: `3px solid ${c}`, background: `radial-gradient(circle at 30% 30%, #ffffffaa, ${c}22)`, opacity: 0.55 }} />;
          })}
        </AbsoluteFill>
      );
    case "leaves":
      return <Floaters chars={["🌿", "🍃", "🌱", "🪴"]} count={11} size={[50, 100]} opacity={0.35} dir="down" speed={0.7} seed="lv" spin />;
    case "paws":
      return <Floaters chars={["🐾"]} count={10} size={[50, 90]} opacity={0.18} dir="up" speed={0.5} seed="pw" />;
    case "petals":
      return <Floaters chars={["🌸", "🌷", "🌺"]} count={12} size={[44, 90]} opacity={0.4} dir="down" speed={0.8} seed="pt" spin />;
    case "picado": {
      const cols = ["#dc2626", "#16a34a", "#2563eb", "#db2777", "#f97316", "#7c3aed"];
      return (
        <AbsoluteFill>
          {[0].map((row) => (
            <div key={row} style={{ position: "absolute", top: -30 + row * 110, left: -40, display: "flex", gap: 10, rotate: `${Math.sin(f / 25 + row) * 1.2}deg` }}>
              {n(9).map((i) => <div key={i} style={{ width: 120, height: 95, background: cols[(i + row * 3) % cols.length], clipPath: "polygon(0 0,100% 0,100% 70%,50% 100%,0 70%)", opacity: 0.9, translate: `0px ${Math.sin(f / 12 + i) * 6}px` }} />)}
            </div>
          ))}
        </AbsoluteFill>
      );
    }
    case "neon": {
      const g = (Math.sin(f / 6) + 1) / 2;
      return (
        <AbsoluteFill>
          <div style={{ position: "absolute", left: -200, top: 330, width: 1600, height: 8, background: c, rotate: "-12deg", boxShadow: `0 0 ${20 + g * 40}px ${c}`, opacity: 0.6 }} />
          <div style={{ position: "absolute", left: -200, top: 1600, width: 1600, height: 8, background: c, rotate: "-12deg", boxShadow: `0 0 ${20 + g * 40}px ${c}`, opacity: 0.6 }} />
        </AbsoluteFill>
      );
    }
    case "lines":
      return (
        <AbsoluteFill style={{ padding: 40 }}>
          <div style={{ flex: 1, border: `2px solid ${c}`, opacity: 0.55 }} />
          <div style={{ position: "absolute", inset: 56, border: `1px solid ${c}`, opacity: 0.35 }} />
        </AbsoluteFill>
      );
    case "grid":
      return <AbsoluteFill style={{ backgroundImage: `linear-gradient(${c} 2px, transparent 2px), linear-gradient(90deg, ${c} 2px, transparent 2px)`, backgroundSize: "60px 60px", backgroundPosition: `0px ${f * 0.5}px` }} />;
    case "blueprint":
      return (
        <AbsoluteFill>
          <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.12) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.12) 2px, transparent 2px), linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "120px 120px,120px 120px,24px 24px,24px 24px" }} />
          <div style={{ position: "absolute", right: -120, bottom: 280, width: 520, height: 520, borderRadius: "50%", border: "3px dashed rgba(255,255,255,0.25)", rotate: `${f * 0.3}deg` }} />
        </AbsoluteFill>
      );
    case "hazard": {
      const s = `repeating-linear-gradient(-45deg, ${t.accent} 0 40px, #111 40px 80px)`;
      return (
        <AbsoluteFill>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 60, background: s, backgroundPositionX: f * 2 }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60, background: s, backgroundPositionX: -f * 2 }} />
        </AbsoluteFill>
      );
    }
    case "waves":
      return (
        <AbsoluteFill>
          {[0, 1, 2].map((i) => {
            const pts = n(13).map((k) => `${k * 100 - 100},${30 + Math.sin(k * 0.9 + f / (18 + i * 6) + i) * 22}`).join(" L");
            return (
              <svg key={i} width={W} height={200} style={{ position: "absolute", bottom: 100 + i * 70, left: 0, opacity: 0.25 - i * 0.05 }}>
                <path d={`M${pts} L1200,200 L-100,200 Z`} fill={t.decoColor ?? "#ffffff"} />
              </svg>
            );
          })}
        </AbsoluteFill>
      );
    case "dots":
      return <AbsoluteFill style={{ backgroundImage: `radial-gradient(${c} 9px, transparent 10px)`, backgroundSize: "90px 90px", backgroundPosition: `${f * 0.4}px ${f * 0.4}px` }} />;
    case "barber":
      return (
        <AbsoluteFill>
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 26, background: "repeating-linear-gradient(-45deg,#d63a3a 0 26px,#f3ead8 26px 52px,#1d4ed8 52px 78px,#f3ead8 78px 104px)", backgroundPositionY: f * 3, opacity: 0.85 }} />
        </AbsoluteFill>
      );
    case "bokeh":
      return (
        <AbsoluteFill>
          {n(9).map((i) => {
            const s = 160 + random(`bk${i}`) * 260;
            return <div key={i} style={{ position: "absolute", left: random(`bkx${i}`) * 1000 - 100 + Math.sin(f / 50 + i) * 40, top: random(`bky${i}`) * 1900 - 100 + Math.cos(f / 60 + i) * 40, width: s, height: s, borderRadius: "50%", background: c, opacity: 0.25, filter: "blur(40px)" }} />;
          })}
        </AbsoluteFill>
      );
    case "confetti": {
      const cols = ["#facc15", "#f472b6", "#38bdf8", "#4ade80", "#fb923c", "#ffffff"];
      return (
        <AbsoluteFill>
          {n(34).map((i) => {
            const v = 2 + random(`cf${i}`) * 4;
            const y = ((random(`cfy${i}`) * 2100 + f * v) % 2100) - 100;
            return <div key={i} style={{ position: "absolute", left: random(`cfx${i}`) * 1080 + Math.sin(f / 15 + i) * 25, top: y, width: 14, height: 26, background: cols[i % cols.length], rotate: `${f * (random(`cfr${i}`) * 8 - 4) + i * 40}deg`, opacity: 0.7 }} />;
          })}
        </AbsoluteFill>
      );
    }
    case "steam":
      return (
        <AbsoluteFill>
          {n(5).map((i) => {
            const y = ((1900 - ((f * 2.5 + i * 400) % 2000)));
            return <div key={i} style={{ position: "absolute", left: 120 + i * 200 + Math.sin(f / 20 + i) * 40, top: y, width: 140, height: 340, borderRadius: "50%", background: "#f6e8d6", opacity: 0.06, filter: "blur(30px)" }} />;
          })}
        </AbsoluteFill>
      );
    case "radar":
      return (
        <AbsoluteFill>
          <div style={{ position: "absolute", right: -300, bottom: 200, width: 900, height: 900, borderRadius: "50%", border: `2px solid ${c}40`, background: `conic-gradient(from ${f * 3}deg, ${c}55, transparent 60deg)` }}>
            {[1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", inset: k * 110, borderRadius: "50%", border: `2px solid ${c}30` }} />)}
          </div>
        </AbsoluteFill>
      );
    case "plus":
      return (
        <AbsoluteFill>
          {n(10).map((i) => <div key={i} style={{ position: "absolute", left: random(`pl${i}`) * 1000, top: random(`ply${i}`) * 1850, fontSize: 80 + random(`pls${i}`) * 80, fontWeight: 900, color: c, rotate: `${f * 0.5 + i * 20}deg` }}>+</div>)}
        </AbsoluteFill>
      );
    case "stars":
      return (
        <AbsoluteFill>
          {n(50).map((i) => {
            const tw = (Math.sin(f / 8 + i) + 1) / 2;
            return <div key={i} style={{ position: "absolute", left: random(`st${i}`) * 1080, top: random(`sty${i}`) * 1920, width: 4, height: 4, borderRadius: 4, background: "#fff", opacity: 0.2 + tw * 0.6 }} />;
          })}
        </AbsoluteFill>
      );
    default:
      return null;
  }
};
