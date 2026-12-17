# Oriz Learning: agent instructions

Free study tools that run in the browser at `oriz.in/learning/`: NCERT chapter PDF browser (links to
ncert.nic.in, nothing re-hosted), SM-2 flashcards, timed mock tests, chapter explainers, a no-AI
short-answer checker, a study timer, a marks and CGPA calculator, a progress page with JSON backup, and
an optional AI study helper. Read `okf/index.md` first.

## Location

- Repository `chirag127/oriz-learn-study-aids-learning`, checked out at `C:/ws/repos/own/public/oriz-site/subs/oriz-learn/subs/oriz-learn-study-aids-learning`.
- It is a Git submodule of `oriz-learn` (under `oriz-site`). Layout: `site/` is the Astro website, `subs/` holds child submodules (none).
- Commit and push here first, then bump the pointer in the parent repo.
- The site uses `file:` paths to `oriz-site/subs/oriz-misc/subs/oriz-kit` (four folders up from `site/`).

## Stack

- Astro 7 static site in `site/` (`base: /learning`, `trailingSlash: always`), React islands for the tools.
- React 19, Tailwind 4, shadcn-style components, Lucide icons, system font, light and dark.
- Shell and design tokens from `oriz-kit` (`@chirag127/oriz-shell`, `@chirag127/oriz-design`, `file:` paths to `oriz-site/subs/oriz-misc/subs/oriz-kit`); AI from vendored `oz-ai` and `ai-settings` tarballs in `site/vendor/`.
- Cloudflare Worker, static assets only (`wrangler.jsonc`, `assets.base_path` `/learning`, no `main`).
- TypeScript strict, Biome, Vitest, Playwright with axe. pnpm 12, Node 22.14 or newer.

## Commands

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Type-check | `pnpm typecheck` | no output, exit 0 |
| Lint | `pnpm lint` | `Checked N files in ...ms. No fixes applied.` |
| Unit tests | `pnpm test` | `Test Files  N passed (N)` |
| Build | `pnpm build` | `30 page(s) built` |
| E2E | `pnpm test:e2e` | `N passed` |
| Preview | `pnpm preview` | serves `dist/` at `http://127.0.0.1:4347/learning/` |

Run `pnpm build` before `pnpm test:e2e`.

## Rules

- AI code loads only with dynamic `import()`.
- Never re-host NCERT PDFs. Link to `https://ncert.nic.in/textbook/pdf/<code><NN>.pdf`.
- Learning rules for children: the AI helper never uses Google Gemini (`lib/ai.ts`), uses at least the
  `no-log` privacy floor, AI screens show no ads, and study data stays in localStorage.
- Study content (`lib/content/decks.ts`) is written by hand. No AI runs in CI.
- Deploy only to `*.workers.dev` from this repo. The `oriz.in/learning/*` route is added by the Finalize stage.
- Commit identity: `76880977+chirag127@users.noreply.github.com`.

## Knowledge

- OKF v0.3 bundle in `okf/`. Update notes in place. Never create `log.md`.
