# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Status

Fresh `create-next-app` scaffold (single commit, only `app/layout.tsx` and `app/page.tsx` so far). No tests and no test runner are configured.

## Commands

- `npm run dev` — dev server (http://localhost:3000)
- `npm run build` / `npm start` — production build / serve
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`; runs `eslint` with no args, so it lints the whole project)
- Type check: `npx tsc --noEmit`

## Next.js version warning

`next` is 16.5.1 with React 19 — newer than most training data. [AGENTS.md](AGENTS.md) requires reading the relevant guide in `node_modules/next/dist/docs/` (start at `index.md` / `llms.txt`) before writing Next.js code, and heeding deprecation notices. `next dev` rewrites the AGENTS.md block; commit it rather than removing it.

## Configuration notes

- [next.config.ts](next.config.ts) enables `cacheComponents` and `partialPrefetching` (Cache Components model: dynamic data access must be handled accordingly — check the docs) plus `experimental.agentFeedback` (see AGENTS.md for the feedback reporting pass required before final responses).
- Tailwind CSS 4 is wired through Turbopack rules (`@tailwindcss/turbopack` loader for `*.css`) instead of PostCSS; styles enter via `@import "tailwindcss"` in `app/globals.css`.
- App Router only (`app/`). Layout uses the global `LayoutProps<"/">` type helper rather than importing a props type. Path alias `@/*` maps to the repo root.
