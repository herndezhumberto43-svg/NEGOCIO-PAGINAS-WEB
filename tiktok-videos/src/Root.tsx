import React from "react";
import { Composition } from "remotion";
import { Presentacion, PRESENTACION_FRAMES } from "./videos/Presentacion";
import { Precios, PRECIOS_FRAMES } from "./videos/Precios";
import { Estetica, ESTETICA_FRAMES } from "./videos/Estetica";
import { Mitos, MITOS_FRAMES } from "./videos/Mitos";
import { GoogleMaps, MAPS_FRAMES } from "./videos/GoogleMaps";

const v = { width: 1080, height: 1920, fps: 30 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="01-Presentacion" component={Presentacion} durationInFrames={PRESENTACION_FRAMES} {...v} />
    <Composition id="02-Precios" component={Precios} durationInFrames={PRECIOS_FRAMES} {...v} />
    <Composition id="03-Estetica" component={Estetica} durationInFrames={ESTETICA_FRAMES} {...v} />
    <Composition id="04-Mitos" component={Mitos} durationInFrames={MITOS_FRAMES} {...v} />
    <Composition id="05-GoogleMaps" component={GoogleMaps} durationInFrames={MAPS_FRAMES} {...v} />
  </>
);
