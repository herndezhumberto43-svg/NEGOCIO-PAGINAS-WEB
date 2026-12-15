import React from "react";
import { AbsoluteFill, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { EMOJI } from "./fonts";
import { Body, Card, clamp, easeOut, headStyle, Kicker, PhoneFrame, Rich, Safe, ScrollShot, useIn, useTheme, Words } from "./kit";
import type { Scene } from "./types";

export const Sfx: React.FC<{ name: string; at?: number; vol?: number }> = ({ name, at = 0, vol = 0.5 }) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={45} layout="none">
    <Audio src={staticFile(`audio/sfx-${name}.mp3`)} volume={vol} />
  </Sequence>
);

const Emo: React.FC<{ e: string; size: number; style?: React.CSSProperties }> = ({ e, size, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, ...style }}>{e}</span>;

type P<T extends Scene["type"]> = Extract<Scene, { type: T }> & { dur: number };

// ───────────────────────── Gancho
const Hook: React.FC<P<"hook">> = ({ text, style = "words", kicker, emoji }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  if (style === "slam") {
    const lines = text.split("/").map((s) => s.trim());
    return (
      <Safe gap={10}>
        {kicker && <Kicker>{kicker}</Kicker>}
        {lines.map((l, i) => {
          const s = 4 + i * 9;
          const p = spring({ frame: f - s, fps: 30, config: { damping: 14, stiffness: 180 } });
          return (
            <div key={i} style={{ ...headStyle(t, 150), opacity: f >= s ? 1 : 0, scale: String(1.25 - 0.25 * p), transformOrigin: "left center" }}>
              <Rich text={l} />
              <Sfx name="golpe" at={s} vol={0.45} />
            </div>
          );
        })}
      </Safe>
    );
  }
  if (style === "type") {
    const plain = text.replace(/\*/g, "");
    const chars = Math.min(plain.length, Math.max(0, Math.floor((f - 4) / 1.3)));
    const caret = Math.floor(f / 8) % 2 === 0;
    return (
      <Safe>
        {kicker && <Kicker>{kicker}</Kicker>}
        <div style={{ ...headStyle(t, 112) }}>
          {plain.slice(0, chars)}
          <span style={{ color: t.accent, opacity: caret ? 1 : 0 }}>▍</span>
        </div>
        {Array.from({ length: Math.ceil(plain.length / 4) }).map((_, i) => <Sfx key={i} name="click" at={4 + i * 5.2} vol={0.25} />)}
      </Safe>
    );
  }
  if (style === "stack") {
    const p = spring({ frame: f - 2, fps: 30, config: { damping: 12 } });
    return (
      <Safe align="center" gap={40}>
        <Emo e={emoji ?? "👀"} size={220} style={{ scale: String(0.6 + 0.4 * p), rotate: `${(1 - p) * -20}deg` }} />
        <Words text={text} size={104} align="center" start={8} />
        <Sfx name="pop" at={2} />
      </Safe>
    );
  }
  return (
    <Safe>
      {kicker && <Kicker>{kicker}</Kicker>}
      {emoji && <Emo e={emoji} size={150} />}
      <Words text={text} size={124} stagger={3} mode={style === "marker" ? "marker" : style === "box" ? "box" : "color"} />
      <Sfx name="whoosh" at={0} vol={0.4} />
    </Safe>
  );
};

// ───────────────────────── Texto
const TextScene: React.FC<P<"text">> = ({ title, body, kicker, emoji, center }) => (
  <Safe align={center ? "center" : "stretch"}>
    {emoji && <Emo e={emoji} size={130} style={{ alignSelf: center ? "center" : "flex-start" }} />}
    {kicker && <Kicker align={center ? "center" : "flex-start"}>{kicker}</Kicker>}
    <Words text={title} size={110} start={4} align={center ? "center" : "left"} />
    {body && <Body start={18} align={center ? "center" : "left"}><Rich text={body} /></Body>}
  </Safe>
);

// ───────────────────────── Captura real en celular
const Label: React.FC<{ text: string }> = ({ text }) => {
  const t = useTheme();
  const p = useIn(0, 14);
  return <div style={{ ...headStyle(t, 64), textAlign: "center", opacity: p, translate: `0px ${(1 - p) * 20}px` }}><Rich text={text} /></div>;
};
const PhoneScene: React.FC<P<"phone">> = ({ src, h, label, stops, dur }) => (
  <AbsoluteFill style={{ alignItems: "center", paddingTop: 210, paddingRight: 70, gap: 34 }}>
    {label && <Label text={label} />}
    <PhoneFrame width={label ? 510 : 560}>
      <ScrollShot src={src} imgHeight={h} width={label ? 510 : 560} stops={stops ?? [[10, 0], [dur - 10, 0.35]]} />
    </PhoneFrame>
  </AbsoluteFill>
);

// ───────────────────────── Página de ejemplo hecha a la medida del negocio
const SiteScene: React.FC<P<"site">> = ({ name, tagline, emoji, cta, items, label }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const scroll = 0;
  const W = 492;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 210, paddingRight: 70, gap: 34 }}>
      {label && <Label text={label} />}
      <PhoneFrame width={label ? 580 : 620} tilt={-3}>
        <div style={{ position: "absolute", inset: 0, background: t.bg.includes("gradient") || t.bg.startsWith("#0") || t.bg.startsWith("#1") ? t.bg : t.bg, fontFamily: t.body, color: t.fg }}>
          <div style={{ translate: `0px ${-scroll * 380}px` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "34px 30px 10px", fontFamily: t.head, fontWeight: t.headWeight, fontSize: 32, textTransform: t.upper ? "uppercase" : undefined }}>
              <span>{name}</span><span style={{ fontSize: 32 }}>☰</span>
            </div>
            <div style={{ padding: "26px 26px 30px", textAlign: "center" }}>
              <Emo e={emoji} size={130} />
              <div style={{ ...headStyle(t, 58), marginTop: 14 }}>{name}</div>
              <div style={{ fontSize: 28, color: t.muted, marginTop: 10, lineHeight: 1.35 }}>{tagline}</div>
              <div style={{ marginTop: 22, display: "inline-block", background: t.accent, color: t.accentFg, borderRadius: 999, padding: "16px 34px", fontWeight: 800, fontSize: 28, scale: String(1 + 0.04 * Math.sin(f / 6)) }}>{cta}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, padding: "0 22px" }}>
              {items.map(([e, it, pr], i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "center", background: t.card, color: t.cardFg, borderRadius: Math.min(t.radius, 22), padding: "16px 18px", border: `2px solid ${t.line}`, opacity: interpolate(f, [24 + i * 8, 34 + i * 8], [0, 1], clamp), translate: `${interpolate(f, [24 + i * 8, 40 + i * 8], [40, 0], { ...clamp, easing: easeOut })}px 0px` }}>
                  <Emo e={e} size={54} />
                  <div style={{ flex: 1, fontSize: 29, fontWeight: 700, lineHeight: 1.2 }}>{it}</div>
                  {pr && <div style={{ fontSize: 29, fontWeight: 800, color: t.accent }}>{pr}</div>}
                </div>
              ))}
            </div>
            <div style={{ margin: "22px", background: "#25d366", color: "#fff", borderRadius: 18, padding: "20px", textAlign: "center", fontWeight: 800, fontSize: 30 }}>Escríbenos por WhatsApp</div>
          </div>
        </div>
        <div style={{ position: "absolute", width: W, height: 1 }} />
      </PhoneFrame>
    </AbsoluteFill>
  );
};

// ───────────────────────── Chat de WhatsApp
const ChatScene: React.FC<P<"chat">> = ({ name, msgs, label }) => {
  const f = useCurrentFrame();
  const gap = 22;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 210, paddingRight: 70, gap: 30 }}>
      {label && <Label text={label} />}
      <PhoneFrame width={label ? 590 : 630}>
        <div style={{ position: "absolute", inset: 0, background: "#efeae2", fontFamily: '"Inter", ' + EMOJI }}>
          <div style={{ background: "#075e54", color: "#fff", padding: "60px 26px 20px", display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 64, height: 64, borderRadius: 99, background: "#cfd8dc", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34 }}>👤</div>
            <div><div style={{ fontWeight: 700, fontSize: 32 }}>{name}</div><div style={{ fontSize: 22, opacity: 0.8 }}>en línea</div></div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: 22 }}>
            {msgs.map(([who, text], i) => {
              const s = 10 + i * gap;
              const p = interpolate(f, [s, s + 10], [0, 1], { ...clamp, easing: easeOut });
              const me = who === "n";
              return (
                <div key={i} style={{ alignSelf: me ? "flex-end" : "flex-start", maxWidth: "82%", background: me ? "#d9fdd3" : "#fff", borderRadius: 20, padding: "14px 20px", fontSize: 31, lineHeight: 1.3, color: "#111", boxShadow: "0 1px 1px rgba(0,0,0,0.12)", opacity: p, translate: `0px ${(1 - p) * 16}px`, scale: String(0.95 + 0.05 * p), transformOrigin: me ? "right bottom" : "left bottom" }}>
                  {text}
                  <Sfx name="burbuja" at={s} vol={0.35} />
                </div>
              );
            })}
          </div>
        </div>
      </PhoneFrame>
    </AbsoluteFill>
  );
};

// ───────────────────────── Lista
const ListScene: React.FC<P<"list">> = ({ title, items, numbered }) => {
  const t = useTheme();
  return (
    <Safe gap={26}>
      <Words text={title} size={92} />
      {items.map(([e, txt], i) => {
        const s = 14 + i * 10;
        return (
          <Card key={i} start={s} from="left" style={{ display: "flex", gap: 24, alignItems: "center", padding: "22px 28px" }}>
            {numbered ? <div style={{ ...headStyle(t, 60), color: t.accent, minWidth: 54 }}>{i + 1}</div> : <Emo e={e} size={58} />}
            <div style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.2 }}><Rich text={txt} /></div>
            <Sfx name="click" at={s} vol={0.4} />
          </Card>
        );
      })}
    </Safe>
  );
};

// ───────────────────────── Número grande
const StatScene: React.FC<P<"stat">> = ({ value, prefix = "", suffix = "", label, sub }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const v = interpolate(f, [6, 46], [0, value], { ...clamp, easing: easeOut });
  return (
    <Safe>
      <Body start={0} size={50} color={t.fg} weight={600}><Rich text={label} /></Body>
      <div style={{ ...headStyle(t, 230), color: t.accent, fontVariantNumeric: "tabular-nums" }}>
        {prefix}{Number.isInteger(value) ? Math.round(v).toLocaleString("es-MX") : v.toFixed(1)}{suffix}
      </div>
      {sub && <Body start={40}><Rich text={sub} /></Body>}
      <Sfx name="subida" at={4} vol={0.35} />
      <Sfx name="ding" at={46} vol={0.3} />
    </Safe>
  );
};

// ───────────────────────── Antes / después
const SplitScene: React.FC<P<"split">> = ({ left, right }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const col = (side: typeof left, good: boolean, start: number) => {
    const p = useIn(start, 16);
    return (
      <div style={{ flex: 1, borderRadius: t.radius, padding: "30px 26px", background: good ? t.accent : t.card, color: good ? t.accentFg : t.cardFg, border: `2px solid ${t.line}`, opacity: good ? p : 0.4 + 0.6 * p, translate: `0px ${(1 - p) * 40}px`, filter: good ? undefined : `grayscale(${interpolate(f, [60, 80], [0, 1], clamp)})` }}>
        <div style={{ ...headStyle(t, 54), color: "inherit", marginBottom: 22 }}>{side.title}</div>
        {side.items.map((it, i) => (
          <div key={i} style={{ fontFamily: t.body, fontSize: 34, fontWeight: 600, lineHeight: 1.25, marginBottom: 18, display: "flex", gap: 12, opacity: interpolate(f, [start + 10 + i * 7, start + 20 + i * 7], [0, 1], clamp) }}>
            <span>{good ? "✓" : "✕"}</span><span>{it}</span>
          </div>
        ))}
      </div>
    );
  };
  return (
    <Safe>
      <div style={{ display: "flex", gap: 22, alignItems: "stretch" }}>
        {col(left, false, 4)}
        {col(right, true, 30)}
      </div>
      <Sfx name="error" at={8} vol={0.2} />
      <Sfx name="exito" at={32} vol={0.35} />
    </Safe>
  );
};

// ───────────────────────── Búsqueda en Google
const SearchScene: React.FC<P<"search">> = ({ query, results, missing }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const chars = Math.min(query.length, Math.max(0, Math.floor((f - 6) / 1.6)));
  const base = 10 + query.length * 1.6;
  return (
    <Safe gap={24}>
      <div style={{ background: "#fff", color: "#202124", borderRadius: 999, padding: "28px 40px", fontSize: 44, fontFamily: "Inter", display: "flex", gap: 18, alignItems: "center", boxShadow: "0 8px 30px rgba(0,0,0,0.18)" }}>
        <span style={{ fontFamily: EMOJI }}>🔍</span>
        <span>{query.slice(0, chars)}<span style={{ opacity: Math.floor(f / 8) % 2 ? 0 : 1 }}>|</span></span>
      </div>
      {Array.from({ length: Math.ceil(query.length / 3) }).map((_, i) => <Sfx key={i} name="click" at={6 + i * 4.8} vol={0.2} />)}
      {results.map(([name, info, rating], i) => (
        <Card key={i} start={base + 6 + i * 8} style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <div style={{ width: 90, height: 90, borderRadius: 20, background: t.accent, display: "flex", alignItems: "center", justifyContent: "center", ...headStyle(t, 50), color: t.accentFg, flexShrink: 0 }}>{name[0]}</div>
          <div>
            <div style={{ fontSize: 42, fontWeight: 800 }}>{name}</div>
            <div style={{ fontSize: 32, opacity: 0.75 }}>{rating && <span style={{ color: "#f59e0b" }}>★ {rating} · </span>}{info}</div>
          </div>
        </Card>
      ))}
      {missing && (
        <Card start={base + 40} style={{ display: "flex", gap: 24, alignItems: "center", background: "transparent", border: `4px dashed ${t.accent}`, boxShadow: "none" }}>
          <div style={{ width: 90, height: 90, borderRadius: 20, border: `4px dashed ${t.accent}`, display: "flex", alignItems: "center", justifyContent: "center", ...headStyle(t, 54), color: t.accent, flexShrink: 0 }}>?</div>
          <div>
            <div style={{ fontSize: 42, fontWeight: 800, color: t.accent }}>{missing}</div>
            <div style={{ fontSize: 32, color: t.muted }}>No aparece</div>
          </div>
          <Sfx name="error" at={0} vol={0.25} />
        </Card>
      )}
    </Safe>
  );
};

// ───────────────────────── Precio
const PriceScene: React.FC<P<"price">> = ({ name, price, from, items, tag }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const p = spring({ frame: f - 6, fps: 30, config: { damping: 13 } });
  return (
    <Safe gap={24}>
      <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
        <Kicker>{name}</Kicker>
        {tag && <div style={{ background: t.accent, color: t.accentFg, fontFamily: t.body, fontSize: 28, fontWeight: 700, padding: "6px 18px", borderRadius: 999, opacity: useIn(10) }}>{tag}</div>}
      </div>
      <div style={{ ...headStyle(t, 200), lineHeight: 0.95, scale: String(0.8 + 0.2 * p), transformOrigin: "left center", opacity: Math.min(1, p * 2) }}>
        {from && <div style={{ fontSize: 60, color: t.muted, marginBottom: 14 }}>desde</div>}
        {price}
      </div>
      {items.map((it, i) => (
        <div key={i} style={{ fontFamily: t.body, fontSize: 42, fontWeight: 600, display: "flex", gap: 16, color: t.fg, opacity: useIn(20 + i * 6), translate: `${(1 - useIn(20 + i * 6)) * -24}px 0px` }}>
          <span style={{ color: t.accent }}>✓</span>{it}
        </div>
      ))}
      <Sfx name="caja" at={8} vol={0.4} />
    </Safe>
  );
};

// ───────────────────────── Pasos
const StepsScene: React.FC<P<"steps">> = ({ title, steps }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const each = 12;
  const line = interpolate(f, [14, 14 + steps.length * each], [0, 1], clamp);
  return (
    <Safe gap={30}>
      <Words text={title} size={96} />
      <div style={{ position: "relative", paddingLeft: 90, display: "flex", flexDirection: "column", gap: 34 }}>
        <div style={{ position: "absolute", left: 32, top: 20, bottom: 20, width: 6, background: t.line }} />
        <div style={{ position: "absolute", left: 32, top: 20, width: 6, height: `calc((100% - 40px) * ${line})`, background: t.accent }} />
        {steps.map((s, i) => {
          const st = 14 + i * each;
          const p = interpolate(f, [st, st + 12], [0, 1], { ...clamp, easing: easeOut });
          return (
            <div key={i} style={{ position: "relative", opacity: p, translate: `${(1 - p) * 30}px 0px` }}>
              <div style={{ position: "absolute", left: -90, top: 0, width: 70, height: 70, borderRadius: 99, background: t.accent, color: t.accentFg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: t.body, fontWeight: 900, fontSize: 34, scale: String(0.8 + 0.2 * p) }}>{i + 1}</div>
              <div style={{ fontFamily: t.body, fontSize: 42, fontWeight: 700, color: t.fg, paddingTop: 10 }}><Rich text={s} /></div>
              <Sfx name="pop" at={st} vol={0.3} />
            </div>
          );
        })}
      </div>
    </Safe>
  );
};

// ───────────────────────── Quiz
const QuizScene: React.FC<P<"quiz">> = ({ question, options, answer, dur }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const reveal = Math.round(dur * 0.55);
  return (
    <Safe gap={26}>
      <Kicker>Pregunta rápida</Kicker>
      <Words text={question} size={88} />
      {options.map((o, i) => {
        const ok = i === answer && f >= reveal;
        const dim = i !== answer && f >= reveal;
        return (
          <Card key={i} start={18 + i * 7} style={{ display: "flex", alignItems: "center", gap: 22, background: ok ? t.accent : t.card, color: ok ? t.accentFg : t.cardFg, opacity: dim ? 0.4 : undefined, scale: ok ? String(1 + 0.04 * spring({ frame: f - reveal, fps: 30, config: { damping: 10 } })) : undefined }}>
            <div style={{ fontWeight: 900, fontSize: 40, width: 56, height: 56, borderRadius: 99, border: "3px solid currentColor", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{ok ? "✓" : String.fromCharCode(65 + i)}</div>
            <div style={{ fontSize: 40, fontWeight: 700 }}>{o}</div>
          </Card>
        );
      })}
      <Sfx name="exito" at={reveal} vol={0.35} />
    </Safe>
  );
};

// ───────────────────────── Agenda
const CalendarScene: React.FC<P<"calendar">> = ({ title, day, slots, pick, dur }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const at = Math.round(dur * 0.45);
  const conf = useIn(at + 16, 16);
  return (
    <Safe gap={26}>
      <Words text={title} size={92} />
      <Card start={8} style={{ padding: "30px" }}>
        <div style={{ fontSize: 36, fontWeight: 800, marginBottom: 22 }}>📅 {day}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          {slots.map((s, i) => {
            const on = i === pick && f >= at;
            return <div key={i} style={{ textAlign: "center", padding: "20px 0", borderRadius: 16, fontSize: 34, fontWeight: 700, background: on ? t.accent : "transparent", color: on ? t.accentFg : "inherit", border: `3px solid ${on ? t.accent : t.line}`, scale: on ? String(1 + 0.08 * Math.max(0, 1 - (f - at) / 10)) : undefined, opacity: useIn(14 + i * 3) }}>{s}</div>;
          })}
        </div>
      </Card>
      <div style={{ alignSelf: "flex-start", background: "#25d366", color: "#fff", fontFamily: t.body, fontWeight: 800, fontSize: 40, padding: "20px 34px", borderRadius: 999, opacity: conf, translate: `0px ${(1 - conf) * 30}px` }}>✓ Cita enviada por WhatsApp</div>
      <Sfx name="click" at={at} vol={0.5} />
      <Sfx name="exito" at={at + 16} vol={0.35} />
    </Safe>
  );
};

// ───────────────────────── Panel / dashboard
const DashScene: React.FC<P<"dashboard">> = ({ title, kpis, bars }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const max = Math.max(...bars);
  return (
    <Safe gap={24}>
      <Words text={title} size={90} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {kpis.map(([l, v], i) => (
          <Card key={i} start={12 + i * 6} style={{ padding: "22px 26px" }}>
            <div style={{ fontSize: 28, opacity: 0.7, fontWeight: 600 }}>{l}</div>
            <div style={{ ...headStyle(t, 58), color: t.accent }}>{v}</div>
          </Card>
        ))}
      </div>
      <Card start={30} style={{ height: 330, display: "flex", alignItems: "flex-end", gap: 16, padding: "30px" }}>
        {bars.map((b, i) => {
          const h = interpolate(f, [36 + i * 3, 60 + i * 3], [0, b / max], { ...clamp, easing: easeOut });
          return <div key={i} style={{ flex: 1, height: `${h * 100}%`, background: i === bars.length - 1 ? t.accent : t.line, borderRadius: 10 }} />;
        })}
      </Card>
      <Sfx name="subida" at={36} vol={0.3} />
    </Safe>
  );
};

// ───────────────────────── Llamada a la acción
const CtaScene: React.FC<P<"cta">> = ({ word, line }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const box = spring({ frame: f - 8, fps: 30, config: { damping: 12 } });
  const pulse = 1 + 0.03 * Math.sin(Math.max(0, f - 40) / 6);
  return (
    <Safe gap={40}>
      <Words text="Comenta" size={120} />
      <div style={{ alignSelf: "flex-start", background: t.accent, ...headStyle(t, 140), color: t.accentFg, padding: "12px 40px 20px", borderRadius: Math.min(t.radius, 30), opacity: Math.min(1, box * 2), scale: String((0.85 + 0.15 * box) * pulse), transformOrigin: "left center" }}>{word}</div>
      <Body start={22} size={54} color={t.fg}><Rich text={line} /></Body>
      <div style={{ marginTop: 20 }}>
        <Body start={36} size={38}>Wagner Web · Páginas para negocios<br />WhatsApp 999 659 2548</Body>
      </div>
      <Sfx name="exito" at={8} vol={0.4} />
    </Safe>
  );
};

// ───────────────────────── Consejo
const TipScene: React.FC<P<"tip">> = ({ kicker, text, emoji }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const p = spring({ frame: f - 4, fps: 30, config: { damping: 14 } });
  return (
    <Safe>
      <div style={{ background: t.card, color: t.cardFg, borderRadius: t.radius, border: `3px solid ${t.accent}`, padding: "50px 50px 56px", rotate: `${(1 - p) * 6 - 1.5}deg`, scale: String(0.9 + 0.1 * p), opacity: Math.min(1, p * 2), boxShadow: "0 30px 80px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", gap: 18, alignItems: "center", marginBottom: 24 }}>
          {emoji && <Emo e={emoji} size={80} />}
          <div style={{ fontFamily: t.body, fontSize: 34, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: t.accent }}>{kicker}</div>
        </div>
        <div style={{ ...headStyle(t, 78), color: t.cardFg }}><Rich text={text} /></div>
      </div>
      <Sfx name="pop" at={4} vol={0.4} />
    </Safe>
  );
};

// ───────────────────────── Cuadrícula de giros
const GridScene: React.FC<P<"grid">> = ({ title, items }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  return (
    <Safe gap={30}>
      <Words text={title} size={92} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
        {items.map(([e, l], i) => {
          const s = 12 + i * 4;
          const p = spring({ frame: f - s, fps: 30, config: { damping: 13 } });
          return (
            <div key={i} style={{ background: t.card, color: t.cardFg, border: `2px solid ${t.line}`, borderRadius: t.radius, padding: "22px 8px", textAlign: "center", opacity: Math.min(1, p * 2), scale: String(0.7 + 0.3 * p) }}>
              <Emo e={e} size={70} />
              <div style={{ fontFamily: t.body, fontSize: 28, fontWeight: 700, marginTop: 8 }}>{l}</div>
              {i % 2 === 0 && <Sfx name="pop" at={s} vol={0.2} />}
            </div>
          );
        })}
      </div>
    </Safe>
  );
};

// ───────────────────────── Mito tachado
const MythScene: React.FC<P<"myth">> = ({ n, myth, truth }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const strike = interpolate(f, [30, 42], [0, 1], { ...clamp, easing: easeOut });
  const p = useIn(2, 16);
  return (
    <Safe gap={30}>
      <Kicker>Mentira #{n}</Kicker>
      <div style={{ position: "relative", alignSelf: "flex-start", ...headStyle(t, 110), opacity: p * (1 - 0.55 * strike), translate: `0px ${(1 - p) * 30}px` }}>
        “{myth}”
        <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 14, background: t.accent, transformOrigin: "left", scale: `${strike} 1`, rotate: "-3deg" }} />
      </div>
      <Body start={46} size={54} color={t.fg}><Rich text={truth} /></Body>
      <Sfx name="error" at={30} vol={0.3} />
    </Safe>
  );
};

// ───────────────────────── Ticket / recibo
const ReceiptScene: React.FC<P<"receipt">> = ({ title, lines, total, note }) => {
  const f = useCurrentFrame();
  const p = useIn(2, 20);
  return (
    <Safe align="center">
      <div style={{ width: 760, background: "#fffef8", color: "#1a1a1a", fontFamily: '"JetBrains Mono", monospace', padding: "46px 46px 60px", boxShadow: "0 30px 80px rgba(0,0,0,0.3)", clipPath: "polygon(0 0,100% 0,100% 97%,95% 100%,90% 97%,85% 100%,80% 97%,75% 100%,70% 97%,65% 100%,60% 97%,55% 100%,50% 97%,45% 100%,40% 97%,35% 100%,30% 97%,25% 100%,20% 97%,15% 100%,10% 97%,5% 100%,0 97%)", opacity: p, translate: `0px ${(1 - p) * -120}px` }}>
        <div style={{ textAlign: "center", fontWeight: 800, fontSize: 40, marginBottom: 10 }}>{title}</div>
        <div style={{ borderTop: "3px dashed #999", margin: "18px 0" }} />
        {lines.map(([l, v], i) => {
          const s = 16 + i * 8;
          return (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 32, marginBottom: 14, opacity: interpolate(f, [s, s + 6], [0, 1], clamp) }}>
              <span>{l}</span><span style={{ fontWeight: 700 }}>{v}</span>
              <Sfx name="click" at={s} vol={0.35} />
            </div>
          );
        })}
        <div style={{ borderTop: "3px dashed #999", margin: "18px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 44, fontWeight: 800, opacity: interpolate(f, [20 + lines.length * 8, 28 + lines.length * 8], [0, 1], clamp) }}>
          <span>TOTAL</span><span>{total}</span>
        </div>
        {note && <div style={{ marginTop: 20, fontSize: 26, textAlign: "center", opacity: interpolate(f, [34 + lines.length * 8, 44 + lines.length * 8], [0, 1], clamp) }}>{note}</div>}
        <Sfx name="caja" at={20 + lines.length * 8} vol={0.4} />
      </div>
    </Safe>
  );
};

// ───────────────────────── Notificaciones
const NotifScene: React.FC<P<"notif">> = ({ title, notifs }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  return (
    <Safe gap={22}>
      <Words text={title} size={92} />
      {notifs.map(([app, txt], i) => {
        const s = 16 + i * 14;
        const p = spring({ frame: f - s, fps: 30, config: { damping: 14 } });
        return (
          <div key={i} style={{ background: "rgba(250,250,250,0.96)", color: "#111", borderRadius: 30, padding: "22px 26px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,0.25)", opacity: Math.min(1, p * 2), translate: `0px ${(1 - p) * -60}px`, fontFamily: "Inter" }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: app === "WhatsApp" ? "#25d366" : t.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontFamily: EMOJI, flexShrink: 0 }}>{app === "WhatsApp" ? "💬" : app === "Google" ? "📍" : "🔔"}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 24, color: "#666", fontWeight: 600 }}>{app} · ahora</div>
              <div style={{ fontSize: 32, fontWeight: 600, lineHeight: 1.25 }}>{txt}</div>
            </div>
            <Sfx name="ding" at={s} vol={0.3} />
          </div>
        );
      })}
    </Safe>
  );
};

// ───────────────────────── Mapa con pines
const MapScene: React.FC<P<"map">> = ({ title, pins, you }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const spots = [[160, 160], [520, 110], [380, 330], [120, 430], [600, 400], [300, 560], [560, 600]];
  return (
    <Safe gap={30}>
      <Words text={title} size={90} />
      <div style={{ position: "relative", height: 760, borderRadius: t.radius, overflow: "hidden", background: "#e8eef2", border: `3px solid ${t.line}` }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(90deg, transparent 47%, #fff 47% 53%, transparent 53%), linear-gradient(transparent 47%, #fff 47% 53%, transparent 53%)", backgroundSize: "260px 260px", opacity: 0.9 }} />
        <div style={{ position: "absolute", left: -50, top: 300, width: 1000, height: 60, background: "#fde68a", rotate: "-18deg" }} />
        <div style={{ position: "absolute", right: 40, top: 40, width: 200, height: 160, borderRadius: 40, background: "#bbf7d0" }} />
        {pins.map((name, i) => {
          const [x, y] = spots[i % spots.length];
          const s = 14 + i * 9;
          const p = spring({ frame: f - s, fps: 30, config: { damping: 9 } });
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, display: "flex", flexDirection: "column", alignItems: "center", opacity: f >= s ? 1 : 0, translate: `0px ${(1 - p) * -80}px` }}>
              <div style={{ background: "#fff", color: "#111", fontFamily: "Inter", fontWeight: 700, fontSize: 24, padding: "6px 14px", borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.2)", whiteSpace: "nowrap" }}>{name}</div>
              <span style={{ fontFamily: EMOJI, fontSize: 62 }}>📍</span>
              <Sfx name="pop" at={s} vol={0.3} />
            </div>
          );
        })}
        {you && (
          <div style={{ position: "absolute", left: 300, top: 640, fontFamily: t.body, fontWeight: 800, fontSize: 32, color: t.accent, border: `4px dashed ${t.accent}`, padding: "10px 22px", borderRadius: 16, background: "#fff", opacity: useIn(20 + pins.length * 9) }}>
            {you}
          </div>
        )}
      </div>
    </Safe>
  );
};

export const SceneView: React.FC<{ s: Scene; dur: number }> = ({ s, dur }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const p = { ...s, dur } as any;
  switch (s.type) {
    case "hook": return <Hook {...p} />;
    case "text": return <TextScene {...p} />;
    case "phone": return <PhoneScene {...p} />;
    case "site": return <SiteScene {...p} />;
    case "chat": return <ChatScene {...p} />;
    case "list": return <ListScene {...p} />;
    case "stat": return <StatScene {...p} />;
    case "split": return <SplitScene {...p} />;
    case "search": return <SearchScene {...p} />;
    case "price": return <PriceScene {...p} />;
    case "steps": return <StepsScene {...p} />;
    case "quiz": return <QuizScene {...p} />;
    case "calendar": return <CalendarScene {...p} />;
    case "dashboard": return <DashScene {...p} />;
    case "cta": return <CtaScene {...p} />;
    case "tip": return <TipScene {...p} />;
    case "grid": return <GridScene {...p} />;
    case "myth": return <MythScene {...p} />;
    case "receipt": return <ReceiptScene {...p} />;
    case "notif": return <NotifScene {...p} />;
    case "map": return <MapScene {...p} />;
  }
};

export const useVC = useVideoConfig;
