"use client";

import { useRef, useState } from "react";
import { fetchUserRepos, GithubError, type Repo } from "@/lib/github";
import { SearchForm } from "./SearchForm";
import { Dashboard } from "./Dashboard";

export function CodeDna() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState<[number, number]>([0, 0]);
  const [error, setError] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  async function search(username: string) {
    abort.current?.abort();
    const ctrl = new AbortController();
    abort.current = ctrl;
    setLoading(true);
    setError(null);
    setRepos(null);
    try {
      const result = await fetchUserRepos(username, (d, t) => setProgress([d, t]), ctrl.signal);
      setRepos(result);
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setError(e instanceof GithubError ? e.message : "Une erreur inattendue est survenue.");
    } finally {
      if (abort.current === ctrl) setLoading(false);
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <SearchForm onSearch={search} loading={loading} />
      {loading && (
        <div className="w-full max-w-md" role="status">
          <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full bg-violet-400 transition-all"
              style={{ width: progress[1] ? `${(progress[0] / progress[1]) * 100}%` : "10%" }}
            />
          </div>
          <p className="mt-2 text-center text-xs text-zinc-500">
            {progress[1] ? `Analyse ${progress[0]}/${progress[1]} repositories…` : "Récupération des repositories…"}
          </p>
        </div>
      )}
      {error && (
        <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}
      {repos && <Dashboard repos={repos} />}
    </div>
  );
}
