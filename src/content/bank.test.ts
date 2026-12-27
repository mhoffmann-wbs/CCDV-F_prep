import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { ARCHIVES } from './archive'
import { QUESTIONS, questionFiles } from './bank'
import { analyzeQuestions } from './quality'
import { QuestionSchema } from './schema'

describe('question bank', () => {
  it('every file parses against the schema', () => {
    for (const [path, raw] of Object.entries(questionFiles)) {
      const result = z.array(QuestionSchema).safeParse(raw)
      expect(result.success, `${path}: ${result.error?.message}`).toBe(true)
    }
  })

  it('questions live in the file of their skill', () => {
    for (const [path, raw] of Object.entries(questionFiles)) {
      const skillId = path.match(/\/(\d\.\d)\.json$/)?.[1]
      expect(skillId, `${path} must be named <skillId>.json`).toBeDefined()
      for (const q of raw as { id: string; skillId: string }[]) {
        expect(q.skillId, `${q.id} in ${path}`).toBe(skillId)
      }
    }
  })

  it('question ids are unique', () => {
    const ids = QUESTIONS.map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('numbered ids name their skill, or the v1.0 skill they were first written for', () => {
    // Ids are permanent (progress is keyed by them), so a question that moves keeps its id. Each skill
    // lists the id prefixes it may take in besides its own:
    // - 7.2: v1.0 skill 7.3 Claude Hooks, merged into 7.2 by v1.1.
    // - 2.7, 3.2, 4.2, 6.4: the four new v1.1 skills, built partly from items of kept skills.
    // - The 2.1, 2.2, 2.4 and 5.2 prefixes: items of those retired v1.0 skills that were re-homed from
    //   the archive into a v1.1 skill they still fit (Phase 7c).
    const formerPrefixes: Record<string, string[]> = {
      '1.1': ['2.1'],
      '2.3': ['2.1', '2.4', '5.2'],
      '2.6': ['2.1', '2.2', '2.4', '5.2'],
      '2.7': ['2.1', '2.2', '2.3', '2.4', '4.1', '5.2'],
      '3.1': ['2.4'],
      '3.2': ['2.5', '3.1', '8.3'],
      '4.1': ['5.2'],
      '4.2': ['2.1', '2.2', '4.1', '6.2'],
      '5.3': ['2.1', '2.2'],
      '5.4': ['2.1', '5.1'],
      '6.2': ['5.1'],
      '6.3': ['2.4'],
      '6.4': ['2.1', '2.3', '5.1', '5.2', '6.1', '6.3'],
      '7.2': ['2.1', '7.3'],
      '7.4': ['2.4', '5.2'],
      '8.1': ['2.4'],
    }
    for (const q of QUESTIONS.filter((q) => !q.official)) {
      const prefix = q.id.match(/^q-(\d\.\d)-/)![1]
      const allowed = [q.skillId, ...(formerPrefixes[q.skillId] ?? [])]
      expect(allowed, q.id).toContain(prefix)
    }
  })

  it('archived questions never appear in the current bank, and ids stay unique across both', () => {
    const ids = [...QUESTIONS, ...ARCHIVES.flatMap((a) => a.questions)].map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has no answer-key giveaways or duplicate items (npm run content:quality)', () => {
    expect(analyzeQuestions(QUESTIONS).problems).toEqual([])
  })

  it('includes the three official samples of the current Exam Guide (v1.0 samples are archived)', () => {
    expect(QUESTIONS.filter((q) => q.official).map((q) => q.id).sort()).toEqual([
      'official-4',
      'official-5',
      'official-6',
    ])
    expect(ARCHIVES.flatMap((a) => a.questions.filter((q) => q.official).map((q) => q.id)).sort()).toEqual([
      'official-1',
      'official-2',
      'official-3',
    ])
  })
})
