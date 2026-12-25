import { describe, expect, it } from 'vitest'
import { z } from 'zod'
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

  it('numbered ids match their skill', () => {
    for (const q of QUESTIONS.filter((q) => !q.official)) {
      expect(q.id.startsWith(`q-${q.skillId}-`), q.id).toBe(true)
    }
  })

  it('has no answer-key giveaways or duplicate items (npm run content:quality)', () => {
    expect(analyzeQuestions(QUESTIONS).problems).toEqual([])
  })

  it('includes the three official Exam Guide samples', () => {
    expect(QUESTIONS.filter((q) => q.official).map((q) => q.id).sort()).toEqual([
      'official-1',
      'official-2',
      'official-3',
    ])
  })
})
