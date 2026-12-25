import type { ComponentType } from 'react'
import type { MDXComponents } from 'mdx/types'
import { LessonMetaSchema, type LessonMeta } from '../schema'

// One MDX file per blueprint skill: <skillId>.mdx (e.g. 2.5.mdx), exporting `meta`.
export interface LessonModule {
  default: ComponentType<{ components?: MDXComponents }>
  meta: unknown
}

const modules = import.meta.glob<LessonModule>('./*.mdx', { eager: true })

export interface Lesson {
  meta: LessonMeta
  Content: LessonModule['default']
}

/** Validates each module's `meta` and keys the lessons by skill id (also used by the archive). */
export function loadLessons(
  mods: Record<string, LessonModule>,
  schema: { parse: (raw: unknown) => LessonMeta } = LessonMetaSchema,
): Map<string, Lesson> {
  return new Map(
    Object.values(mods).map((mod) => {
      const meta = schema.parse(mod.meta)
      return [meta.skillId, { meta, Content: mod.default }]
    }),
  )
}

export const LESSONS: Map<string, Lesson> = loadLessons(modules)

/** Every lesson body must contain these sections, in this order. */
export const REQUIRED_SECTIONS = ['## Key concepts', '## Exam traps', '## On the field'] as const
