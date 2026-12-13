import type { Repo } from "@/lib/github";
import { toShares } from "@/lib/languages";
import { LanguageBar } from "./LanguageBar";
import { languageColor, formatPercent } from "@/lib/languages";

export function RepoCard({ repo }: { repo: Repo }) {
  const shares = toShares(repo.languages);
  return (
    <div className="rounded-xl border border-white/10 bg-white/[.03] p-4 transition hover:border-violet-400/40">
      <div className="flex items-start justify-between gap-2">
        <a href={repo.htmlUrl} target="_blank" rel="noreferrer" className="font-mono text-sm font-medium hover:text-violet-300">
          {repo.name}
        </a>
        <span className="text-xs text-zinc-500">★ {repo.stars}</span>
      </div>
      {repo.description && <p className="mt-1 line-clamp-2 text-xs text-zinc-500">{repo.description}</p>}
      <div className="mt-3">
        {shares.length ? <LanguageBar shares={shares} /> : <p className="text-xs text-zinc-600">Aucun code détecté</p>}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-400">
        {shares.slice(0, 4).map((s) => (
          <span key={s.name} className="flex items-center gap-1">
            <span className="size-2 rounded-full" style={{ background: languageColor(s.name) }} />
            {s.name} {formatPercent(s.percent)}
          </span>
        ))}
      </div>
    </div>
  );
}
