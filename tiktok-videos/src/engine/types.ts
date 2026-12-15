import type { ThemeName } from "./themes";
import type { Music } from "./themes";

type Base = { say: string };
export type Row = [string, string];

export type Scene = Base &
  (
    | { type: "hook"; text: string; style?: "words" | "slam" | "type" | "marker" | "stack" | "box"; kicker?: string; emoji?: string }
    | { type: "text"; title: string; body?: string; kicker?: string; emoji?: string; center?: boolean }
    | { type: "phone"; src: string; h: number; label?: string; stops?: [number, number][] }
    | { type: "site"; name: string; tagline: string; emoji: string; cta: string; items: [string, string, string?][]; label?: string }
    | { type: "chat"; name: string; msgs: Row[]; label?: string }
    | { type: "list"; title: string; items: Row[]; numbered?: boolean }
    | { type: "stat"; value: number; prefix?: string; suffix?: string; label: string; sub?: string }
    | { type: "split"; left: { title: string; items: string[] }; right: { title: string; items: string[] } }
    | { type: "search"; query: string; results: [string, string, string?][]; missing?: string }
    | { type: "price"; name: string; price: string; from?: boolean; items: string[]; tag?: string }
    | { type: "steps"; title: string; steps: string[] }
    | { type: "quiz"; question: string; options: string[]; answer: number }
    | { type: "calendar"; title: string; day: string; slots: string[]; pick: number }
    | { type: "dashboard"; title: string; kpis: Row[]; bars: number[] }
    | { type: "cta"; word: string; line: string }
    | { type: "tip"; kicker: string; text: string; emoji?: string }
    | { type: "grid"; title: string; items: Row[] }
    | { type: "myth"; n: number; myth: string; truth: string }
    | { type: "receipt"; title: string; lines: Row[]; total: string; note?: string }
    | { type: "notif"; title: string; notifs: Row[] }
    | { type: "map"; title: string; pins: string[]; you?: string }
  );

export type VideoSpec = {
  id: string; // "01-presentacion"
  title: string;
  theme: ThemeName;
  music?: Music;
  caption: string;
  tags: string;
  scenes: Scene[];
};
