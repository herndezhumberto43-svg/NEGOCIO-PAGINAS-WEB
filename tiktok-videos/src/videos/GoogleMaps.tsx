import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Bg, Body, C, Cta, F, Headline, Kicker, Progress, Safe, useIn } from "../ui";

const T = 12;
const fadeT = () => (
  <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
);

const QUERY = "pizza cerca de mí";

const Result: React.FC<{ name: string; rating?: string; info: string; start: number; missing?: boolean }> = ({
  name,
  rating,
  info,
  start,
  missing,
}) => {
  const p = useIn(start, 16);
  return (
    <div
      style={{
        background: missing ? "transparent" : C.s,
        border: `3px ${missing ? "dashed" : "solid"} ${missing ? C.a : C.line}`,
        borderRadius: 32,
        padding: "30px 36px",
        display: "flex",
        gap: 28,
        alignItems: "center",
        opacity: p,
        translate: `0px ${(1 - p) * 30}px`,
        scale: String(0.97 + 0.03 * p),
      }}
    >
      <div
        style={{
          width: 96,
          height: 96,
          borderRadius: 24,
          flexShrink: 0,
          background: missing ? "transparent" : "linear-gradient(135deg,#ff8a50,#c2410c)",
          border: missing ? `3px dashed ${C.a}` : "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 54,
          fontWeight: 900,
          color: missing ? C.a : "#fff",
          fontFamily: F.head,
        }}
      >
        {missing ? "?" : name[0]}
      </div>
      <div>
        <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: 48, color: missing ? C.a : C.t }}>
          {name}
        </div>
        <div style={{ fontSize: 34, color: C.m, marginTop: 6 }}>
          {rating && <span style={{ color: "#fbbf24" }}>★ {rating} · </span>}
          {info}
        </div>
      </div>
    </div>
  );
};

const Search: React.FC = () => {
  const frame = useCurrentFrame();
  const chars = Math.min(QUERY.length, Math.max(0, Math.floor((frame - 6) / 2)));
  const caret = Math.floor(frame / 8) % 2 === 0 && chars < QUERY.length;
  return (
    <Bg glow={false}>
      <Safe gap={30}>
        <div
          style={{
            background: "#fff",
            color: "#111",
            borderRadius: 999,
            padding: "30px 44px",
            fontSize: 46,
            fontWeight: 500,
            display: "flex",
            gap: 20,
            alignItems: "center",
          }}
        >
          <span style={{ color: "#888" }}>⌕</span>
          <span>
            {QUERY.slice(0, chars)}
            <span style={{ opacity: caret ? 1 : 0 }}>|</span>
          </span>
        </div>
        <Result name="Pizzería La Esquina" rating="4.8" info="Abierto · 600 m" start={48} />
        <Result name="Pizzas Don Toño" rating="4.6" info="Abierto · 1.1 km" start={56} />
        <Result name="Tu negocio" info="No aparece en el mapa" start={84} missing />
      </Safe>
    </Bg>
  );
};

export const MAPS_FRAMES = 75 + 160 + 85 + 115 + 100 + 120 - 5 * T;

export const GoogleMaps: React.FC = () => (
  <AbsoluteFill>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={75}>
        <Bg>
          <Safe>
            <Headline text="Alguien busca *pizza cerca de mí…* ¿sales tú?" size={124} stagger={3} />
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={160}>
        <Search />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={85}>
        <Bg>
          <Safe>
            <Headline text="Si no sales en el mapa, *se van con otro.*" size={120} />
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={115}>
        <Bg>
          <Safe gap={30}>
            <Kicker>Alta en Google Maps</Kicker>
            <Headline text="$500" size={220} start={4} />
            <Body start={18}>
              Con tu horario, fotos, teléfono y el enlace a tu página.{" "}
              <b style={{ color: C.t }}>Va incluida en el paquete Negocio.</b>
            </Body>
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={100}>
        <Bg>
          <Safe>
            <Kicker>Consejo gratis</Kicker>
            <Headline text="Lo que más te sube son las *reseñas.*" size={116} start={4} />
            <Body start={22}>Pídeselas a tus clientes contentos.</Body>
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={120}>
        <Cta word="MAPA" line="y te ayudo a poner tu negocio en Google." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Progress />
  </AbsoluteFill>
);
