import type { Repo } from "@/lib/github";
import { mergeBytes, toShares } from "@/lib/languages";
import { StatCard } from "./StatCard";
import { LanguageBar } from "./LanguageBar";
import { LanguagePie } from "./LanguagePie";
import { LanguageList } from "./LanguageList";
import { RepoCard } from "./RepoCard";

export function Dashboard({ repos }: { repos: Repo[] }) {
  // Les forks sont déjà exclus par fetchUserRepos ; on re-filtre par sécurité.
  const own = repos.filter((r) => !r.fork);
  const shares = toShares(mergeBytes(own.map((r) => r.languages)));

  if (!own.length || !shares.length)
    return <p className="text-zinc-400">Aucun repository public avec du code à analyser.</p>;

  return (
    <div className="w-full animate-[fadeIn_0.5s_ease-out] space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Projets analysés" value={own.length} />
        <StatCard label="Langage principal" value={shares[0].name} />
        <StatCard label="Langages utilisés" value={shares.length} />
      </div>

      <section className="rounded-xl border border-white/10 bg-white/[.03] p-6">
        <h2 className="mb-4 text-sm font-medium text-zinc-400">Répartition globale</h2>
        <LanguageBar shares={shares} />
        <div className="mt-6 grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <div className="mx-auto"><LanguagePie shares={shares} /></div>
          <LanguageList shares={shares} />
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-sm font-medium text-zinc-400">Repositories</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {own.map((r) => <RepoCard key={r.name} repo={r} />)}
        </div>
      </section>
    </div>
  );
}
