import { describe, expect, it } from 'vitest'
import { ARCHIVES } from './archive'
import { DOMAINS, EXAM_FORMAT, SKILLS, allocateItems, domainWeight, questionTarget } from './blueprint'

describe('blueprint', () => {
  it('skill weights sum to 100', () => {
    const total = SKILLS.reduce((sum, s) => sum + s.weight, 0)
    expect(total).toBeCloseTo(100, 5)
  })

  it('domain weights match Exam Guide v1.1 §5', () => {
    expect(DOMAINS.map(domainWeight)).toEqual([17, 20, 8, 10, 12, 15, 8, 10])
  })

  it('splits each domain weight evenly across its skills', () => {
    for (const d of DOMAINS) {
      for (const s of d.skills) expect(s.weight, s.id).toBeCloseTo(d.weight / d.skills.length, 10)
    }
  })

  it('has 24 skills with unique ids in their domain', () => {
    expect(SKILLS).toHaveLength(24)
    expect(new Set(SKILLS.map((s) => s.id)).size).toBe(24)
    for (const d of DOMAINS) {
      for (const s of d.skills) expect(s.id, s.id).toMatch(new RegExp(`^${d.id}\\.\\d$`))
    }
  })

  it('never reuses the id of a skill archived from an earlier guide', () => {
    for (const archive of ARCHIVES) {
      const reused = SKILLS.filter((s) => archive.retiredSkills.includes(s.id)).map((s) => s.id)
      expect(reused, `ids retired in v${archive.version}`).toEqual([])
    }
  })

  it('every skill maps to at least one course and lab', () => {
    for (const s of SKILLS) {
      expect(s.courses.length, s.id).toBeGreaterThan(0)
      expect(s.labs.length, s.id).toBeGreaterThan(0)
    }
  })

  it('question targets total about 299 (PLAN.md §2)', () => {
    expect(SKILLS.reduce((sum, s) => sum + questionTarget(s), 0)).toBe(299)
  })

  it('mock exam allocation sums to 70 and gives heavier skills at least as many items', () => {
    const alloc = allocateItems()
    expect([...alloc.values()].reduce((a, b) => a + b, 0)).toBe(EXAM_FORMAT.items)
    const sorted = [...SKILLS].sort((a, b) => b.weight - a.weight)
    for (let i = 1; i < sorted.length; i++) {
      expect(alloc.get(sorted[i - 1].id)!).toBeGreaterThanOrEqual(alloc.get(sorted[i].id)!)
    }
  })
})
