import { languageColor, formatPercent, type LanguageShare } from "@/lib/languages";

export function LanguageBar({ shares }: { shares: LanguageShare[] }) {
  return (
    <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/5">
      {shares.map((s) => (
        <div
          key={s.name}
          title={`${s.name} ${formatPercent(s.percent)}`}
          style={{ width: `${s.percent}%`, background: languageColor(s.name) }}
          className="origin-left animate-[grow_0.8s_ease-out]"
        />
      ))}
    </div>
  );
}
