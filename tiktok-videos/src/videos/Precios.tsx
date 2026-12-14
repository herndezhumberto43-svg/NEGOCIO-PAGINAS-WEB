import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Bg, Body, C, Cta, F, Headline, Kicker, Phone, Progress, Safe, useIn } from "../ui";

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

const Item: React.FC<{ children: React.ReactNode; start: number }> = ({ children, start }) => {
  const p = useIn(start, 14);
  return (
    <div
      style={{
        display: "flex",
        gap: 18,
        alignItems: "flex-start",
        fontSize: 42,
        lineHeight: 1.25,
        fontWeight: 500,
        opacity: p,
        translate: `${(1 - p) * -24}px 0px`,
      }}
    >
      <span style={{ color: C.a, fontWeight: 700 }}>✓</span>
      <span>{children}</span>
    </div>
  );
};

const Package: React.FC<{
  name: string;
  price: string;
  from?: boolean;
  items: string[];
  phone?: { src: string; h: number };
  tag?: string;
}> = ({ name, price, from, items, phone, tag }) => {
  const p = useIn(4, 18);
  return (
    <Bg>
      <Safe gap={28}>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <Kicker>Paquete {name}</Kicker>
          {tag && (
            <div
              style={{
                background: C.a,
                color: "#fff",
                fontSize: 28,
                fontWeight: 600,
                padding: "6px 18px",
                borderRadius: 999,
                opacity: p,
              }}
            >
              {tag}
            </div>
          )}
        </div>
        <div
          style={{
            fontFamily: F.head,
            fontWeight: 900,
            fontSize: 190,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            opacity: p,
            translate: `0px ${(1 - p) * 40}px`,
          }}
        >
          {from && <span style={{ fontSize: 60, color: C.m, display: "block" }}>desde</span>}
          {price}
        </div>
        <div style={{ display: "flex", gap: 34, alignItems: "flex-start", marginTop: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 22, flex: 1 }}>
            {items.map((it, i) => (
              <Item key={it} start={16 + i * 5}>
                {it}
              </Item>
            ))}
          </div>
          {phone && (
            <Phone src={phone.src} imgHeight={phone.h} width={340} start={10} stops={[[20, 0], [110, 0.25]]} />
          )}
        </div>
      </Safe>
    </Bg>
  );
};

export const PRECIOS_FRAMES = 75 + 60 + 130 + 140 + 130 + 95 + 120 - 6 * T;

export const Precios: React.FC = () => (
  <AbsoluteFill>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={75}>
        <Bg>
          <Safe>
            <Headline text="¿Te cobraron *$15,000* por una página web?" size={124} stagger={3} />
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={60}>
        <Bg>
          <Safe>
            <Headline text="Mis precios, *sin rodeos.*" size={130} />
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={130}>
        <Package
          name="Básico"
          price="$2,000"
          items={["Página de una sección", "Tu menú o productos", "Horario y ubicación", "Botón a tu WhatsApp", "Lista en 5 días"]}
          phone={{ src: "capturas/fuoco.jpg", h: 6000 }}
        />
      </TransitionSeries.Sequence>
      {slideT()}
      <TransitionSeries.Sequence durationInFrames={140}>
        <Package
          name="Negocio"
          tag="El más pedido"
          price="$4,500"
          items={["Página completa", "Catálogo con precios", "Galería de tus trabajos", "Alta en Google Maps", "4 diseños para redes"]}
          phone={{ src: "capturas/estetica.jpg", h: 12664 }}
        />
      </TransitionSeries.Sequence>
      {slideT()}
      <TransitionSeries.Sequence durationInFrames={130}>
        <Package
          name="Pro"
          price="$8,000"
          from
          items={[
            "Todo lo del paquete Negocio",
            "Panel de ventas, inventario y fiados",
            "Funciona desde tu celular",
            "Hecho a la medida de tu negocio",
          ]}
        />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={95}>
        <Bg>
          <Safe>
            <Headline text="¿Tu presupuesto es *otro?*" size={124} />
            <Body start={18}>Dime cuánto puedes invertir y lo ajustamos.</Body>
          </Safe>
        </Bg>
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={120}>
        <Cta word="PRECIO" line="y te mando una propuesta para tu negocio." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Progress />
  </AbsoluteFill>
);
