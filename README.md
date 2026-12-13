# Oriz Learning

Free study tools that run in the browser at `oriz.in/learning/`: NCERT chapter PDF links, SM-2 flashcards,
timed mock tests, chapter explainers, a short-answer checker, a study timer, a marks and CGPA calculator,
a progress page, and an optional AI study helper. Study data stays in your browser.

## Where this repo lives

This repo is a Git submodule of the [oriz-apps](https://github.com/chirag127/oriz-apps) umbrella, at
`apps/oriz-learning/`. Work and commit here, then bump the pointer in `oriz-apps`.

## Commands

```sh
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build          # static export to out/
pnpm check:budget   # 220 KB gzip first-load JS per page
pnpm test:e2e       # Playwright against out/ on port 4347
```

Agent notes are in `AGENTS.md`. Architecture and decisions are in `okf/`.

## License

MIT
