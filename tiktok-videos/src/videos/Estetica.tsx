import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Bg, Body, C, Cta, F, Headline, Kicker, Phone, Progress, Safe, easeOut } from "../ui";

const T = 12;
const fadeT = () => (
  <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
);

// Cada nota aparece mientras el celular llega a esa parte de la página.
const NOTES: { from: number; to: number; text: string }[] = [
  { from: 0, to: 85, text: "Su nombre y un botón para *agendar*" },
  { from: 85, to: 170, text: "Sus servicios, *claros y bonitos*" },
  { from: 170, to: 255, text: "Para damas, caballeros *y niños*" },
  { from: 255, to: 340, text: "La clienta elige servicio, *día y hora*" },
  { from: 340, to: 420, text: "…y la cita le llega por *WhatsApp*" },
];

const Note: React.FC<{ text: string; len: number }> = ({ text, len }) => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [len - 8, len], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const parts = text.split(/\*(.*?)\*/);
  const p = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        fontFamily: F.head,
        fontWeight: 900,
        fontSize: 64,
        lineHeight: 1.05,
        textAlign: "center",
        opacity: Math.min(p, out),
        translate: `0px ${(1 - p) * 24}px`,
      }}
    >
      {parts[0]}
      <span style={{ color: C.a }}>{parts[1]}</span>
      {parts[2]}
    </div>
  );
};

const Tour: React.FC = () => (
  <Bg>
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 200, paddingRight: 70, gap: 40 }}>
      <div style={{ height: 150, width: 860, position: "relative" }}>
        {NOTES.map((n) => (
          <Sequence key={n.text} from={n.from} durationInFrames={n.to - n.from} layout="none">
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Note text={n.text} len={n.to - n.from} />
            </div>
          </Sequence>
        ))}
      </div>
      <Phone
        src="capturas/estetica.jpg"
        imgHeight={12664}
        width={540}
        stops={[
          [0, 0],
          [60, 0],
          [90, 0.215],
          [150, 0.24],
          [175, 0.475],
          [235, 0.5],
          [260, 0.79],
          [420, 0.79],
        ]}
      />
    </AbsoluteFill>
  </Bg>
);

export const ESTETICA_FRAMES = 75 + 420 + 85 + 120 - 3 * T;

export const Estetica: React.FC = () => (
  <AbsoluteFill>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={75}>
        <Bg>
          <Safe>
            <Kicker>Proyecto real</Kicker>
            <Headline text="Así queda la página de una *estética.*" size={124} start={4} stagger={3} />
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={420}>
        <Tour />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={85}>
        <Bg>
          <Safe>
            <Headline text="Sin llamadas. *Sin perder clientas.*" size={124} />
            <Body start={20}>Sirve igual para barberías, spas y uñas.</Body>
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={120}>
        <Cta word="CITA" line="y te digo cómo tener una así para tu negocio." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Progress />
  </AbsoluteFill>
);
