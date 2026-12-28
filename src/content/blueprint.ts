// Single source of truth for the CCDV-F exam blueprint.
// Source: Claude Certified Developer – Foundations Exam Guide v1.1 (effective 7 December 2026), §4 and §5.
// If the guide is revised, freeze the old blueprint under archive/<version>/ (as archive/v1.0/ does),
// then update this file; content tests will flag what else must change.

export const EXAM_GUIDE = {
  version: '1.1',
  effective: '2026-12-07',
  code: 'CCDV-F',
  url: 'https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf',
} as const

export const EXAM_FORMAT = {
  /** Items on the real exam, of which `scoredItems` count and the rest are unidentified pilot items. */
  items: 70,
  scoredItems: 60,
  minutes: 120,
  scaledMin: 100,
  scaledMax: 1000,
  passingScaled: 720,
  feeUsd: 125,
  validityMonths: 12,
  retakeWaitDays: [14, 30, 90],
  maxAttemptsPer12Months: 4,
} as const

export type CourseId = 'C1' | 'C2' | 'C3' | 'C4' | 'C5'
export type LabId = 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6' | 'L7' | 'L8' | 'L9' | 'L10'

/** Official prep path on the Anthropic Partner Academy (Skilljar). Login required. */
export const SKILLJAR_PATH_URL =
  'https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations'

export const COURSES: Record<CourseId, { title: string; minutes: number; url: string }> = {
  C1: { title: 'MSO Foundations', minutes: 57, url: `${SKILLJAR_PATH_URL}/mso-foundations` },
  C2: {
    title: 'Production-Grade Prompting, Agents & Tool Use',
    minutes: 209,
    url: `${SKILLJAR_PATH_URL}/production-grade-prompting-agents-tool-use`,
  },
  C3: {
    title: 'Claude Code, MCP & Integration',
    minutes: 142,
    url: `${SKILLJAR_PATH_URL}/claude-code-mcp-integration`,
  },
  C4: {
    title: 'Production Engineering, Evals & Security',
    minutes: 211,
    url: `${SKILLJAR_PATH_URL}/production-engineering-evals-security`,
  },
  C5: {
    title: 'Accelerators & IP Contribution',
    minutes: 155,
    url: `${SKILLJAR_PATH_URL}/accelerators-ip-contribution`,
  },
}

export const LABS: Record<LabId, string> = {
  L1: 'Play-by-play summarizer',
  L2: 'Weekly recap batch job',
  L3: 'Injury report reader',
  L4: 'Fantasy lineup assistant',
  L5: 'League Stats MCP server',
  L6: 'Scouting report agent',
  L7: 'Claude Code on the repo',
  L8: 'Fan chat guardrails',
  L9: "Pick'em evals & debugging",
  L10: 'Ship it',
}

export interface Skill {
  /**
   * e.g. "2.3": domain number, then skill number. Ids are permanent: skills kept from v1.0 keep their
   * v1.0 id and new skills get the next free number, so ids can have gaps (v1.0's retired skills
   * keep theirs in archive/v1.0/). Question ids and saved progress depend on this.
   */
  id: string
  title: string
  /**
   * Share of the whole exam, in percent. The v1.1 guide publishes domain weights only, so each skill
   * gets an even share of its domain's weight. Show it with `formatWeight`.
   */
  weight: number
  /** Skill description, summarized from the Exam Guide. */
  summary: string
  courses: CourseId[]
  labs: LabId[]
}

export interface Domain {
  id: number
  title: string
  /** Official domain weight in percent (Exam Guide §5). */
  weight: number
  skills: Skill[]
}

type SkillSpec = Omit<Skill, 'weight'>

const DOMAIN_SPECS: (Omit<Domain, 'skills'> & { skills: SkillSpec[] })[] = [
  {
    id: 1,
    title: 'Agents and Workflows',
    weight: 17,
    skills: [
      {
        id: '1.1',
        title: 'Architecture and Runtime Selection',
        summary:
          'Choosing a workflow or an agentic architecture from business requirements, error tolerance and audit constraints; orchestrator and subagent decomposition; and a self-hosted harness vs. a managed, sandboxed agent runtime.',
        courses: ['C2'],
        labs: ['L6'],
      },
      {
        id: '1.2',
        title: 'Agent SDK Construction and Hooks',
        summary:
          "Building and correcting Claude Agent SDK agent definitions, custom agent loops and harnesses, and hook configurations, so required actions run deterministically rather than at the model's discretion.",
        courses: ['C2'],
        labs: ['L6'],
      },
      {
        id: '1.3',
        title: 'Agent Pattern Diagnosis',
        summary:
          'Reading a trace or description of a misbehaving agent to find the missing or misapplied pattern (tool-use loop termination, subagent isolation, memory, context-window management) and choosing the pattern that corrects it.',
        courses: ['C2'],
        labs: ['L4', 'L6'],
      },
    ],
  },
  {
    id: 2,
    title: 'Applications and Integration',
    weight: 20,
    skills: [
      {
        id: '2.3',
        title: 'Messages API Mechanics',
        summary:
          'Message structure, tool use, streaming, vision, thinking, prompt caching, structured output and stop reasons in application code and API requests, and choosing between realtime and batch processing.',
        courses: ['C1', 'C2'],
        labs: ['L1', 'L2', 'L3', 'L4'],
      },
      {
        id: '2.5',
        title: 'Application Boundary and Surface Behavior',
        summary:
          'How Claude interprets instructions on different surfaces, what content crosses the application boundary, and whether its schema and session decisions meet the stated requirements.',
        courses: ['C2', 'C3'],
        labs: ['L1', 'L7'],
      },
      {
        id: '2.6',
        title: 'Configuration and SDLC Integration',
        summary:
          'Working out the correct configuration from CLAUDE.md files, settings.json, model version pinning, prompt versioning, plugin dependencies and CI integration, and how a configuration change affects each environment.',
        courses: ['C3', 'C5'],
        labs: ['L7', 'L10'],
      },
      {
        id: '2.7',
        title: 'Integration Resilience',
        summary:
          "Finding the defect in failing or degraded integration code from its error output: mishandled streaming and terminal events, retry and fallback logic that ignores Anthropic's error classes (rate limit, overloaded, invalid request, timeout), and faulty multi-format ingestion through the Files API.",
        courses: ['C2', 'C4'],
        labs: ['L1', 'L3', 'L9'],
      },
    ],
  },
  {
    id: 3,
    title: 'Claude Code',
    weight: 8,
    skills: [
      {
        id: '3.1',
        title: 'Claude Code Operation',
        summary:
          'Operating Claude Code across the CLI, desktop, IDE, web and mobile surfaces: session management, the CLAUDE.md hierarchy and precedence, settings.json, permission modes, headless and streaming modes, and built-in commands.',
        courses: ['C3'],
        labs: ['L7'],
      },
      {
        id: '3.2',
        title: 'Claude Code Customization and Extension',
        summary:
          'Choosing the extension that fits a repeatable team workflow (a Skill, plugin, Rules file, hook, subagent or slash command), then authoring and packaging it for distribution.',
        courses: ['C3'],
        labs: ['L7'],
      },
    ],
  },
  {
    id: 4,
    title: 'Eval, Testing, and Debugging',
    weight: 10,
    skills: [
      {
        id: '4.1',
        title: 'Failure-Mode Diagnosis',
        summary:
          'Naming the failure mode in a trace excerpt or reproduction (hallucination, refusal, under-acting, context loss, format drift, inconsistent output), placing it in the integration layer or the model output, and choosing a recovery that fixes the cause rather than the symptom.',
        courses: ['C4'],
        labs: ['L9'],
      },
      {
        id: '4.2',
        title: 'Evaluation Design',
        summary:
          'Building an evaluation that measures a stated quality goal: LLM-as-judge harnesses calibrated against human-labeled data, golden sets, regression tests and behavioral checks, with defensible metrics.',
        courses: ['C4'],
        labs: ['L9', 'L10'],
      },
    ],
  },
  {
    id: 5,
    title: 'Model Selection and Optimization',
    weight: 12,
    skills: [
      {
        id: '5.1',
        title: 'Generation Mechanics and Model Options',
        summary:
          'Tokens, context windows, sampling and non-determinism, and model options such as adaptive thinking and effort levels, used to predict, explain and control an observed behavior.',
        courses: ['C1'],
        labs: ['L1'],
      },
      {
        id: '5.3',
        title: 'Model Tier Selection and Release Planning',
        summary:
          'Weighing model tiers on quality, latency and cost against the task and its binding constraints, justifying the choice, and planning for behavior changes across model releases with regression evaluations.',
        courses: ['C1', 'C5'],
        labs: ['L2', 'L10'],
      },
      {
        id: '5.4',
        title: 'Cost Diagnosis and Optimization',
        summary:
          'Finding the dominant cost driver in usage or cost data, choosing the optimization that addresses it (prompt caching with single, layered or rolling breakpoints, batch processing, token budgets), and quantifying its impact.',
        courses: ['C4'],
        labs: ['L2'],
      },
    ],
  },
  {
    id: 6,
    title: 'Prompt and Context Engineering',
    weight: 15,
    skills: [
      {
        id: '6.1',
        title: 'Context Management for Long-Running Sessions',
        summary:
          'Diagnosing context bloat or drift in a long-running session or agent and choosing the technique that restores intended behavior: compaction, tool-output pruning, subagent isolation, or criteria for starting a fresh session.',
        courses: ['C2'],
        labs: ['L4', 'L6'],
      },
      {
        id: '6.2',
        title: 'Prompt Revision',
        summary:
          'Revising a prompt to close a gap that regression evaluations exposed, and keep it closed: instruction clarity, system vs. user placement, zero-, single- or multi-shot examples, output constraints and input sanitization.',
        courses: ['C2'],
        labs: ['L1'],
      },
      {
        id: '6.3',
        title: 'Structured Output and Defensive Parsing',
        summary:
          'Structured outputs with strict schema validation, response validation, and defensive parsing of free-text fallbacks, so downstream code is protected from malformed or unexpected model output.',
        courses: ['C2'],
        labs: ['L1', 'L9'],
      },
      {
        id: '6.4',
        title: 'Grounding and Source Citation',
        summary:
          "Requests that ground answers in the supplied documents, cite their source and return 'not found' when the documents lack the answer, and deciding from corpus size, cost and freshness whether to send the full document set or retrieve only the relevant passages.",
        courses: ['C2'],
        labs: ['L3'],
      },
    ],
  },
  {
    id: 7,
    title: 'Security and Safety',
    weight: 8,
    skills: [
      {
        id: '7.1',
        title: 'Prompt Injection and Jailbreak Defense',
        summary:
          "Assessing the prompt-injection and jailbreak exposure of an agent that processes untrusted content, and choosing layered mitigations that prevent data leakage and unintended actions without breaking the agent's function.",
        courses: ['C4'],
        labs: ['L8'],
      },
      {
        id: '7.2',
        title: 'Deterministic Guardrails and Least Privilege',
        summary:
          'Guardrail layering, least privilege, and hooks as deterministic enforcement, so destructive actions cannot run even under adversarial instruction. (Absorbs v1.0 skill 7.3 Claude Hooks.)',
        courses: ['C3', 'C4'],
        labs: ['L6', 'L7', 'L8'],
      },
      {
        id: '7.4',
        title: 'API Key and Credential Handling',
        summary:
          'Handling Anthropic API keys and credentials in development and production: server-side proxying rather than client embedding, workspace-scoped vs. admin keys, environment separation, rotation and access monitoring.',
        courses: ['C3', 'C4'],
        labs: ['L8', 'L10'],
      },
    ],
  },
  {
    id: 8,
    title: 'Tools and MCP',
    weight: 10,
    skills: [
      {
        id: '8.1',
        title: 'Tool Design and Response Shaping',
        summary:
          'Implementing a tool for an integration need: function schema, a description that drives correct calls, response shaping so the model gets a minimal, actionable result, error handling, the execution side, an approval pattern, and a tool set assembled for performance.',
        courses: ['C2'],
        labs: ['L4'],
      },
      {
        id: '8.2',
        title: 'MCP Server Development and Integration',
        summary:
          'Building, deploying and integrating an MCP server into Claude applications and workflows: its resources, tools and prompts, the transport (stdio or HTTP), and authentication.',
        courses: ['C3'],
        labs: ['L5'],
      },
      {
        id: '8.3',
        title: 'Capability Mechanism Selection',
        summary:
          'Choosing among built-in tools, custom tools, Skills and MCP servers for a use case, based on where the capability must live, who maintains it, and how Claude discovers and invokes it.',
        courses: ['C3'],
        labs: ['L5', 'L7'],
      },
    ],
  },
]

export const DOMAINS: Domain[] = DOMAIN_SPECS.map((d) => ({
  ...d,
  skills: d.skills.map((s) => ({ ...s, weight: d.weight / d.skills.length })),
}))

export const SKILLS: Skill[] = DOMAINS.flatMap((d) => d.skills)

const skillIndex = new Map(SKILLS.map((s) => [s.id, s]))

export function getSkill(id: string): Skill | undefined {
  return skillIndex.get(id)
}

export function domainOf(skillId: string): Domain | undefined {
  return DOMAINS.find((d) => d.id === Number(skillId.split('.')[0]))
}

export function domainWeight(domain: Domain): number {
  return domain.weight
}

/** A weight for display: one decimal, trailing ".0" dropped (17%, 5.7%). */
export function formatWeight(weight: number): string {
  return `${round1(weight)}%`
}

/** Target size of each skill's question pool: ~3× weight, minimum 6 (see PLAN.md §2 and §8). */
export function questionTarget(skill: Skill): number {
  return Math.max(6, Math.round(skill.weight * 3))
}

/**
 * Split `total` mock-exam items across skills proportionally to weight
 * (largest-remainder method), so the result always sums to exactly `total`.
 */
export function allocateItems(total: number = EXAM_FORMAT.items): Map<string, number> {
  const totalWeight = SKILLS.reduce((sum, s) => sum + s.weight, 0)
  const shares = SKILLS.map((s) => {
    const exact = (s.weight / totalWeight) * total
    return { id: s.id, base: Math.floor(exact), remainder: exact - Math.floor(exact) }
  })
  let leftover = total - shares.reduce((sum, s) => sum + s.base, 0)
  const byRemainder = [...shares].sort((a, b) => b.remainder - a.remainder)
  for (const share of byRemainder) {
    if (leftover === 0) break
    share.base += 1
    leftover -= 1
  }
  return new Map(shares.map((s) => [s.id, s.base]))
}

function round1(n: number): number {
  return Math.round(n * 10) / 10
}

/** Skills a lab exercises, derived from each skill's `labs` list (single source of truth). */
export function skillsForLab(labId: LabId): Skill[] {
  return SKILLS.filter((s) => s.labs.includes(labId))
}
