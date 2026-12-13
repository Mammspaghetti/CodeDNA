import { languageColor, type LanguageShare } from "@/lib/languages";

export function LanguagePie({ shares }: { shares: LanguageShare[] }) {
  const r = 40;
  const c = 2 * Math.PI * r;
  const arcs = shares.map((s, i) => ({
    ...s,
    len: (s.percent / 100) * c,
    offset: (shares.slice(0, i).reduce((a, x) => a + x.percent, 0) / 100) * c,
  }));
  return (
    <svg viewBox="0 0 100 100" className="size-48 -rotate-90" role="img" aria-label="Répartition des langages">
      {arcs.map((a) => (
        <circle
          key={a.name}
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={languageColor(a.name)}
          strokeWidth="20"
          strokeDasharray={`${a.len} ${c - a.len}`}
          strokeDashoffset={-a.offset}
        >
          <title>{a.name}</title>
        </circle>
      ))}
    </svg>
  );
}
