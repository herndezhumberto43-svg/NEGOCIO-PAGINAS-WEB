import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Bg, Body, C, Cta, F, Headline, Kicker, Phone, Progress, Safe, useIn } from "../ui";

const T = 12;
const fadeT = () => (
  <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
);

const ProjectSlide: React.FC<{ name: string; type: string; src: string; h: number }> = ({
  name,
  type,
  src,
  h,
}) => {
  const p = useIn(0, 14);
  return (
    <AbsoluteFill
      style={{ alignItems: "center", paddingTop: 230, paddingRight: 70, gap: 36 }}
    >
      <div style={{ textAlign: "center", opacity: p }}>
        <div style={{ fontFamily: F.head, fontWeight: 900, fontSize: 72 }}>{name}</div>
        <div style={{ fontSize: 40, color: C.m, fontWeight: 500 }}>{type}</div>
      </div>
      <Phone src={src} imgHeight={h} width={500} stops={[[6, 0], [52, 0.32]]} />
    </AbsoluteFill>
  );
};

const Projects: React.FC = () => (
  <Bg>
    <Sequence durationInFrames={52}>
      <ProjectSlide name="Carnitas" type="Pedidos por WhatsApp" src="capturas/carnitas.jpg" h={6000} />
    </Sequence>
    <Sequence from={52} durationInFrames={52}>
      <ProjectSlide name="Estética" type="Citas por WhatsApp" src="capturas/estetica.jpg" h={12664} />
    </Sequence>
    <Sequence from={104} durationInFrames={56}>
      <ProjectSlide name="Pizzería" type="Menú y pedidos a domicilio" src="capturas/fuoco.jpg" h={6000} />
    </Sequence>
  </Bg>
);

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Bg>
      <Safe>
        <Headline text="Tu negocio *no existe* si no sale en *Google.*" size={128} stagger={3} />
        <div
          style={{
            height: 10,
            width: 300,
            background: C.a,
            transformOrigin: "left",
            scale: `${interpolate(frame, [26, 46], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} 1`,
          }}
        />
      </Safe>
    </Bg>
  );
};

export const PRESENTACION_FRAMES = 75 + 80 + 160 + 95 + 85 + 120 - 5 * T;

export const Presentacion: React.FC = () => (
  <AbsoluteFill>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={75}>
        <Hook />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={80}>
        <Bg>
          <Safe>
            <Kicker>Wagner Web</Kicker>
            <Headline text="Hago *páginas web* para negocios." size={112} start={4} />
            <Body start={18}>Taquerías, estéticas, pizzerías, tienditas…</Body>
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={160}>
        <Projects />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={95}>
        <Bg>
          <Safe>
            <Headline text="No necesitas saber de *computación.*" size={112} />
            <Body start={20}>
              Yo hago todo, te la entrego en <b style={{ color: C.t }}>5 a 10 días</b> y te enseño
              a usarla.
            </Body>
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={85}>
        <Bg>
          <Safe>
            <Headline text="Trabajo con negocios de *todo México.*" size={112} />
            <Body start={20}>Todo por WhatsApp, sin que salgas de tu negocio.</Body>
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={120}>
        <Cta />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Progress />
  </AbsoluteFill>
);
