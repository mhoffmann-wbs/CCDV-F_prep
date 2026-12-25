import type { ArchivedBlueprint } from '../types'

// Frozen copy of the blueprint from Claude Certified Developer – Foundations Exam Guide v1.0
// (effective July 2026, replaced by v1.1 on 2026-12-07). Archived lessons and questions in this
// folder refer to these skill ids. Don't edit: it records what v1.0 covered.
export const BLUEPRINT: ArchivedBlueprint = {
  "version": "1.0",
  "effective": "2026-07",
  "retired": "2026-12-07",
  "url": "https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6nizmqk8tpzpfjvt6qmmav7rh%2Fpublic%2F1783542875%2FClaude+Certified+Developer+%E2%80%93+Foundations+Exam+Guide.pdf",
  "items": 53,
  "minutes": 120,
  "retiredSkills": ["2.1", "2.2", "2.4", "5.2", "7.3"],
  "domains": [
    {
      "id": 1,
      "title": "Agents and Workflows",
      "skills": [
        {
          "id": "1.1",
          "title": "Agent Architecture",
          "weight": 4.5,
          "summary": "Principles, patterns and tradeoffs of agent vs. workflow architecture: decision criteria for workflow vs. agent, manager/supervisor hierarchies, and the role of subagents."
        },
        {
          "id": "1.2",
          "title": "Agent Construction with Claude",
          "weight": 5.3,
          "summary": "Claude Agent SDK, custom agent loops and harnesses, managed deployment models (self-hosted vs. Anthropic-hosted), and hooks for deterministic actions."
        },
        {
          "id": "1.3",
          "title": "Agent Patterns and Frameworks",
          "weight": 4.9,
          "summary": "Tool-use loops, sub-agents, memory, context-window management, and agentic frameworks (e.g. Strands, LangGraph, PydanticAI) for multi-step tasks."
        }
      ]
    },
    {
      "id": 2,
      "title": "Applications and Integration",
      "skills": [
        {
          "id": "2.1",
          "title": "Understanding Requirements",
          "weight": 3.4,
          "summary": "Functional and infrastructure requirements derived from business requirements and solution architecture."
        },
        {
          "id": "2.2",
          "title": "Systems Life Cycle",
          "weight": 2.8,
          "summary": "Life cycle concepts and frameworks to develop, implement, operate and maintain IT systems."
        },
        {
          "id": "2.3",
          "title": "Claude API Mechanics",
          "weight": 6.8,
          "summary": "Messages, tools, streaming, vision, thinking, caching, invoking Claude via third-party vendors, Messages API data access patterns, Batch API, and realtime vs. batch tradeoffs."
        },
        {
          "id": "2.4",
          "title": "Software Engineering Foundations",
          "weight": 7.4,
          "summary": "REST APIs, JSON, asynchronous programming, version control, SDLC integration, code review, and small- and large-scale refactoring."
        },
        {
          "id": "2.5",
          "title": "Claude Application Design",
          "weight": 8.6,
          "summary": "How Claude interprets instructions across interfaces (Claude Code, Desktop, claude.ai, API, SDKs), content boundaries, schema design, session hygiene, and plugin management."
        },
        {
          "id": "2.6",
          "title": "Configuration Management",
          "weight": 4.1,
          "summary": "CLAUDE.md files, settings.json, model version pinning, prompt versioning, and plugin dependencies."
        }
      ]
    },
    {
      "id": 3,
      "title": "Claude Code",
      "skills": [
        {
          "id": "3.1",
          "title": "Claude Code Operation",
          "weight": 3.1,
          "summary": "Core components (Rules, Skills, Commands, Agents, Agent Memory), session management, built-in and custom slash commands, headless/streaming/auto mode, the CLAUDE.md hierarchy, repo initialization, and settings.json."
        }
      ]
    },
    {
      "id": 4,
      "title": "Eval, Testing, and Debugging",
      "skills": [
        {
          "id": "4.1",
          "title": "Debugging and Error Handling",
          "weight": 2.6,
          "summary": "Error type identification, recovery strategy selection, trace analysis to find failure modes, and isolating problems between the integration layer and model output."
        }
      ]
    },
    {
      "id": 5,
      "title": "Model Selection and Optimization",
      "skills": [
        {
          "id": "5.1",
          "title": "LLM Fundamentals",
          "weight": 5.2,
          "summary": "Tokens, context windows, sampling, non-determinism, next-token generation; fast mode, extended and adaptive thinking, effort levels; zero-, single- and multi-shot prompting."
        },
        {
          "id": "5.2",
          "title": "Technical Fundamentals",
          "weight": 6.1,
          "summary": "Foundational engineering for AI apps, such as integrating with SDKs that wrap REST APIs, and websockets."
        },
        {
          "id": "5.3",
          "title": "Model Selection and Tradeoffs",
          "weight": 2.7,
          "summary": "Opus vs. Sonnet vs. Haiku use cases, adaptive thinking support, quality/latency/cost tradeoffs, and breaking behavior changes across model releases."
        },
        {
          "id": "5.4",
          "title": "Cost and Token Management",
          "weight": 2.8,
          "summary": "Token budgeting, usage tracking, cost modeling, and caching techniques (prompt caching, cache check-pointing)."
        }
      ]
    },
    {
      "id": 6,
      "title": "Prompt and Context Engineering",
      "skills": [
        {
          "id": "6.1",
          "title": "Context Engineering",
          "weight": 3.8,
          "summary": "Context window management, preventing context drift and bloat (tool output pruning, compaction), and context isolation via subagents or multi-step workflows."
        },
        {
          "id": "6.2",
          "title": "Prompt Engineering",
          "weight": 4.6,
          "summary": "Instruction clarity, few-shot examples, system vs. user placement, output constraints, instruction placement across components, iterative refinement, and input sanitization."
        },
        {
          "id": "6.3",
          "title": "Output Handling",
          "weight": 2.6,
          "summary": "Structured output patterns, response validation, defensive parsing, and skepticism toward confident output."
        }
      ]
    },
    {
      "id": 7,
      "title": "Security and Safety",
      "skills": [
        {
          "id": "7.1",
          "title": "AI Application Security",
          "weight": 3.2,
          "summary": "Prompt injection and jailbreak defense, untrusted input handling, data leakage prevention, PII handling, and authN/authZ, confidentiality and integrity."
        },
        {
          "id": "7.2",
          "title": "Guardrails and Safe Deployment",
          "weight": 2.3,
          "summary": "Content policy, guardrail layering, and secure-by-design principles (privacy, IAM, least privilege)."
        },
        {
          "id": "7.3",
          "title": "Claude Hooks",
          "weight": 1,
          "summary": "Using hooks as guardrails and safety controls to prevent destructive actions."
        },
        {
          "id": "7.4",
          "title": "Identity, Secrets, and Key Management",
          "weight": 1.6,
          "summary": "Managing secrets, credentials and API keys across dev and prod; identity validation, access approval and level verification, and authorized access monitoring."
        }
      ]
    },
    {
      "id": 8,
      "title": "Tools and MCPs",
      "skills": [
        {
          "id": "8.1",
          "title": "Tool Implementation",
          "weight": 4.4,
          "summary": "Tool use and function calling, tool descriptions, error handling, agentic harness dispatch, client- vs. server-side tools, approval patterns, and tool set construction."
        },
        {
          "id": "8.2",
          "title": "MCP Server Development",
          "weight": 2.1,
          "summary": "Authoring and deploying MCP servers, integrating them with Claude apps, MCP resources/tools/prompts, and communication patterns (stdio, sockets, client vs. server)."
        },
        {
          "id": "8.3",
          "title": "Agentic Customization",
          "weight": 4.1,
          "summary": "Tradeoffs among built-in tools, custom tools, Skills and MCPs, and choosing the right approach for a use case."
        }
      ]
    }
  ]
}
