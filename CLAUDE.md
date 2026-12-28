# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

**`PLAN.md` is the build plan and sets the order of work.** It covers the skill-by-skill content map, the question-bank targets, the lab specs and the phases (§5 records what is done). Phases 0–6 are complete: the scaffold, the blueprint, the question schema, the content tests, the quiz engine (practice and mock exam), the progress store, all lessons, the question bank (single-select mixed with "select 2 of 5" and "select 3 of 6" items), all ten labs, and the polish phase. **Exam Guide v1.1 (effective 2026-12-07) replaced v1.0**, and PLAN.md §8 tracks the migration. The migration is complete: 7a (blueprint, mock format, archive and official samples), 7b (lessons and questions for the four new skills 2.7, 3.2, 4.2 and 6.4) and 7c (kept skills reviewed against the v1.1 descriptions: lessons rewritten, questions re-homed, cheat sheet updated, labs re-mapped, an L9 golden set). As parts get built, update this file so it describes what actually exists.

## Purpose

This is an interactive study app for the **Claude Certified Developer – Foundations (CCDV-F)** exam. It has three pillars:
- **Learn**: one lesson for each of the 24 blueprint skills, linking to official docs and Skilljar courses.
- **Check**: practice and mock exams written in the style of the real exam.
- **Build**: ten NFL-themed hands-on labs that together form one capstone app called "Gridiron Assistant".

## Sister apps

This app follows the shared layout of the exam-prep family in `../` (`../AIF-C01` is the template; `../DP-900_prep`, `../PCAP_prep`, `../LE-010_prep` and others follow it): the `src/app/` shell with grouped nav and footer, the theme tokens, the HomePage and ProgressPage patterns, and the `src/quiz/` module names. When a UI convention here is unclear, follow what those apps do. Unlike them, this app has no flashcards or in-browser runtime; its third pillar is **Build** (the Python labs).

## Authoritative sources

- **Exam Guide v1.1** (effective 7 December 2026) is the single source of truth for domains, domain weights and exam format. [PDF](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf). It publishes no per-skill weights. The v1.0 guide (July 2026) is linked from `src/content/archive/v1.0/blueprint.ts`.
- **Official prep path** (5 Skilljar courses, login required, so link to them and don't summarize them). [Path](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations)

Use these, not third-party prep sites. If the guide gets a new version, first freeze the current blueprint as `src/content/archive/v<old>/blueprint.ts` (as `archive/v1.0/` does), then update `src/content/blueprint.ts`. The content tests then show which lessons and question pools need to change. **Never delete content because the exam changed**: move it to the archive (see Archive below).

## Exam format the app must mirror

- 70 items in 120 minutes, of which 60 are scored and 10 are unscored items that are not identified. The mock exam has 70 items and scores them all.
- Items are multiple-choice or multiple-response, and **each item states how many answers to select**.
- Pass mark is a scaled 720 on a 100–1,000 scale.
- The score report shows pass/fail, the scaled score, and percent correct per domain.
- Items are scenario-based ("which approach best fits…"), with one defensible answer and plausible distractors. Guide §7 has the 3 official samples.

## Architecture

- **Stack**: Vite 8 + React 19 + TypeScript 6, Tailwind v4, React Router 8 (imported from `react-router`), Zod 4, MDX (`@mdx-js/rollup`, wired up but not used yet), Vitest 5 + RTL, and oxlint for linting. It is a static SPA with no backend.
- **Shell and naming**: `src/main.tsx` creates a data router (`createBrowserRouter`) from `src/app/routes.tsx`. Every page is lazy-loaded there inside `Layout`, so keep content imports out of `routes.tsx`, `Layout.tsx` and `main.tsx`. `src/app/Layout.tsx` holds the header nav and the footer. `NAV_GROUPS` makes the dropdowns (Learn: Lessons, Cheat sheet, Exam day, Archive; Quiz: Practice, Questions, Mock exam), and `STANDALONE` holds the top-level Labs and Progress links. Phones get a Menu button. The footer carries the non-affiliation line, the prep-path link and a note that the lab league is invented. Unknown paths show "Page not found". Every page needs an `h1`. The brand is **CCDV-F Prep**. UI wording is plain, like the siblings: Practice, Mixed set, Weak-spot drill, Session review, Progress. The football theme lives only in content (the labs' invented league and the lessons' `## On the field` sections).
- **Theme**: the colour tokens `brand` (field green), `brand-dark`, `accent` (gold), `chalk`, `ink`, `page`, `header` and `code` are set in `src/index.css` via `@theme`. Dark mode follows the OS by remapping the tokens and the slate scale once, so components don't use `dark:` variants (and `prose` takes no `prose-invert`). Because of the remap, `bg-brand-dark` turns light green in dark mode, so buttons use `bg-brand text-chalk`, and text on `bg-accent` uses `text-ink`. Light-mode `slate-500` is overridden to pass WCAG AA on the page colour, so use `slate-500` or darker for text. Use the slate scale, not neutral.
- **Deployment**: `.github/workflows/deploy.yml` publishes to GitHub Pages (https://mhoffmann-wbs.github.io/CCDV-F_prep/) on every push to `main`, after `npm run lint` and `npm test`. Pages serves the app under `/CCDV-F_prep/`, so the build sets `BASE_PATH` (read as Vite's `base`), and `createBrowserRouter` takes `basename: import.meta.env.BASE_URL`. Use router `Link`s, never hard-coded root-relative `<a href="/...">`, or links break under the sub-path. Pages has no SPA rewrites; the workflow copies `index.html` to `404.html` so deep links load.
- **Progress** (`src/progress/store.ts`) is the only module that touches `localStorage`. It is a versioned store: on a version mismatch it discards the stored data, so bump `VERSION` and add a migration in `load()` when the shape changes (v1 → v2 added each question's `streak`, the run of consecutive correct answers that a wrong answer resets). The storage key `gridiron-prep:progress` and the export's `app: 'gridiron-prep'` predate the rename to CCDV-F Prep; keep them, or existing learners lose their progress and their export files stop importing. Components read it with `useProgress()` (`useSyncExternalStore`). `exportProgress()` / `importProgress()` move progress between browsers as a JSON file (the Progress page's "Your data" section). Import validates the whole file with a Zod schema, migrates v1 exports and replaces everything, so keep `ProgressSchema` in step with the `Progress` type when the shape changes.
- **Quiz engine** (`src/quiz/`):
  - `grade.ts`: multiple-response items are scored all-or-nothing. `scoreExam` produces the official report shape (pass/fail, scaled score, per-domain results). The scaled score is a linear estimate and the UI must always label it as one.
  - `sampler.ts`: `buildMockExam` draws each skill's share from `allocateItems()`. When a skill's pool is too small, it fills the gap from the rest of the bank and scales the time limit to the real 120 min / 70 items pace. Pass `seededRng(n)` (from `random.ts`, with `shuffle`) in tests. `buildMixedSet` draws the untimed mixed set by weighted random sampling (skill chance ∝ blueprint weight), so short sets still reach light skills. `buildFocusSet` is the "least mastered" variant: it draws the per-skill counts the same way, then takes each skill's lowest-`streak` questions. `orderLeastMastered` gives skill and domain sessions the same mode by ordering their whole pool lowest streak first; practice mode reveals answers per item and does not record a mock result.
  - `ItemView`: renders both single- and multi-select items. It stops users selecting more than `selectCount`, and reveals every option's explanation. It doesn't shuffle options. Its root carries `data-question-id`, which UI tests use to find the item on screen. `ScoreTable` is the per-domain results table, shared by the mock report and the end of practice. With the `keyboard` prop it binds 1–6 and A–F to the options; enable it on only one `ItemView` per screen (not in `SessionReview`).
  - `shortcuts.ts`: `useShortcuts(map, enabled)` binds window keys for practice (Enter checks, then advances), the question bank (Enter, ←/→) and the mock exam (Enter/→ next, ← previous, M flags, because F is an answer letter; R returns to the review screen once it has been reached). It ignores keys typed into text fields and leaves Enter/Space on a focused button or link to the browser. `ShortcutHint` shows the keys on screens wider than a phone.
  - Routes in `src/app/routes.tsx`: `/` (home: exam format, pillars and the blueprint), `/learn` and `/learn/:skillId`, `/practice?skill=2.3`, `?domain=2` or `?mix=25` (mixed set), each optionally with `&focus=1` for least-mastered mode, or `?weak=1`, `/mock`.
  - `SessionReview`: the end-of-practice "Session review", listing every answered item (misses first), each expandable to the full item with the learner's answer revealed.
  - `/questions` (question bank, `QuestionsPage`) lists every stem with its mastery, filtered by `?skill=`/`?domain=` and `?mastery=`. `/questions/:questionId` shows one item to answer (recorded like a practice rep), with prev/next through the filtered list. Mastery levels come from `masteryOf()` in `src/progress/readiness.ts`: not tested, recent error (last answer wrong), past error since correct, always correct.
- **TypeScript projects**:
  - `tsconfig.app.json` covers app code and excludes tests.
  - `tsconfig.test.json` covers tests, adds Node types and allows `node:fs`.
  - `tsconfig.node.json` covers `vite.config.ts`.
  - Vitest runs without globals, so `src/test/setup.ts` registers Testing Library's `cleanup` explicitly.
- **Content is data.** Everything lives under `src/content/`, and the UI renders it generically. To add a lesson, question or lab, add data. Don't add new components for it.
  - `blueprint.ts`: 8 domains with their official weights and 24 skills (ids like `"2.3"`), Skilljar course mapping, lab mapping and exam-format constants. A skill's `weight` is an even share of its domain's weight; show it with `formatWeight()`. **Skill ids are permanent**: kept skills keep their v1.0 id, new skills take the next free number, and retired ids are never reused. So ids have gaps (domain 2 is 2.3, 2.5, 2.6, 2.7). It also holds `questionTarget()` (pool size per skill) and `allocateItems()` (largest-remainder split of the 70 mock items). Mock-exam sampling, readiness scoring and the content tests all derive from this file.
  - `archive/`: content of former guide versions that the current exam no longer covers. `archive/v1.0/` holds a frozen `blueprint.ts` (with `retiredSkills`), `questions/<skillId>.json` and `lessons/<skillId>.mdx`, keyed by v1.0 skill ids, plus `guides/<slug>.mdx`, snapshots of study guides as they stood for that version (loaded with `loadGuides()` from `guides/index.ts`). `archive/index.ts` loads them (`ARCHIVES`) and validates them against their own blueprint. Only `ArchivePage` (`/archive`, `/archive/:version/:skillId`, `/archive/:version/guides/:slug`, in the Learn menu) reads it; answers there aren't recorded. So archived content never reaches practice, mock exams, readiness or the question bank. When a question leaves the exam, move it to the archive file of its v1.0 skill. Before a lesson rewrite drops material, copy the old lesson there; before a guide is reworked for a new version, copy it to `archive/<version>/guides/`.
  - `schema.ts`: the Zod `QuestionSchema`, with cross-field checks: `correct.length === selectCount`, correct ids must exist among the options, and `skillId` must be in the blueprint.
  - `questions/<skillId>.json`: one array per skill. Per-skill files let several writers work in parallel without conflicts. They are loaded and validated through `import.meta.glob` in `bank.ts` (`QUESTIONS`, `questionsForSkill`). Ids are `q-<skillId>-NNN`, or `official-N` for the Exam Guide samples, which also carry `official: true` (v1.1's are `official-4` to `official-6`; v1.0's are archived). Ids are permanent because progress is keyed by them. A question that moves to another skill keeps its id, and `formerPrefixes` in `bank.test.ts` lists, per skill, the other id prefixes it may hold: 7.3's items merged into 7.2, the four new v1.1 skills took items from kept skills, and Phase 7c re-homed archived 2.1, 2.2, 2.4 and 5.2 items into the skills they still fit. Add a prefix there when you move an item. Moving an archived question back into the bank is allowed when it fits a current skill.
  - `lessons/<skillId>.mdx` (e.g. `2.5.mdx`, which is the reference template). Each file exports `meta` (validated by `LessonMetaSchema`: `skillId`, `updated`, `tldr`, `links[]` to official docs). The body has `## Key concepts`, `## Exam traps` and `## On the field` (an NFL example ending with a pointer to a lab), in that order, and `lessons.test.ts` enforces this. Skilljar course and lab links come from the blueprint, so don't repeat them in the MDX. MDX is compiled with `remark-gfm`, so tables work, but a bare `<` or `{` in prose breaks the build: wrap it in backticks. `/learn/:skillId` renders the lesson with Tailwind `prose` and ends with previous/next topic links in blueprint order (`LessonNav`). Pages are lazy-loaded (see Shell), so the lessons and question bank load as their own chunks. UI tests use an async `renderAt()` that waits for the lazy page.
  - `labs/L<n>.mdx` (lab pages, validated by `LabMetaSchema`). `meta.steps` drive the checklist, and their ids are stored in progress, so don't rename them. The body has `## Why this lab`, `## Setup`, `## Steps`, `## Done when` and `## Exam angle`, in that order. A lab's skills come from the blueprint (`skillsForLab`), not from the MDX. Routes: `/labs` and `/labs/:labId`.
  - `guides/<slug>.mdx` (study guides such as `cheat-sheet.mdx` and `exam-day.mdx`, validated by `GuideMetaSchema`: `slug`, `title`, `updated`, `summary`). `GuidePage` renders any guide at `/guides/:slug` with a Print button; the site header is hidden when printing. Guides may import from `blueprint.ts` (the exam-day guide reads `EXAM_FORMAT`), and links starting with `/` go through the router. The cheat sheet condenses the lessons, so when a lesson's facts change, update the matching cheat-sheet line too.
- **Content tests** (`src/content/*.test.ts`, one file per area: `blueprint`, `bank`, `lessons`, `guides`, `labs`) check blueprint integrity (weights sum to 100, domain weights match the guide, allocation) and question-bank integrity (schema, file/skill match, unique ids). `bank.test.ts` also runs the anti-giveaway checks in `quality.ts`:
  - no answer letter is the key in more than 40% of single-select items
  - the key is the longest option in at most 40% of them
  - no duplicate stems

  These checks skip the official samples, which keep their published order. Explanations must never mention option letters, so options can be reordered to rebalance the keys. The question *targets* are not enforced by tests. Track them with `npm run content:status`.
- **UI tests** (`src/pages/pages.test.tsx`) render `routes` through `createMemoryRouter` and run against the real question bank. Adding questions can change which item appears first and how big a pool is, so write these tests to be independent of order and pool size.
- **`labs/`** is a separate **Python** workspace managed by uv (`labs/pyproject.toml`). Learners run it themselves with their own `ANTHROPIC_API_KEY` or `ant auth login`; the web app never calls the Claude API and never stores keys.
  - `labs/gridiron/`: the shared package (Pydantic fixture loaders in `data.py`; `client`, `MODEL`, `TIERS` and `log_usage` in `client.py`).
  - `labs/fixtures/`: a fictional league (4 teams, 32 players, injuries, one full play-by-play game). All names are invented.
  - Each lab lives in `labs/L<n>-<slug>/` with `starter.py` and `solution.py`, or `starter/` and `solution/` folders for config-style labs such as L7. Offline tests are named `test_l<n>_*.py`, and helper modules carry an `l<n>_` prefix, because all labs share one pytest run.
  - Labs reuse each other's code rather than copying it: L5's MCP server wraps L4's `l4_league` views, and `l5_data.py` puts `L4-lineup-assistant/` on `sys.path` so the server also runs outside pytest. Tests load a lab's `solution.py` with `importlib` under a unique name (`l4_solution`, ...). Register the module in `sys.modules` before `exec_module` (as `test_l10_release.py` does): dataclasses and pydantic resolve postponed annotations through `sys.modules`, so an unregistered module fails at import. The L5 servers avoid the issue by not using `from __future__ import annotations`.
  - The MCP SDK is 2.x (`mcp.server.mcpserver.MCPServer`, formerly `FastMCP`; `mcp.Client` connects in-process in tests).
  - L9's golden set (`golden.json`, graded by `l9_golden.py`) holds hand-written expectations, never a model's output, with cases in both directions and a random dev/test split. Add cases to the dev split, and keep the gold out of `PICK_SYSTEM`.
  - Lab tests must never call the API. Commands: `cd labs && uv sync && uv run pytest`.

## Content rules

- Before writing API, model, pricing, Agent SDK or MCP details into lessons, questions or labs, check them with the `claude-api` skill. Never write them from memory. Skill 5.3 explicitly tests breaking changes across model releases.
- Write every question yourself. Never reproduce live exam content: candidates are under an NDA.
- Explanations should follow the reasoning style of the guide's sample rationales: say why the right answer fits the stated constraint, and why each distractor misses it.

## Commands

```bash
npm run dev             # Vite dev server
npm run build           # tsc -b + production build
npm run lint            # oxlint
npm test                # Vitest (run once); npm run test:watch for watch mode
npm run content:status  # question count per skill vs. target (Node runs the TS directly)
npm run content:quality [-- <file.json> ...]  # key-letter balance and giveaway checks, per file or whole bank
npm run content:links   # fetch every cited URL (needs network; not part of npm test)
npx vitest run src/content/bank.test.ts      # single file
npx vitest run -t "blueprint"                # single test by name
```

Link checks must look at the page, not only the status code: platform.claude.com serves missing pages as HTTP 200 with the generic title "Documentation | Claude Platform". `content:links` detects this, so run it after adding or changing any `sourceLinks`, lesson, lab or guide links. It skips the reserved example domains (`example.com`, `*.example`), so use those in illustrative requests.

Vitest caches `import.meta.glob` results. If a newly added lesson or question file doesn't show up in tests, run `npx vitest --clearCache`.
