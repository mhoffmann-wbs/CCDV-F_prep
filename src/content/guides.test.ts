import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { GUIDES } from './guides'

describe('guides', () => {
  it('each guide file is named after the slug its meta declares', () => {
    const files = readdirSync(join(import.meta.dirname, 'guides')).filter((f) => f.endsWith('.mdx'))
    expect(files.length).toBeGreaterThan(0)
    for (const f of files) expect(GUIDES.get(f.replace('.mdx', '')), f).toBeDefined()
  })
})
