import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { ARCHIVES } from './archive'
import { SKILLS } from './blueprint'
import { LESSONS, REQUIRED_SECTIONS } from './lessons'

describe('lessons', () => {
  // Read the raw MDX from disk: the MDX plugin would compile a `?raw` import.
  const lessonDir = join(import.meta.dirname, 'lessons')
  const lessonSources = Object.fromEntries(
    readdirSync(lessonDir)
      .filter((f) => f.endsWith('.mdx'))
      .map((f) => [f, readFileSync(join(lessonDir, f), 'utf8')]),
  )

  // Skills new in Exam Guide v1.1 whose lessons aren't written yet (PLAN.md §8). Remove an id when its
  // lesson lands; the test fails until you do, so this list can't go stale.
  const NOT_YET_WRITTEN = ['2.7', '3.2', '4.2', '6.4']

  it('every blueprint skill has a lesson', () => {
    expect(SKILLS.filter((s) => !LESSONS.has(s.id)).map((s) => s.id)).toEqual(NOT_YET_WRITTEN)
  })

  it('archived lessons are named after their skill and keep the required sections', () => {
    for (const archive of ARCHIVES) {
      const dir = join(import.meta.dirname, 'archive', `v${archive.version}`, 'lessons')
      for (const f of readdirSync(dir).filter((f) => f.endsWith('.mdx'))) {
        expect(archive.lessons.get(f.replace('.mdx', '')), `v${archive.version}/${f}`).toBeDefined()
        const source = readFileSync(join(dir, f), 'utf8')
        const positions = REQUIRED_SECTIONS.map((heading) => source.indexOf(`\n${heading}`))
        expect(positions.every((p) => p >= 0), `v${archive.version}/${f}`).toBe(true)
      }
    }
  })

  it('each file is named after the skill its meta declares', () => {
    for (const path of Object.keys(lessonSources)) {
      const fileId = path.match(/^(\d\.\d)\.mdx$/)?.[1]
      expect(fileId, path).toBeDefined()
      expect(LESSONS.get(fileId!), path).toBeDefined()
    }
  })

  it('every lesson has the required sections in order', () => {
    for (const [path, source] of Object.entries(lessonSources)) {
      const positions = REQUIRED_SECTIONS.map((heading) => source.indexOf(`\n${heading}`))
      expect(positions.every((p) => p >= 0), `${path} is missing a required section`).toBe(true)
      expect([...positions].sort((a, b) => a - b), `${path} sections out of order`).toEqual(positions)
    }
  })

  it('every lesson links only to https URLs', () => {
    for (const { meta } of LESSONS.values()) {
      for (const link of meta.links) expect(link.url.startsWith('https://'), link.url).toBe(true)
    }
  })
})
