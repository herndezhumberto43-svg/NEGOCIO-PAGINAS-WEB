import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import "./fonts";
import { Deco } from "./deco";
import { ThemeCtx } from "./kit";
import { SceneView, Sfx } from "./scenes";
import { THEMES, type Theme } from "./themes";
import { sceneFrames, TRANS } from "./timing";
import type { VideoSpec } from "./types";

const presentation = (t: Theme, i: number) => {
  switch (t.transition) {
    case "slide": return slide({ direction: i % 2 ? "from-bottom" : "from-right" });
    case "slideUp": return slide({ direction: "from-bottom" });
    case "wipe": return wipe({ direction: i % 2 ? "from-left" : "from-top-left" });
    case "flip": return flip({ direction: i % 2 ? "from-left" : "from-right" });
    case "clock": return clockWipe({ width: 1080, height: 1920 });
    default: return fade();
  }
};

const Progress: React.FC<{ t: Theme }> = ({ t }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return <div style={{ position: "absolute", top: 0, left: 0, height: 10, width: 1080, background: t.accent, transformOrigin: "left", scale: `${f / (durationInFrames - 1)} 1` }} />;
};

const Handle: React.FC<{ t: Theme }> = ({ t }) => (
  <div style={{ position: "absolute", top: 120, left: 80, fontFamily: t.body, fontWeight: 700, fontSize: 30, color: t.fg, opacity: 0.55, letterSpacing: "0.02em" }}>@wagnerweb</div>
);

export const Video: React.FC<{ spec: VideoSpec }> = ({ spec }) => {
  const t = THEMES[spec.theme];
  const { durationInFrames } = useVideoConfig();
  const music = spec.music ?? t.music;
  return (
    <ThemeCtx.Provider value={t}>
      <AbsoluteFill style={{ background: t.bg, color: t.fg, fontFamily: t.body }}>
        <Deco t={t} />
        <TransitionSeries>
          {spec.scenes.flatMap((s, i) => {
            const d = sceneFrames(s);
            const seq = (
              <TransitionSeries.Sequence key={`s${i}`} durationInFrames={d} name={s.type}>
                <AbsoluteFill style={{ background: t.transition === "fade" ? undefined : t.bg }}>
                  {t.transition !== "fade" && <Deco t={t} />}
                  <SceneView s={s} dur={d} />
                </AbsoluteFill>
              </TransitionSeries.Sequence>
            );
            if (i === 0) return [seq];
            return [
              <TransitionSeries.Transition key={`t${i}`} presentation={presentation(t, i) as never} timing={t.transition === "flip" ? springTiming({ config: { damping: 200 }, durationInFrames: TRANS }) : linearTiming({ durationInFrames: TRANS })} />,
              seq,
            ];
          })}
        </TransitionSeries>
        <Handle t={t} />
        <Progress t={t} />
        <Audio
          src={staticFile(`audio/musica-${music}.mp3`)}
          loop
          volume={(f) => interpolate(f, [0, 15, durationInFrames - 30, durationInFrames], [0, 0.32, 0.32, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
        {spec.scenes.slice(1).map((_, i) => {
          const at = spec.scenes.slice(0, i + 1).reduce((a, s) => a + sceneFrames(s) - TRANS, 0);
          return <Sfx key={i} name="whoosh" at={at} vol={0.18} />;
        })}
      </AbsoluteFill>
    </ThemeCtx.Provider>
  );
};
