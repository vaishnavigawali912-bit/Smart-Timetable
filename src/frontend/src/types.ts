export type ClassStatus = "upcoming" | "in-progress" | "completed";

export interface ClassEntry {
  id: bigint;
  subject: string;
  day: number; // 0=Mon ... 6=Sun
  startTime: string; // "HH:MM"
  endTime: string;
  instructor: string;
  colorIndex: number; // 0–4 maps to chart-1–5
}

export interface ClassInput {
  subject: string;
  day: number;
  startTime: string;
  endTime: string;
  instructor: string;
  colorIndex: number;
}

export interface ClassFormValues {
  subject: string;
  day: string;
  startTime: string;
  endTime: string;
  instructor: string;
  colorIndex: string;
}

export const DAY_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;
export const DAY_SHORT = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
] as const;

export const COLOR_LABELS = [
  "Peach",
  "Lavender",
  "Mint",
  "Lilac",
  "Citrine",
] as const;

// CSS var names for each color index
export const COLOR_VAR_CLASSES = [
  "bg-chart-1/20 border-chart-1/40 text-chart-1",
  "bg-chart-2/20 border-chart-2/40 text-chart-2",
  "bg-chart-3/20 border-chart-3/40 text-chart-3",
  "bg-chart-4/20 border-chart-4/40 text-chart-4",
  "bg-chart-5/20 border-chart-5/40 text-chart-5",
] as const;

export const COLOR_BG_SOLIDS = [
  "bg-chart-1/25",
  "bg-chart-2/25",
  "bg-chart-3/25",
  "bg-chart-4/25",
  "bg-chart-5/25",
] as const;

export const COLOR_DOT_CLASSES = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
] as const;
