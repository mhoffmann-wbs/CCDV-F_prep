import { z } from 'zod'
import { loadGuides, type Guide, type GuideModule } from '../guides'
import { loadLessons, type Lesson, type LessonModule } from '../lessons'
import { makeLessonMetaSchema, makeQuestionSchema, type Question } from '../schema'
import type { ArchivedBlueprint, ArchivedSkill } from './types'

// Content written for former Exam Guide versions that the current exam no longer covers: lessons of
// retired skills, questions that left the bank, the old official samples, and snapshots of study
// guides as they stood for that version. It is kept for
// reference on the Archive page, and nothing else reads it: practice, mock exams, readiness and the
// question bank use only the current blueprint and bank.
//
// Layout: archive/<version>/blueprint.ts (the frozen blueprint), questions/<skillId>.json and
// lessons/<skillId>.mdx, with skill ids from that version's blueprint, and guides/<slug>.mdx.

const blueprints = import.meta.glob<ArchivedBlueprint>('./*/blueprint.ts', { eager: true, import: 'BLUEPRINT' })
const questionModules = import.meta.glob<unknown>('./*/questions/*.json', { eager: true, import: 'default' })
const lessonModules = import.meta.glob<LessonModule>('./*/lessons/*.mdx', { eager: true })
const guideModules = import.meta.glob<GuideModule>('./*/guides/*.mdx', { eager: true })

export interface Archive extends ArchivedBlueprint {
  skills: ArchivedSkill[]
  questions: Question[]
  lessons: Map<string, Lesson>
  guides: Map<string, Guide>
}

/** Raw archived question files by path, for the content tests. */
export const archivedQuestionFiles: Record<string, unknown> = questionModules

function inFolder<T>(mods: Record<string, T>, folder: string): Record<string, T> {
  return Object.fromEntries(Object.entries(mods).filter(([path]) => path.startsWith(`${folder}/`)))
}

/** Every archived guide version, newest first. */
export const ARCHIVES: Archive[] = Object.entries(blueprints)
  .map(([path, blueprint]) => {
    const folder = path.replace(/\/blueprint\.ts$/, '')
    const skills = blueprint.domains.flatMap((d) => d.skills)
    const isSkill = (id: string) => skills.some((s) => s.id === id)
    const questionSchema = z.array(makeQuestionSchema(isSkill))
    return {
      ...blueprint,
      skills,
      questions: Object.values(inFolder(questionModules, folder)).flatMap((raw) => questionSchema.parse(raw)),
      lessons: loadLessons(inFolder(lessonModules, folder), makeLessonMetaSchema(isSkill)),
      guides: loadGuides(inFolder(guideModules, folder)),
    }
  })
  .sort((a, b) => b.version.localeCompare(a.version, undefined, { numeric: true }))

export function getArchive(version: string): Archive | undefined {
  return ARCHIVES.find((a) => a.version === version)
}
