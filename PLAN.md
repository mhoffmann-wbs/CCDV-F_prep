# Build Plan — CCDV-F Prep App (formerly "Gridiron Prep")

This plan is based on two official sources:
- **Exam Guide v1.0** (effective July 2026, exam code CCDV-F). It is the authoritative blueprint. [PDF](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6nizmqk8tpzpfjvt6qmmav7rh%2Fpublic%2F1783542875%2FClaude+Certified+Developer+%E2%80%93+Foundations+Exam+Guide.pdf)
- **Official prep path** on Anthropic Partner Academy (Skilljar): 5 courses, about 13 hours. [Path](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations)

Where this plan and the Exam Guide disagree, the Exam Guide wins.

---

## 1. Exam facts the app must mirror (Exam Guide §5, §9)

| Fact | Value | App consequence |
|---|---|---|
| Items | 53 | The mock exam has exactly 53 items |
| Format | Multiple-choice and multiple-response; **each item states how many to select** | Item schema needs `selectCount`; the stem shows "(Select TWO)" |
| Time | 120 min | Mock exam has a 120-minute countdown, flag-for-review, and a review screen |
| Pass | Scaled 720 on a 100–1,000 scale | Show an estimated scaled score (linear mapping, clearly labelled as an estimate) |
| Report | Pass/fail, scaled score, and **percent correct by domain** | The results screen copies this layout |
| Style | Scenario-based "which approach best fits…" (see §8 samples) | Every item is a scenario with one best answer and plausible distractors |

## 2. Blueprint → content map (25 skills)

Each skill is one lesson page plus one question pool. Question pool sizes are about 3 × the skill's weight in percent, with a minimum of 6, which gives **~303 items**. That is enough for about 5 mock exams that don't overlap much. The mock exam allocates its 53 items across skills by weight using largest-remainder rounding.

The **Skilljar** column maps each skill to the official course that covers it: C1 MSO Foundations · C2 Production-Grade Prompting, Agents & Tool Use · C3 Claude Code, MCP & Integration · C4 Production Engineering, Evals & Security · C5 Accelerators & IP Contribution.

| # | Domain / Skill | Weight | Items | Skilljar | NFL lab |
|---|---|---|---|---|---|
| **1** | **Agents and Workflows** | **14.7** | | | |
| 1.1 | Agent Architecture (workflow vs agent, supervisor hierarchies, subagents) | 4.5 | 14 | C2 | L6 |
| 1.2 | Agent Construction (Agent SDK, custom loops/harnesses, self-hosted vs Anthropic-hosted, hooks) | 5.3 | 16 | C2 | L6 |
| 1.3 | Agent Patterns & Frameworks (tool loops, sub-agents, memory, context mgmt; Strands, LangGraph, PydanticAI) | 4.9 | 15 | C2 | L4, L6 |
| **2** | **Applications and Integration** | **33.1** | | | |
| 2.1 | Understanding Requirements | 3.4 | 10 | C3, C5 | L10 |
| 2.2 | Systems Life Cycle | 2.8 | 8 | C5 | L10 |
| 2.3 | Claude API Mechanics (messages, tools, streaming, vision, thinking, caching, 3rd-party vendors, batch vs realtime) | 6.8 | 20 | C1, C2 | L1, L2, L3 |
| 2.4 | Software Engineering Foundations (REST, JSON, async, VCS, SDLC, code review, refactoring) | 7.4 | 22 | C1, C3 | all |
| 2.5 | Claude Application Design (instruction interpretation across interfaces, content boundaries, schema design, session hygiene, plugins) | 8.6 | 26 | C2, C3 | L1, L7 |
| 2.6 | Configuration Management (CLAUDE.md, settings.json, model pinning, prompt versioning, plugin deps) | 4.1 | 12 | C3, C5 | L7, L10 |
| **3** | **Claude Code** | **3.1** | | | |
| 3.1 | Claude Code Operation (rules, skills, commands, agents, memory, headless/streaming/auto mode, CLAUDE.md hierarchy, settings.json) | 3.1 | 9 | C3 | L7 |
| **4** | **Eval, Testing, and Debugging** | **2.6** | | | |
| 4.1 | Debugging & Error Handling (error types, recovery, trace analysis, integration-vs-model isolation) | 2.6 | 8 | C4 | L9 |
| **5** | **Model Selection and Optimization** | **16.8** | | | |
| 5.1 | LLM Fundamentals (tokens, context window, sampling, non-determinism, fast mode, extended/adaptive thinking, effort, zero/one/multi-shot) | 5.2 | 16 | C1 | L1 |
| 5.2 | Technical Fundamentals (SDKs wrapping REST, websockets) | 6.1 | 18 | C1 | L1, L5 |
| 5.3 | Model Selection & Tradeoffs (Opus/Sonnet/Haiku, quality/latency/cost, breaking changes across releases) | 2.7 | 8 | C1, C5 | L2 |
| 5.4 | Cost & Token Management (usage tracking, cost modelling, prompt caching, cache checkpointing) | 2.8 | 8 | C4 | L2 |
| **6** | **Prompt and Context Engineering** | **11.0** | | | |
| 6.1 | Context Engineering (drift/bloat, tool-output pruning, compaction, subagent isolation) | 3.8 | 11 | C2 | L4, L6 |
| 6.2 | Prompt Engineering (clarity, few-shot, system vs user, output constraints, iteration, input sanitization) | 4.6 | 14 | C2 | L1 |
| 6.3 | Output Handling (structured output, validation, defensive parsing, skepticism) | 2.6 | 8 | C2 | L1, L9 |
| **7** | **Security and Safety** | **8.1** | | | |
| 7.1 | AI Application Security (prompt injection, jailbreaks, untrusted input, leakage, PII, authN/authZ) | 3.2 | 10 | C4 | L8 |
| 7.2 | Guardrails & Safe Deployment (layered guardrails, least privilege, IAM) | 2.3 | 7 | C4 | L8 |
| 7.3 | Claude Hooks (blocking destructive actions) | 1.0 | 6 | C3 | L6, L7 |
| 7.4 | Identity, Secrets & Key Management | 1.6 | 6 | C3, C4 | L8, L10 |
| **8** | **Tools and MCPs** | **10.6** | | | |
| 8.1 | Tool Implementation (schemas, descriptions, errors, client vs server tools, approval patterns, dispatch) | 4.4 | 13 | C2 | L4 |
| 8.2 | MCP Server Development (tools/resources/prompts, stdio vs remote transports, deployment) | 2.1 | 6 | C3 | L5 |
| 8.3 | Agentic Customization (built-in tools vs custom tools vs Skills vs MCP) | 4.1 | 12 | C3 | L5, L7 |

The six heaviest skills (**2.5, 2.4, 2.3, 5.2, 1.2, 5.1**) carry 39.4% of the exam. Content depth should follow that.

## 3. NFL hands-on labs ("Gridiron Assistant")

There is **one cumulative capstone** with ten labs. Exam Guide §7 recommends building "at least one Claude application that exercises the API, integrates one or more tools, applies basic prompt and context engineering, and includes simple security and evaluation practices", and these labs together do exactly that. Each lab has the same parts: a goal, a starter folder, a step checklist, a "done when" check, "exam angle" notes (the traps it teaches), and links to docs and Skilljar.

The learner runs everything locally with their own `ANTHROPIC_API_KEY`. Data comes from small bundled JSON fixtures (fictional players and games), so there is no dependency on a live NFL API.

| Lab | Build | Skills |
|---|---|---|
| L1 | **Play-by-play summarizer**: system prompt, XML-tagged input, few-shot, streaming, JSON output validated with Zod, token counting | 2.3, 2.5, 5.1, 5.2, 6.2, 6.3 |
| L2 | **Weekly recap batch job**: Message Batches API for all games, a cached shared league context (prompt caching), a cost report comparing Haiku, Sonnet and Opus | 2.3, 5.3, 5.4 |
| L3 | **Injury report reader**: send the PDF or image of a team injury report, reuse it through the Files API | 2.3 |
| L4 | **Fantasy lineup assistant**: custom tools (`get_player_stats`, `get_injury_status`, `set_lineup` with approval), a manual tool-use loop, parallel tool calls, tool-output pruning | 1.3, 6.1, 8.1 |
| L5 | **League Stats MCP server**: expose L4's tools plus resources and prompts over stdio, then remote; connect it to Claude Code and to the API app | 5.2, 8.2, 8.3 |
| L6 | **Scouting report agent**: Agent SDK, a supervisor with "film" and "stats" subagents, memory across sessions, a hook that blocks writes outside `reports/`, and a comparison against a fixed workflow version | 1.1, 1.2, 1.3, 6.1, 7.3 |
| L7 | **Claude Code on the repo**: `/init`, the CLAUDE.md hierarchy, rules, `settings.json` permissions, a custom slash command `/game-preview`, a Skill, a PreToolUse hook, packaging as a plugin, a headless run in CI | 2.5, 2.6, 3.1, 7.3, 8.3 |
| L8 | **Fan chat guardrails**: injection-laden fan messages, untrusted-content isolation, PII redaction, layered guardrails, secrets stored in env or a vault and never in the prompt | 7.1, 7.2, 7.4 |
| L9 | **Pick'em evals and debugging**: an eval set of graded predictions, code graders plus LLM-as-judge calibrated against hand labels, error classification (retry 429/529 vs fail fast on 400), trace review | 4.1, 6.3 |
| L10 | **Ship it**: model version pinning, prompt versioning, a decision record comparing first-party API, Bedrock and Vertex, a requirements and SDLC checklist | 2.1, 2.2, 2.6, 7.4 |

## 4. App features

1. **Dashboard**: readiness per domain, weighted by the blueprint, plus the weakest 5 skills and a "next step" suggestion.
2. **Study path**: the 25 skill lessons, grouped by domain. Each lesson has:
   - TL;DR
   - key concepts
   - "Exam traps" (based on the reasoning shown in the §8 sample rationales)
   - an NFL mini-example
   - official links (docs, plus the matching Skilljar course)
   - a "Mark as read" button
3. **Practice**: choose a domain or skill and get immediate feedback, with an explanation for every option.
4. **Mock exam**: 53 items, 120 minutes, flag and review, results in the official report format.
5. **Weak-area drill**: picks items from the skills with the lowest accuracy that haven't been seen recently.
6. **Labs**: lab pages with checklists that are saved to progress.
7. **Resources**: the Skilljar path, the 9 recommended prerequisite courses, and Anthropic docs. It also links registration (Partner Academy, then Pearson VUE) and summarizes the policies: retake waits of 14, 30 and 90 days, and 12-month validity.

## 5. Build order (what to create now)

**Status (2026-10-20):**
- Phase 0 is done for the web app. `labs/` is not set up yet; it is deferred to Phase 5.
- Phase 1 is done. Lesson and lab schemas will be added along with their phases.
- The 3 official sample items are seeded.
- Phase 2 is done: the progress store, practice mode, the mock exam (weighted sampler, timer, flag/review, results report) and 12 original 2.3 items.
- Phase 3 is done: all 25 lessons (`src/content/lessons/*.mdx`), checked against the docs on 2026-10-20.
- Phase 4 is done: 303 items (60 multi-response; difficulty about 29/51/20%; keys balanced A–D; all 135 links verified with `content:links`).
- Phase 5 is done (2026-10-26): all ten labs, in **Python** (uv), built in order of the exam weight they cover. Their offline tests run without a key; the live steps have not yet been run end to end against the API.
- Phase 6 is done: Scoreboard dashboard, weak-area drill, dark mode and phone layout.
- 2026-12-25: Exam Guide v1.1 (effective 2026-12-07) replaced v1.0. Migration phase 7a is done; the remaining work is in §8.
- 2026-12-28: the v1.1 migration is complete (phases 7a–7c, see §8).
- 2026-12-25: adopted the sibling apps' shared layout (grouped nav and footer in `src/app/`, shared theme tokens, HomePage and Progress page, plain UI wording, sibling module names). The app is now branded CCDV-F Prep; the Scoreboard is the Progress page.

### Phase 0: Scaffold
- `git init`. Vite + React + TS, Tailwind, React Router, Zod, Vitest + RTL, ESLint, MDX via `@mdx-js/rollup`
- Starting with `labs/`: a separate TS workspace with `@anthropic-ai/sdk`, `@anthropic-ai/claude-agent-sdk` and `@modelcontextprotocol/sdk`

### Phase 1: Content model (foundation; everything else depends on it)
- `src/content/blueprint.ts`: 8 domains and 25 skills with the exact weights from §2, Skilljar course mapping, and lab mapping
- Zod schemas for `Question`, `Lesson` frontmatter and `Lab`
- `content.test.ts` checks that:
  - weights sum to 100
  - every skill has ≥ its target number of items and a lesson
  - every option has an explanation
  - `correct.length === selectCount`
  - there are no duplicate ids

### Phase 2: Engine + vertical slice
- Progress store in localStorage, versioned so it can be migrated later
- Question renderer that handles single and multi-select
- Practice mode, mock exam (weighted sampler, timer, flag/review), results report
- Seed questions: the **3 official sample items** (labelled "Official sample") plus about 10 original items for skill 2.3, to exercise the whole flow end to end

### Phase 3: Lessons (heaviest skills first)
- Order: 2.5 → 2.4 → 2.3 → 5.2 → 1.2 → 5.1 → 1.3 → 6.2 → 1.1 → 8.1, then the rest

### Phase 4: Question bank
- About 303 items in the same order as the lessons
- About 20% multiple-response
- Every item cites its doc in `sourceLinks`

### Phase 5: Labs
- Write L1 and L4 first: they cover the most weight and are prerequisites for L5 and L6
- Then L2, L6, L7, L5, L8, L9, L3, L10

### Phase 6: Polish
- Dashboard readiness, weak-area drill, dark mode, mobile layout

## 6. Content rules
- Write every item yourself. Never reproduce live exam content: candidates sign an NDA (§13), and the app must not encourage using dumps.
- Check model IDs, API parameters, pricing and feature names against current docs (in Claude Code, use the `claude-api` skill) before writing them. The exam tests breaking changes across model releases (5.3), so content has to be current.
- Skilljar lessons require a login, so link to the courses rather than summarizing their contents.

## 7. Notes for question writers (from lesson research, 2026-10-20)

Facts in current docs that differ from older material. Use them for correct answers and plausible distractors, and re-check them before relying on them.
- **Models and API**
  - Non-default `temperature`, `top_p` and `top_k` return a 400 on current models, so "set temperature to 0" is a good distractor.
  - `budget_tokens` thinking and assistant prefill are rejected.
  - Opus 5.5 can't turn thinking off; its default effort is `medium`.
  - Forced `tool_choice` (`any` or `tool`) is rejected on Opus 5.5, Sonnet 5.5 and Fable 5.1.
- **Model IDs:** dateless IDs (`claude-sonnet-5-5`) are fixed snapshots, not "latest" pointers.
- **Errors**
  - A usage tier's monthly spend cap returns a 429 with no `retry-after` that keeps failing. A spend limit the org sets itself returns a 400.
  - Errors can arrive mid-stream after an HTTP 200.
- **Structured outputs:** don't combine them with citations (a 400). Validate enum values anyway.
- **Claude Code**
  - Interactive sessions start in auto mode (v2.1.283+), while `claude -p` and the Agent SDK start in `default` (Manual).
  - Deny rules and hook `deny` apply even in `bypassPermissions`.
  - Custom commands have merged into skills.
  - Claude Code reads `AGENTS.md` when there's no `CLAUDE.md`.
- **Agent SDK**
  - The default system prompt is minimal; the `claude_code` preset is opt-in.
  - CLAUDE.md is loaded through `settingSources` and injected into the conversation, not the system prompt.
- **MCP:** the 2026-07-28 spec is stateless. There's no `initialize` handshake; a mandatory `server/discover` replaces it. Sampling and logging are deprecated. The exam guide may predate this, so avoid stems that depend on handshake details.
- **API keys:** they can have an expiration. Personal and service-account keys are preferred; workspace keys are legacy.

## 8. Exam Guide v1.1 migration (from 2026-12-25)

Exam Guide v1.1 took effect on 2026-12-07 ([PDF](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf); §15 says "Revised objectives, descriptions, and sample items"). §1–§2 above describe v1.0.

**What changed:**
- 70 items in 120 minutes: 60 scored plus 10 unscored items that are not identified. Pass mark, scale, fee, validity and retakes are unchanged.
- New domain weights: 17 / 20 / 8 / 10 / 12 / 15 / 8 / 10. The guide gives **no per-skill weights**, so each skill gets an even share of its domain.
- 24 skills instead of 25 (ids in `blueprint.ts`):
  - **Retired:** 2.1 Understanding Requirements, 2.2 Systems Life Cycle, 2.4 Software Engineering Foundations and 5.2 Technical Fundamentals.
  - **Merged:** 7.3 Claude Hooks into 7.2 Deterministic Guardrails and Least Privilege.
  - **New:** 2.7 Integration Resilience, 3.2 Claude Code Customization and Extension, 4.2 Evaluation Design and 6.4 Grounding and Source Citation.
  - **Kept:** the other 19 skills keep their ids but are renamed and refocused, mostly toward diagnosis (reading traces, error output and usage data).
- The guide no longer names third-party agent frameworks, fast mode, extended thinking (only adaptive thinking and effort), websockets, auto mode, or calling Claude through third-party vendors.
- All three official samples were replaced (now `official-4` to `official-6`).

**Rules:**
- **Ids are permanent.** Kept skills keep their v1.0 id, new skills take the next free number, and retired ids are never reused (`retiredSkills` in the archived blueprint). Questions keep their ids when they move to another skill, so saved progress survives.
- **Nothing is deleted.** Content that leaves the exam moves to `src/content/archive/v1.0/`: a frozen copy of the v1.0 blueprint, plus `questions/` and `lessons/` keyed by v1.0 skill ids. The Archive page (`/archive`) shows it. Nothing else reads it, so it stays out of practice, mock exams, readiness and the question bank.
- When a kept lesson is rewritten for v1.1 in a way that drops material, copy the v1.0 version to `archive/v1.0/lessons/` first. When a question no longer fits any v1.1 skill, move it to `archive/v1.0/questions/<its v1.0 skill>.json`, not to the bin.

**Phase 7a (done 2026-12-25):** blueprint v1.1, the 70-item mock, the archive (module, page, nav, tests), the retired skills' lessons and questions archived, 7.3's questions merged into 7.2, the new official samples, the exam-day guide, README and CLAUDE.md.

**Phase 7b: content for the four new skills.** Write a lesson each (remove the id from `NOT_YET_WRITTEN` in `lessons.test.ts`) and at least the target number of questions each (2.7: 15, 3.2: 12, 4.2: 15, 6.4: 11). Check API facts with the `claude-api` skill first. Before writing new items, look in the bank and the archive for items to move: retry and overload questions from 4.1, 2.3 and archived 5.2 go to 2.7; Skills, plugins and slash commands from 3.1 and 8.3 go to 3.2; citations from 2.3 and 6.3 go to 6.4.

- **2.7 done (2026-12-25):** lesson written, 19 questions (official-4; 3 moved from 2.3, 3 from 4.1, 9 re-homed from archived 2.4 and 5.2; 3 new on Files API ingestion). Fact-check found drift, now fixed in the bank, lessons and L3: the many-image limit is 3,000 px (was 2,000), Messages requests are capped at 128 MB on the first-party API (was 32 MB), and the Files API is out of beta (no beta header).
- **3.2 done (2026-12-25):** lesson written, 19 questions (9 moved from 2.5, whose v1.1 description no longer names plugins; 4 from 3.1; 2 from 8.3; 4 new on rules files, plugin layout, subagent definitions and hooks). The 2.5 lesson still has a plugin-management section: drop it when 7c rewrites that lesson. q-3.1-018's explanation now says subagents can nest when `Agent` is in their tools.
- **4.2 done (2026-12-25):** lesson written, 20 questions (1 moved from 4.1, 1 from 6.2, 5 re-homed from archived 2.1 and 2.2; 13 new on grader choice, judge rubrics and bias, calibration, class imbalance, both-directions coverage, outcome grading, incumbent-derived gold, noise, infra errors, atomic checks, leakage and volume). Facts checked against the develop-tests page and the claude-api eval guides. L9's grading half and its exam-angle bullets now point at 4.2 instead of 6.3; q-5.1-027 and q-6.2-021 stay put (non-determinism and regression-driven revision are named in 5.1 and 6.2).
- **6.4 done (2026-12-25):** lesson written, 18 questions (2 moved from 2.3, 2 from 5.1, 1 from 6.1, 2 from 6.3; 3 re-homed from archived 2.1 and 5.2; 8 new on not-found routing, search_result tool results, cited text in user turns on API version 2026-10-21, full set vs retrieval for small and fast-changing corpora, retrieval diagnosis, custom content granularity and citations with structured data). Facts checked against the citations, search-results, reduce-hallucinations and context-windows pages and Anthropic's Contextual Retrieval post. L3's citation lines now point at 6.4; L3 has no unanswerable question yet, so the lesson suggests adding one (a candidate for 7c's lab re-map). **Phase 7b is complete.**

**Phase 7c: review the kept skills against the v1.1 descriptions.**

- **Dropped topics done (2026-12-25):** archived the 4 items that test named third-party frameworks (q-1.3-007, -008, -009, -022 → `archive/v1.0/questions/1.3.json`) and the 3 that test fast mode (q-5.1-014, -015, -017 → `5.1.json`). Replaced out-of-scope distractors (fast mode, websockets, thinking budgets) in q-5.1-010, -012, -028, q-5.4-005 and q-5.2-011. Kept: items where `budget_tokens` is only a rejected distractor (adaptive thinking is in scope), the first-party vs. cloud-platform items (q-2.3-009, -015, q-2.6-007, re-homed q-2.2-013), and auto-mode items (3.1 names permission modes).
- **Re-homing done (2026-12-25):** 50 archived items moved into the v1.1 skills they fit (2.7: 14, 2.6: 9, 5.3: 7, 2.3: 5, 3.1: 4, 7.4: 3, 6.3, 8.1: 2 each, 1.1, 4.1, 5.4, 7.2: 1 each), with life-cycle and requirements wording removed. Facts rechecked: ramp limits (now named in q-2.1-019 and q-5.2-014, formerly "acceleration limits"), cache-aware ITPM, deprecation statuses and the usage export, and the Claude Code commands and flags. Left in the archive: requirements and life-cycle process, general software practice, websockets, third-party client setup, and near-duplicates of bank items (q-5.2-012, q-2.1-007). The pages test now picks an archived id instead of hard-coding one.
- **Found for the lesson rewrites:** a spend limit you set returns **400** `invalid_request_error`; only the tier's monthly cap returns a 429 with no `retry-after` and `error_code: enforced_spend_limit_reached`. Ramp limits can return 429 below the per-minute limits. Check the 4.1 and 2.7 lessons and q-4.1-002 / q-5.2-024 against this.

- **Lesson rewrites (in progress):** each v1.0 text is copied to `archive/v1.0/lessons/` first; the Archive page links an archived lesson of a kept skill to its current lesson.
  - 2.5 done (2026-12-25): plugin management dropped (now 3.2); new sections on outbound content, schema and session decisions checked against requirements, and advisory vs. enforced; the Agent SDK's recorded system prompt on resume. Facts checked against the Agent SDK system-prompt page and the structured-outputs limits.
  - 1.1 done (2026-12-25): new sections on error tolerance and audit constraints and on runtime choice (own loop, Agent SDK, Managed Agents, `self_hosted` environments); 3 new questions (q-1.1-023 to -025). Facts checked against the Managed Agents overview in the claude-api skill.
  - 1.2 done (2026-12-25): deployment moved to 1.1; rebuilt around building and correcting: loop defects, Agent SDK options that go wrong (`allowedTools`, `canUseTool`, subagent `tools`), and a table of why a hook doesn't fire or block (case-sensitive events, tool-name matchers, `onFailure: "block"`, `updatedInput` placement, `systemMessage` vs. `additionalContext`, async hooks). Facts checked against the Agent SDK hooks page.
  - 1.3 done (2026-12-25): the framework comparison dropped (no longer in the guide; the v1.0 lesson keeps it); rebuilt as diagnosis, with symptom-to-pattern tables for loop termination, subagent isolation, memory and context management. q-1.3-027 (Strands pattern names) archived to `archive/v1.0/questions/1.3.json`; the two items on frameworks in general (q-1.3-015, -017) stay.
  - 2.3 done (2026-12-26): rebuilt around reading requests and response-handling code (a field-by-field request checklist, code smells, loop-defect and cache-invalidator tables); a new structured-output section (`output_config.format`, `strict: true`, the guarantee only on a normal stop, no citations or prefill); cloud vendors and data-access patterns reduced to a platform-availability line; streaming terminal events, error classes and Files ingestion pointed to 2.7, validation to 6.3. Facts checked against the claude-api skill (structured outputs, stop reasons, thinking display, forced `tool_choice`).
  - 2.6 done (2026-12-26): rebuilt around working out the effective configuration per environment (which sources exist on a laptop, a teammate's machine, a CI runner, a managed fleet), with a symptom-to-cause table; new sections on Claude Code in CI (`-p` default mode, `--allowedTools`, `dontAsk`, `--max-turns`, what `--bare` skips and how it authenticates, the GitHub Action's `claude_args` and `settings` inputs, default model, OIDC) and on prompts and SDK versions as release units with a CI eval gate (lockfile, SDK majors changing the API version). Facts checked against the Claude Code headless, GitHub Actions, settings and CLI-reference pages. The docs don't say how folder trust applies to `-p`, so the lesson makes no claim about it.
  - 3.1 done (2026-12-26): component authoring left to 3.2 (the lesson keeps only what a session loads); new sections on the surfaces (CLI, Desktop, VS Code, JetBrains, web, mobile: where each runs, shared local setup, cloud sessions seeing only pushed commits) and on moving work between them (`--cloud`, `--teleport`, `/desktop`, Remote Control vs. a cloud session); `--bare` no longer claims to skip plugins. 3 new questions (q-3.1-024 to -026: Remote Control for a local-only database, unpushed commits in a cloud session, the JetBrains plugin needing the CLI). Facts checked against the Claude Code platforms, web, desktop, VS Code, JetBrains, Remote Control and mobile pages.
  - 4.1 done (2026-12-27): rebuilt around the six named failure modes (hallucination, refusal, under-acting, context loss, format drift, inconsistent output), each with integration-layer and model-output causes and the fix at the cause; HTTP error classes and retries left to 2.7. 5 new questions (q-4.1-024 to -028: literal severity filter, trimmed history, wrong-player retrieval, unstable inputs vs. temperature, "suggest" vs. act). Facts checked against the claude-api skill (literal instruction following, effort and tool calls, sampling parameters on `2026-10-21`). The error-class items (q-4.1-001, -002, -017) stay: they test choosing the recovery that fixes the cause.
  - 5.1 done (2026-12-27): fast mode and zero/few-shot prompting dropped (no longer in the skill; the v1.0 lesson keeps them); rebuilt around predicting, explaining and controlling observed behaviour, ending in an observation-mechanism-control table; per-model effort defaults and ways to turn thinking off added. Moved the example items to 6.2 (q-5.1-008, -009, -020) and the cached-examples cost item to 5.4 (q-5.1-023); `formerPrefixes` updated.
  - 5.3 done (2026-12-27): new sections on finding the binding constraint (ZDR, platform, latency target, cost at a quality bar, Priority Tier) and justifying the choice in the scenario's terms, and on planning a release with regression evaluations (old vs. new on the same suite, several runs per case, per-case comparison, one change at a time, gradual rollout); release-change list updated (Opus 5.5 thinking and `medium` default, Sonnet 5.5 `between_tools`, omitted thinking display, literal instruction following); approximate list prices as of 2026-12. 2 new questions (q-5.3-017 per-case regression, q-5.3-018 latency as the binding constraint). Facts checked against the claude-api skill (prices, ZDR eligibility, Priority Tier exclusions, effort defaults).
  - 5.4 done (2026-12-27): rebuilt around reading the token profile, mapping the dominant driver to its lever, and quantifying the impact (a worked example and break-even checks); caching now named as single, layered and rolling breakpoints (20-position lookback, fan-out timing, TTL by request gap); token budgets compared (`max_tokens`, effort, task budgets, Managed Agents session budgets); fast mode dropped. Drift fixed: the Usage and Cost API page is now legacy, so the lesson, q-5.4-001, q-5.4-008 and q-7.4-006 point at the Usage and Cost Analytics API (beta). 2 new questions (q-5.4-021 layered breakpoints, q-5.4-022 output as the dominant driver). Facts checked against the claude-api skill (prompt-caching and cost-optimization guides, admin API).
  - 6.1 done (2026-12-27): rebuilt around diagnosis (bloat vs. drift, a symptom-to-technique table) with a new section on when to start a fresh session (new task, two failed corrections, stale assumptions, a finished spec, history not needed) and persisting state first; compaction now named in both forms (on demand with the `compaction` parameter, at a threshold with default 150,000 and minimum 50,000), context-editing defaults (100,000-token trigger, keep 3), mid-conversation system messages lost to compaction, and subagent cost. 3 new questions (q-6.1-022 to -024: `/clear` after two failed corrections, fresh session vs. compaction, restating a summarized system message). Facts checked against the claude-api skill and the context-editing, compaction and Claude Code best-practices pages.
  - 6.2 done (2026-12-27): rebuilt around revising from failing eval cases (a failure-to-gap-to-revision table), zero- vs. single- vs. multi-shot as a choice driven by the failures (copying vs. uncovered cases), literal instruction following, and a keep-it-closed section (reproduce first, one change at a time, whole suite several times, per-case comparison, cases kept permanently, versioned prompts gated in CI). 3 new questions (q-6.2-025 to -027: keeping fixed cases in a CI suite, single runs on failing cases only, a single example copied). Facts checked against the prompting best-practices page (3–5 examples, long inputs first and up to 30%, prefill 400, softer wording).
  - 6.3 done (2026-12-27): rebuilt around what can reach the code (a stop-reason table including `schema_enforcement_failed` on models later than Claude 5.5), strict schema rules that keep values intact (every property required and nullable, read by key, maps as key/value arrays), a parsing order, a new free-text-fallback section (tags extracted wherever they appear, validated like structured output) and response validation beyond the schema. Drift fixed: `minLength`/`maxLength` are accepted but not enforced (only numeric constraints return a 400; also corrected in the 2.3 lesson); optional properties have no guaranteed position (q-6.3-008's explanations no longer say required properties come first); enum casing is only unguaranteed on Claude 5.5 and earlier (q-6.3-004 now names Sonnet 5.5, q-2.5-012's explanation qualified); with server tools the JSON is in the last text block. 4 new questions (q-6.3-018 to -021: required and nullable, unenforced `maxLength`, a tagged ruling alongside citations, the last text block after web search). Facts checked against the structured-outputs overview, schema-rules, troubleshooting and earlier-models pages. The docs now name Claude Opus 5.6 and Sonnet 5.6, which the rest of the app doesn't mention yet.
  - 7.1 done (2026-12-27): rebuilt around assessing exposure (untrusted input, private data and outbound channels meeting in one context, with an agent-by-agent exposure table) and layered mitigations that keep the agent working (a layer table with each control's cost, path-over-capability substitutions such as a reader agent or confirmation instead of removing tools); new sections on exfiltration channels and on untrusted repositories (under `claude -p` or the SDK, a never-trusted folder's hooks, `env`, `apiKeyHelper` and `.mcp.json` servers still apply; `--setting-sources user`, `--bare`, `disableAllHooks` via `--settings`, plus isolation). New facts: don't put your own instructions in tool results; Anthropic's extra classifiers on computer use and browser use output. 4 new questions (q-7.1-021 to -024: fork PRs in CI, own instruction in a tool result, an over-broad injection screen, ranking exposure). Cheat-sheet line updated. Facts checked against the mitigate-jailbreaks, reduce-prompt-leak, secure-deployment and permissions pages.
  - 7.2 done (2026-12-27): v1.0's Hooks lesson (archived 7.3) folded in. Rebuilt around advisory vs. enforced (a table of where a rule can live and whether it holds under adversarial instruction: prompt, deny rules, PreToolUse hooks, tool code, `canUseTool`, the Bash sandbox, containers), layering with fail-closed, least privilege (an allow list restricts nothing in `bypassPermissions`), hooks as enforcement (exit 2 vs. JSON deny, non-blocking failures and `"onFailure": "block"`, precedence, tool-name matchers and the `if` field, managed hooks, mods without managed settings) and the Agent SDK's evaluation order (hooks, deny, ask, mode, allow, `canUseTool`). New facts: Bash rules and the Bash sandbox aren't security boundaries. 4 new questions (q-7.2-015 to -018: a `canUseTool` check skipped for pre-approved calls, a read-only mount vs. Bash rule variants, a crashed hook failing closed, blocking tools in bypass mode). Cheat-sheet lines and the 7.3 pointers in L6, L7 and the 8.3 lesson updated. Facts checked against the hooks reference and guide, the permissions, permission-modes and sandboxing pages, and the Agent SDK permissions page.
  - 7.4 done (2026-12-27): rebuilt around choosing the credential by where the code runs (CLI sign-in, Workload Identity Federation, App Attest, back end, service account or personal key, Admin credentials kept apart) and the SDK credential order; server-side proxying (back ends for browsers, the `anthropic-dangerous-direct-browser-access` header, Legacy ZDR and HIPAA readiness blocking browser requests, relays keeping `Origin`, App Attest limits, agent credential proxies); key types and scope; workspaces and roles; rotation; access monitoring (Usage and Cost Analytics API per key, key listing with `expires_at`, the Compliance API Activity Feed). Terminology updated to the docs: **Developer API key** vs. **Admin API key** (which can't call Claude), keys scoped to one workspace or to the organization (`anthropic-workspace-id` required, 400 without), expiration presets fixed at creation, IP allowlisting (beta), and Limited Developer limits being Console-only. Fixed q-7.4-011 (an Admin API key can't call Claude) and q-7.4-006 (usage per key); shortened three keys that were the longest option (the file was at 47%). 3 new questions (q-7.4-015 to -017: an organization-scoped key returning 400, Limited Developer as a false barrier, detecting and limiting misuse). Cheat-sheet lines updated. Facts checked against the authentication, Developer API keys, Admin API keys, workspaces, WIF, App Attest, Usage and Cost Analytics, IP allowlist, Compliance Activity Feed and secure-deployment pages. L10 still cites retired skills 2.1 and 2.2 (lab re-map).
  - 8.1 done (2026-12-27): rebuilt around the v1.1 description: tools designed around the task rather than the endpoint (`search_contacts`, `get_customer_context`), description and schema with a symptom-to-fix table, a new response-shaping section (high-signal fields, readable IDs, a `response_format` enum, pagination and truncation notes, Claude Code's 25,000-token cap, `image`/`document`/`search_result` blocks), errors, the execution side (dispatch, one results message, `stop_reason` before running, async tools with `status: "running"`), approval and tool-set assembly. New facts: a parameter asking for step-by-step reasoning can trigger a `reasoning_extraction` refusal; changing `tool_choice` invalidates only the cached messages; the docs recommend the manual loop for approval (gating in the run function works in every SDK). Fixed explanations in q-8.1-006 (take-over isn't available in every SDK) and q-8.1-017 (cache effect of `tool_choice`). 4 new questions (q-8.1-022 to -025: pagination with a truncation note, `response_format` for IDs, a task-shaped tool, a reasoning parameter causing refusals). Cheat-sheet lines updated. Facts checked against the define-tools, handle-tool-calls, parallel-tool-use, tool-runner, async-tools pages, the claude-api skill and Anthropic's "Writing effective tools for agents" post.
  - 8.2 done (2026-12-28): rebuilt around the v1.1 description (build, deploy, integrate): primitives by who controls them, a transport table with what each must do, HTTP authorization (Protected Resource Metadata, `resource` parameter and audience check, no passthrough, 403 step-up, Client ID Metadata Documents over the now-deprecated Dynamic Client Registration), a per-host integration table (Claude Code scopes and precedence, project-server approval skipped under `-p` and the SDK; Agent SDK `mcpServers`, `allowedTools`, no interactive OAuth, init-message status; Managed Agents vaults; the Messages API connector) and a symptom-to-fix table. Drift found and fixed: **MCP spec 2026-07-28** is stateless (no `initialize` handshake or `Mcp-Session-Id`, `server/discover`, `subscriptions/listen` instead of the GET stream, elicitation returned as an `InputRequiredResult`, Roots/Sampling/Logging deprecated); the MCP connector needs `mcp_toolset` beside `mcp_servers` and its current beta header is `mcp-client-2026-11-21`; Claude Code output limits (10,000-token warning, 25,000 tokens or 50,000 characters saved to a file, 16 MiB HTTP cap). q-8.2-015's options now *request* elicitations. 4 new questions (q-8.2-016 to -019: `allowedTools` for SDK MCP tools, the missing `mcp_toolset`, token audience, a server-minted handle instead of sessions). Cheat-sheet lines updated. Facts checked against the MCP 2026-07-28 changelog, transports, stdio, Streamable HTTP and authorization pages, the Claude Code MCP and Agent SDK MCP pages, and the MCP connector page.
  - 8.3 done (2026-12-28): rebuilt around the guide's three axes (where the capability lives, who maintains it, how Claude discovers and invokes it), six deciding questions, a discovery-failure table, where each mechanism works (Skills on the API without network and workspace-wide, Managed Agents `skills`, Skills served by MCP servers through the Skills extension, SDK custom tools as in-process MCP servers) and a section on justifying the selection. Dropped the v1.0 "sample item 3" reference and pointed plugin packaging at 3.2. 3 new questions (q-8.3-021 to -023: an account-specific skill served from the MCP server, a constraint-based justification, an in-process SDK tool instead of a remote server). Cheat-sheet table and lines updated. Facts checked against the Agent Skills overview, the Claude Code features-overview and MCP pages, and the Agent SDK MCP page. **All kept lessons are rewritten.**

- **Cheat sheet done (2026-12-28):** the v1.0 copy is archived as a guide snapshot (`archive/v1.0/guides/cheat-sheet.mdx`, shown at `/archive/v1.0/guides/cheat-sheet` with a link to the current one; `loadGuides()` in `guides/index.ts` serves both). The current sheet follows the rewritten lessons: fast mode dropped; the tier's monthly cap (429) vs. a spend limit you set (400) and ramp limits; the Agent SDK's default system prompt; surfaces; failure modes; binding constraint, release migration and cost diagnosis; fresh sessions, revising from failing evals and strict schemas; golden sets; MCP transports, auth, the 2026-07-28 revision and per-host integration; how to decide and justify between built-in tools, custom tools, Skills and MCP. Also fixed in passing: 2.7's lesson and q-5.2-024 now say ramp limits (not "acceleration limits") and separate the 400 from the 429.
- **Labs re-mapped (2026-12-28):** every lab cites only skills that `blueprint.ts` maps to it, and every mapped skill is cited (2.4, 5.2 and 7.3 citations replaced; 2.3 gains L4, 4.2 and 5.3 gain L10). L5 now names the integration per host (8.2) and the connector's `mcp_toolset`; L7 cites 3.2 for skills, subagents, hooks and plugins.
- **L9 golden set (2026-12-28):** `golden.json` holds eight hand-written cases built from the incident (Out player cited as playing), with variants in both directions (a cleared player, Questionable and Doubtful players, empty injury reports), a reason for each, and a random two-case test split. `l9_golden.py` applies report edits (`Case.injuries` now carries each case's report, so the code grader follows it), grades against the gold, runs each case three times and reports errors apart. New lab step `golden` (step 6) with TODO 5, a `golden` command in both scripts, offline tests in `test_l9_golden.py`.
- **Links (2026-12-28):** `content:links` now also checks the guides and skips the reserved example domains used in illustrative requests; all 177 links OK.

**Phase 7c is complete, and with it the v1.1 migration.**
