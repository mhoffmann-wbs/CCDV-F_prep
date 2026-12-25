/** A skill as a former guide version defined it. */
export interface ArchivedSkill {
  id: string
  title: string
  /** Share of the whole exam in that version, in percent. */
  weight: number
  summary: string
}

export interface ArchivedDomain {
  id: number
  title: string
  skills: ArchivedSkill[]
}

/** Frozen blueprint of a former Exam Guide version (archive/<version>/blueprint.ts). */
export interface ArchivedBlueprint {
  version: string
  /** When the version took effect (YYYY-MM or YYYY-MM-DD). */
  effective: string
  /** First day the next version applied. */
  retired: string
  url: string
  items: number
  minutes: number
  /** Skills the next version dropped or merged away. Their ids are never reused for a new skill. */
  retiredSkills: string[]
  domains: ArchivedDomain[]
}
