import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Bg, Body, C, Cta, F, Headline, Kicker, Progress, Safe, easeOut, useIn } from "../ui";

const T = 12;
const fadeT = () => (
  <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
);
const slideT = () => (
  <TransitionSeries.Transition
    presentation={slide({ direction: "from-right" })}
    timing={linearTiming({ durationInFrames: T })}
  />
);

const Myth: React.FC<{ n: number; myth: string; truth: string }> = ({ n, myth, truth }) => {
  const frame = useCurrentFrame();
  const strike = interpolate(frame, [34, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const p = useIn(2, 16);
  return (
    <Bg>
      <Safe gap={30}>
        <Kicker>Mentira #{n}</Kicker>
        <div
          style={{
            position: "relative",
            alignSelf: "flex-start",
            fontFamily: F.head,
            fontWeight: 900,
            fontSize: 112,
            lineHeight: 1.02,
            opacity: p * (1 - 0.55 * strike),
            translate: `0px ${(1 - p) * 30}px`,
          }}
        >
          “{myth}”
          <div
            style={{
              position: "absolute",
              left: -10,
              right: -10,
              top: "50%",
              height: 14,
              background: C.a,
              transformOrigin: "left",
              scale: `${strike} 1`,
              rotate: "-3deg",
            }}
          />
        </div>
        <div style={{ marginTop: 30 }}>
          <Body start={50} size={58} color={C.t}>
            {truth}
          </Body>
        </div>
      </Safe>
    </Bg>
  );
};

export const MITOS_FRAMES = 70 + 3 * 130 + 120 - 4 * T;

export const Mitos: React.FC = () => (
  <AbsoluteFill>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={70}>
        <Bg>
          <Safe>
            <Headline text="3 mentiras sobre tener *página web.*" size={130} stagger={3} />
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={130}>
        <Myth n={1} myth="Es carísimo" truth="Desde $2,000 tienes la tuya, con botón directo a tu WhatsApp." />
      </TransitionSeries.Sequence>
      {slideT()}
      <TransitionSeries.Sequence durationInFrames={130}>
        <Myth
          n={2}
          myth="Con Facebook basta"
          truth="En Facebook te pierdes entre publicaciones. Con tu página, el cliente ve tus precios y te escribe directo."
        />
      </TransitionSeries.Sequence>
      {slideT()}
      <TransitionSeries.Sequence durationInFrames={130}>
        <Myth
          n={3}
          myth="Necesito saber de computadoras"
          truth="No. Tú me mandas fotos y precios. Yo hago todo y te enseño a usarla."
        />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={120}>
        <Cta word="1, 2 o 3" line="¿Cuál creías tú? Y si quieres tu página, escríbeme." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Progress />
  </AbsoluteFill>
);
