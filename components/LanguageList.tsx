import { languageColor, levelFor, formatPercent, type LanguageShare, type Level } from "@/lib/languages";

const LEVEL_STYLE: Record<Level, string> = {
  Dominant: "bg-emerald-500/15 text-emerald-300",
  Intermédiaire: "bg-amber-500/15 text-amber-300",
  Faible: "bg-zinc-500/15 text-zinc-400",
};

export function LanguageList({ shares }: { shares: LanguageShare[] }) {
  return (
    <ul className="divide-y divide-white/5">
      {shares.map((s) => {
        const level = levelFor(s.percent);
        return (
          <li key={s.name} className="flex items-center gap-3 py-2 text-sm">
            <span className="size-3 rounded-full" style={{ background: languageColor(s.name) }} />
            <span className="flex-1">{s.name}</span>
            <span className="font-mono text-zinc-400">{formatPercent(s.percent)}</span>
            <span className={`w-28 rounded-full px-2 py-0.5 text-center text-xs ${LEVEL_STYLE[level]}`}>
              {level}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
