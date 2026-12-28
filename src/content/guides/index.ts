import type { ComponentType } from 'react'
import type { MDXComponents } from 'mdx/types'
import { GuideMetaSchema, type GuideMeta } from '../schema'

// One MDX file per study guide: <slug>.mdx (e.g. cheat-sheet.mdx), exporting `meta`.
export interface GuideModule {
  default: ComponentType<{ components?: MDXComponents }>
  meta: unknown
}

export interface Guide {
  meta: GuideMeta
  Content: GuideModule['default']
}

/** Validates guide modules (keyed by path) and indexes them by slug. */
export function loadGuides(modules: Record<string, GuideModule>): Map<string, Guide> {
  return new Map(
    Object.values(modules).map((mod) => {
      const meta = GuideMetaSchema.parse(mod.meta)
      return [meta.slug, { meta, Content: mod.default }]
    }),
  )
}

export const GUIDES: Map<string, Guide> = loadGuides(import.meta.glob<GuideModule>('./*.mdx', { eager: true }))
