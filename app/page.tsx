import { CodeDna } from "@/components/CodeDna";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center gap-10 px-6 py-16">
      <header className="text-center">
        <h1 className="font-mono text-4xl font-bold tracking-tight">
          Code<span className="text-violet-400">DNA</span>
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          Découvrez l&apos;ADN des langages d&apos;un développeur GitHub.
        </p>
      </header>
      <CodeDna />
    </main>
  );
}
