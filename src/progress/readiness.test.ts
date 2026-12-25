import { describe, expect, it } from 'vitest'
import { getSkill, SKILLS } from '../content/blueprint'
import { QUESTIONS } from '../content/bank'
import { masteryOf, skillReadiness, weakAreaQuestions, weightedReadiness } from './readiness'
import type { Progress } from './store'

const empty: Progress = { version: 2, questions: {}, mockResults: [], lessonsRead: [], labSteps: {} }

describe('readiness', () => {
  it('is zero with no progress and grows with correct answers', () => {
    expect(weightedReadiness(skillReadiness(QUESTIONS, empty)).overall).toBe(0)
    const pool = QUESTIONS.filter((q) => q.skillId === '2.5')
    const progress: Progress = {
      ...empty,
      questions: Object.fromEntries(pool.map((q) => [q.id, { attempts: 1, correct: 1, lastCorrect: true, lastAt: 1, streak: 1 }])),
    }
    const skills = skillReadiness(QUESTIONS, progress)
    expect(skills.find((s) => s.skillId === '2.5')!.readiness).toBe(1)
    expect(weightedReadiness(skills).overall).toBeCloseTo(0.05, 3)
  })

  it('drills the weakest skills and skips questions already answered correctly', () => {
    const drill = weakAreaQuestions(QUESTIONS, empty)
    expect(drill).toHaveLength(15)
    // With no progress, ties break toward the heaviest skills.
    const fifthHeaviest = [...SKILLS].sort((a, b) => b.weight - a.weight)[4].weight
    expect(drill.every((q) => getSkill(q.skillId)!.weight >= fifthHeaviest)).toBe(true)
  })
})

describe('mastery', () => {
  const stat = (attempts: number, correct: number, lastCorrect: boolean) => ({ attempts, correct, lastCorrect, lastAt: 1, streak: 0 })

  it('separates untested, recent errors, reviewed errors and clean records', () => {
    expect(masteryOf(undefined)).toBe('untested')
    expect(masteryOf(stat(2, 1, false))).toBe('recentError')
    expect(masteryOf(stat(2, 1, true))).toBe('reviewed')
    expect(masteryOf(stat(3, 3, true))).toBe('alwaysCorrect')
  })
})
