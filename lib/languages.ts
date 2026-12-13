export type LanguageBytes = Record<string, number>;

export interface LanguageShare {
  name: string;
  bytes: number;
  percent: number;
}

export type Level = "Dominant" | "Intermédiaire" | "Faible";

const COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  Java: "#b07219",
  "C#": "#178600",
  C: "#8a8a8a",
  "C++": "#f34b7d",
  Go: "#00add8",
  Rust: "#dea584",
  PHP: "#4f5d95",
  Ruby: "#cc342d",
  Swift: "#f05138",
  Kotlin: "#a97bff",
  HTML: "#e34c26",
  CSS: "#7c5cff",
  SCSS: "#c6538c",
  Shell: "#89e051",
  Vue: "#41b883",
  Dart: "#00b4ab",
  Lua: "#5b6bff",
};

const FALLBACK = ["#ff7a90", "#4fd1c5", "#f6ad55", "#9f7aea", "#63b3ed", "#68d391"];

export function languageColor(name: string): string {
  if (COLORS[name]) return COLORS[name];
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return FALLBACK[h % FALLBACK.length];
}

export function toShares(bytes: LanguageBytes): LanguageShare[] {
  const total = Object.values(bytes).reduce((a, b) => a + b, 0);
  if (total === 0) return [];
  return Object.entries(bytes)
    .map(([name, b]) => ({ name, bytes: b, percent: (b / total) * 100 }))
    .sort((a, b) => b.bytes - a.bytes);
}

export function mergeBytes(list: LanguageBytes[]): LanguageBytes {
  const out: LanguageBytes = {};
  for (const item of list)
    for (const [k, v] of Object.entries(item)) out[k] = (out[k] ?? 0) + v;
  return out;
}

export function levelFor(percent: number): Level {
  if (percent >= 30) return "Dominant";
  if (percent >= 8) return "Intermédiaire";
  return "Faible";
}

export const formatPercent = (p: number) =>
  `${p < 10 ? p.toFixed(1) : Math.round(p)}%`;
