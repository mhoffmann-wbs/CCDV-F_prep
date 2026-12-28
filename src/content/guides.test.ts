import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { ARCHIVES } from './archive'
import { GUIDES } from './guides'

describe('guides', () => {
  it('each guide file is named after the slug its meta declares', () => {
    const files = readdirSync(join(import.meta.dirname, 'guides')).filter((f) => f.endsWith('.mdx'))
    expect(files.length).toBeGreaterThan(0)
    for (const f of files) expect(GUIDES.get(f.replace('.mdx', '')), f).toBeDefined()
  })

  it('each archived guide file is named after its slug', () => {
    for (const archive of ARCHIVES) {
      const dir = join(import.meta.dirname, 'archive', `v${archive.version}`, 'guides')
      const files = readdirSync(dir, { withFileTypes: true }).filter((f) => f.name.endsWith('.mdx'))
      for (const f of files) expect(archive.guides.get(f.name.replace('.mdx', '')), f.name).toBeDefined()
    }
  })
})
