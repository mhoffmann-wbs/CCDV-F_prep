import { useEffect, type ComponentProps } from 'react'
import { Link, useParams } from 'react-router'
import { COURSES, DOMAINS, LABS, SKILLS, domainOf, formatWeight, getSkill } from '../content/blueprint'
import { LESSONS } from '../content/lessons'
import { questionsForSkill } from '../content/bank'
import { setLessonRead, useProgress } from '../progress/store'

export default function LearnPage() {
  const { skillId } = useParams()
  return skillId ? <LessonView skillId={skillId} /> : <LessonIndex />
}

function LessonIndex() {
  const { lessonsRead } = useProgress()
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Learn</h1>
      <p className="text-slate-600">
        One lesson per blueprint skill: the key concepts, the exam traps to watch for, a worked example from the
        labs' fictional football league, and links to the official material.{' '}
        {SKILLS.filter((s) => lessonsRead.includes(s.id)).length} of {SKILLS.length} marked as read. Lessons for skills
        that left the exam are in the{' '}
        <Link to="/archive" className="text-brand-dark underline">
          archive
        </Link>
        .
      </p>
      {DOMAINS.map((domain) => (
        <section key={domain.id} className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="font-semibold">
            {domain.id}. {domain.title}
          </h2>
          <ul className="mt-2 space-y-1">
            {domain.skills.map((skill) => (
              <li key={skill.id} className="flex items-baseline gap-2 text-sm">
                <span className="w-4">{lessonsRead.includes(skill.id) ? '✓' : ''}</span>
                {LESSONS.has(skill.id) ? (
                  <Link to={`/learn/${skill.id}`} className="text-brand-dark hover:underline">
                    {skill.id} {skill.title}
                  </Link>
                ) : (
                  <span className="text-slate-400">
                    {skill.id} {skill.title} (coming soon)
                  </span>
                )}
                <span className="ml-auto font-mono text-xs text-slate-500">≈{formatWeight(skill.weight)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function ExternalLink(props: ComponentProps<'a'>) {
  const external = props.href?.startsWith('http')
  return <a {...props} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} />
}

function LessonView({ skillId }: { skillId: string }) {
  const { lessonsRead } = useProgress()
  const skill = getSkill(skillId)
  const lesson = LESSONS.get(skillId)
  // The topic links sit at the bottom of the page, so start each lesson at the top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [skillId])
  if (!skill || !lesson) {
    return (
      <p>
        No lesson for this skill here. Skills that left the exam are in the{' '}
        <Link to="/archive" className="underline">
          archive
        </Link>
        . <Link to="/learn" className="underline">Back to the lessons</Link>
      </p>
    )
  }
  const { meta, Content } = lesson
  const read = lessonsRead.includes(skillId)
  const practiceCount = questionsForSkill(skillId).length

  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm text-slate-500">
          <Link to="/learn" className="hover:underline">
            Lessons
          </Link>{' '}
          / {domainOf(skillId)!.title}
        </p>
        <h1 className="text-3xl font-bold">
          {skill.id} {skill.title}
        </h1>
        <p className="text-sm text-slate-600">
          About {formatWeight(skill.weight)} of the exam · checked against the docs on {meta.updated}
        </p>
      </header>

      <p className="rounded-lg border-l-4 border-brand bg-white p-4">
        <strong>TL;DR:</strong> {meta.tldr}
      </p>

      <div className="prose max-w-none prose-a:text-brand-dark prose-code:before:content-none prose-code:after:content-none">
        <Content components={{ a: ExternalLink }} />
      </div>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="font-semibold">Official docs</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {meta.links.map((link) => (
              <li key={link.url}>
                <ExternalLink href={link.url} className="text-brand-dark underline">
                  {link.title}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="font-semibold">Official prep course</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {skill.courses.map((c) => (
              <li key={c}>
                <ExternalLink href={COURSES[c].url} className="text-brand-dark underline">
                  {COURSES[c].title}
                </ExternalLink>{' '}
                <span className="text-slate-500">({COURSES[c].minutes} min)</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-4 font-semibold">Hands-on labs</h2>
          <ul className="mt-1 space-y-1 text-sm">
            {skill.labs.map((l) => (
              <li key={l}>
                <Link to={`/labs/${l}`} className="text-brand-dark underline">
                  {l}: {LABS[l]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => setLessonRead(skillId, !read)}
          className={`rounded px-4 py-2 font-medium ${read ? 'border border-brand text-brand-dark' : 'bg-brand text-chalk'}`}
        >
          {read ? '✓ Marked as read' : 'Mark as read'}
        </button>
        {practiceCount > 0 && (
          <Link to={`/practice?skill=${skillId}`} className="rounded border px-4 py-2">
            Practice this skill ({practiceCount})
          </Link>
        )}
        {practiceCount > 0 && (
          <Link to={`/questions?skill=${skillId}`} className="rounded border px-4 py-2">
            Browse its questions
          </Link>
        )}
      </footer>

      <LessonNav skillId={skillId} />
    </article>
  )
}

/** Previous and next lesson, in blueprint order, skipping skills that have no lesson yet. */
function LessonNav({ skillId }: { skillId: string }) {
  const order = SKILLS.filter((s) => LESSONS.has(s.id))
  const index = order.findIndex((s) => s.id === skillId)
  const prev = order[index - 1]
  const next = order[index + 1]
  return (
    <nav aria-label="Lesson navigation" className="flex gap-3 border-t border-slate-200 pt-6">
      {prev && (
        <Link to={`/learn/${prev.id}`} className="flex-1 rounded-lg border border-slate-200 bg-white p-4 hover:border-brand">
          <span className="block text-xs text-slate-500">← Previous topic</span>
          <span className="font-medium text-brand-dark">
            {prev.id} {prev.title}
          </span>
        </Link>
      )}
      {next && (
        <Link
          to={`/learn/${next.id}`}
          className="ml-auto flex-1 rounded-lg border border-slate-200 bg-white p-4 text-right hover:border-brand"
        >
          <span className="block text-xs text-slate-500">Next topic →</span>
          <span className="font-medium text-brand-dark">
            {next.id} {next.title}
          </span>
        </Link>
      )}
    </nav>
  )
}
