import type { Scene, VideoSpec } from "./types";

export const FPS = 30;
export const TRANS = 12;

const MIN: Partial<Record<Scene["type"], number>> = {
  hook: 70, cta: 110, phone: 150, site: 160, chat: 150, list: 120, stat: 100, split: 140, search: 150,
  price: 130, steps: 140, quiz: 140, calendar: 140, dashboard: 140, grid: 120, myth: 120, receipt: 140, notif: 140, map: 140,
};

/** Duración de cada escena: lo suficiente para leer el diálogo en voz alta (~2.5 palabras por segundo). */
export const sceneFrames = (s: Scene) => {
  const words = s.say.trim().split(/\s+/).filter(Boolean).length;
  const spoken = Math.round((words / 2.5) * FPS) + 20;
  return Math.max(MIN[s.type] ?? 90, spoken);
};

export const videoFrames = (v: VideoSpec) => v.scenes.reduce((a, s) => a + sceneFrames(s), 0) - (v.scenes.length - 1) * TRANS;
