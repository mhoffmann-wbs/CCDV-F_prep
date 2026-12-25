import { z } from 'zod'
import { QuestionSchema, type Question } from './schema'

// Loads every question file under src/content/questions/: one JSON array per blueprint skill,
// named <skillId>.json (e.g. 2.3.json). The content tests validate them against the schema.
const files = import.meta.glob<Question[]>('./questions/*.json', { eager: true, import: 'default' })

export const questionFiles: Record<string, unknown> = files

export const QUESTIONS: Question[] = Object.values(files).flatMap((raw) =>
  z.array(QuestionSchema).parse(raw),
)

export function questionsForSkill(skillId: string): Question[] {
  return QUESTIONS.filter((q) => q.skillId === skillId)
}
