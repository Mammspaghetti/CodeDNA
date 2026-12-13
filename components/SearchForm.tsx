"use client";

import { useState } from "react";

export function SearchForm({
  onSearch,
  loading,
}: {
  onSearch: (u: string) => void;
  loading: boolean;
}) {
  const [value, setValue] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const v = value.trim();
        if (v) onSearch(v);
      }}
      className="flex w-full max-w-md gap-2"
    >
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Pseudo GitHub (ex : torvalds)"
        aria-label="Pseudo GitHub"
        className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-sm outline-none transition focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
      />
      <button
        disabled={loading || !value.trim()}
        className="rounded-lg bg-violet-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-violet-400 disabled:opacity-40"
      >
        {loading ? "Analyse…" : "Analyser"}
      </button>
    </form>
  );
}
