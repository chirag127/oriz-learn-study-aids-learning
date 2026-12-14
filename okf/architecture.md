---
type: architecture
title: Oriz Learning architecture
description: Routes, base path, static export and Cloudflare static Worker setup for oriz.in/learning.
provenance:
  source: repository code
  author: Claude Code
created: 2026-12-11
updated: 2026-12-11
---

# Architecture

## Repository location

- `chirag127/oriz-learn-study-aids-learning` is a submodule of `oriz-learn` in the `oriz-site` tree. Website in `site/`, child repos in `subs/`.
- The site depends on `oriz-kit` through `file:` paths (four folders up from `site/`). AI tarballs in `site/vendor/`.

## Routes (all under `/learning`)

| Route | What it does | Code |
| --- | --- | --- |
| `/` | Home: class strip and tool cards | `app/page.tsx` |
| `/ncert/` and `/ncert/class-N/` | 12 class pages, chapter PDF links, chapter status | `src/lib/ncert/catalog.ts`, `src/components/learning/ChapterTracker.tsx` |
| `/flashcards/` | SM-2 review of built-in decks, CSV export | `src/lib/srs.ts`, `src/components/learning/Flashcards.tsx` |
| `/mock-tests/` | Timed MCQ test, +1/0 or +4/-1, seeded papers | `src/lib/quiz.ts`, `src/components/learning/MockTest.tsx` |
| `/explainers/` and `/explainers/<slug>/` | Step-by-step chapter notes, English and Hindi PDF links | `src/lib/content/decks.ts` |
| `/short-answer/` | Keyword rubric check against a model answer (no AI) | `src/lib/rubric.ts` |
| `/ai-tutor/` | Optional AI helper, consent once per device, no Gemini, no ads | `src/lib/ai.ts`, `src/components/learning/AiTutor.tsx` |
| `/timer/` | Pomodoro timer, logs minutes | `src/lib/pomodoro.ts` |
| `/grades/` | Percentage, best of five, CGPA, marks needed | `src/lib/grades.ts` |
| `/progress/` | Dashboard, JSON export and import, clear | `src/lib/storage.ts` |
| `/privacy/` | Privacy notes | `src/pages/privacy.astro` |

## Build and hosting

- `site/astro.config.mjs` sets `base: /learning`, so assets live at `/learning/_astro/...` and `dist/` is flat.
- `wrangler.jsonc`: Worker `oriz-learning`, `assets.base_path` `/learning`, `not_found_handling` `404-page`,
  no `main` script, `workers_dev: true`.
- Shell (Header, Footer, BaseLayout) comes from `oriz-kit` via `file:` paths; tool pages are React islands.
- Canonical URLs and JSON-LD use `https://oriz.in/learning/...` (`src/lib/seo.ts`). Tool pages carry
  WebApplication, HowTo, FAQPage JSON-LD; the base layout adds BreadcrumbList.

## Data

- All learner data is in localStorage key `oriz-learning:v1` (`src/lib/storage.ts`). No server, no account.
