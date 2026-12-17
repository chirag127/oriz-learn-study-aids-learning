# Oriz Learning

Free study tools that run in the browser at `oriz.in/learning/`: NCERT chapter PDF links, SM-2 flashcards,
timed mock tests, chapter explainers, a short-answer checker, a study timer, a marks and CGPA calculator,
a progress page, and an optional AI study helper. Study data stays in your browser.

## Where this repo lives

This repo is a Git submodule of `oriz-learn`, inside the `oriz-site` tree. The website is in `site/`; child repos go in `subs/`.

## Commands

```sh
cd site
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build          # static Astro build to dist/
pnpm test:e2e       # Playwright against dist/ on port 4347
```

Agent notes are in `AGENTS.md`. Architecture and decisions are in `okf/`.

## License

AGPL-3.0-or-later
