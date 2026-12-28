import { useEffect, useState, type ComponentProps } from 'react'
import { Link, useParams } from 'react-router'
import { EXAM_GUIDE, getSkill } from '../content/blueprint'
import { ARCHIVES, getArchive, type Archive } from '../content/archive'
import { GUIDES } from '../content/guides'
import type { Question } from '../content/schema'
import { ItemView } from '../quiz/ItemView'

// Content of former exam guide versions: kept to read and try, but outside practice, mock exams,
// readiness and progress.
export default function ArchivePage() {
  const { version, skillId, slug } = useParams()
  if (version && slug) return <ArchivedGuideView version={version} slug={slug} />
  if (version && skillId) return <ArchivedSkillView version={version} skillId={skillId} />
  return <ArchiveIndex />
}

function ArchiveIndex() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Archive</h1>
      <p className="text-slate-600">
        Lessons, questions and study guides written for former versions of the exam guide that the current exam (v
        {EXAM_GUIDE.version}) no longer covers. They stay here for reference. Nothing in the archive appears in
        practice, mock exams or your readiness, and answers here aren't saved.
      </p>
      {ARCHIVES.map((archive) => (
        <section key={archive.version} className="space-y-3">
          <h2 className="text-xl font-semibold">
            Exam Guide v{archive.version}{' '}
            <span className="text-base font-normal text-slate-500">
              ({archive.effective} to {archive.retired}, {archive.items} items in {archive.minutes} minutes)
            </span>
          </h2>
          <p className="text-sm text-slate-600">
            <ExternalLink href={archive.url} className="underline">
              The v{archive.version} guide
            </ExternalLink>
            . Skill numbers and titles below are the ones v{archive.version} used.
          </p>
          {archive.guides.size > 0 && (
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <h3 className="font-semibold">Study guides</h3>
              <ul className="mt-2 space-y-1 text-sm">
                {[...archive.guides.values()].map(({ meta }) => (
                  <li key={meta.slug} className="flex items-baseline gap-2">
                    <Link
                      to={`/archive/${archive.version}/guides/${meta.slug}`}
                      className="text-brand-dark hover:underline"
                    >
                      {meta.title}
                    </Link>
                    <span className="ml-auto text-xs text-slate-500">as of {meta.updated}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {archive.domains.map((domain) => {
            const skills = domain.skills.filter((s) => hasContent(archive, s.id))
            if (skills.length === 0) return null
            return (
              <div key={domain.id} className="rounded-lg border border-slate-200 bg-white p-4">
                <h3 className="font-semibold">
                  {domain.id}. {domain.title}
                </h3>
                <ul className="mt-2 space-y-1 text-sm">
                  {skills.map((skill) => {
                    const count = archive.questions.filter((q) => q.skillId === skill.id).length
                    const parts = [
                      archive.lessons.has(skill.id) ? 'lesson' : null,
                      count > 0 ? `${count} ${count === 1 ? 'question' : 'questions'}` : null,
                    ].filter(Boolean)
                    return (
                      <li key={skill.id} className="flex items-baseline gap-2">
                        <Link to={`/archive/${archive.version}/${skill.id}`} className="text-brand-dark hover:underline">
                          {skill.id} {skill.title}
                        </Link>
                        <span className="ml-auto text-xs text-slate-500">{parts.join(' · ')}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </section>
      ))}
    </div>
  )
}

function hasContent(archive: Archive, skillId: string): boolean {
  return archive.lessons.has(skillId) || archive.questions.some((q) => q.skillId === skillId)
}

function ExternalLink(props: ComponentProps<'a'>) {
  const external = props.href?.startsWith('http')
  return <a {...props} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} />
}

function NotInArchive() {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold">Not in the archive</h1>
      <p>
        <Link to="/archive" className="underline">
          Back to the archive
        </Link>
      </p>
    </div>
  )
}

function ArchivedGuideView({ version, slug }: { version: string; slug: string }) {
  const guide = getArchive(version)?.guides.get(slug)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [version, slug])
  if (!guide) return <NotInArchive />
  const { meta, Content } = guide
  const current = GUIDES.get(slug)
  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm text-slate-500">
          <Link to="/archive" className="hover:underline">
            Archive
          </Link>{' '}
          / Exam Guide v{version}
        </p>
        <h1 className="text-3xl font-bold">
          {meta.title} (v{version})
        </h1>
        <p className="rounded border border-amber-300 bg-amber-50 p-3 text-sm">
          This is the guide as it stood on {meta.updated}, written for Exam Guide v{version}. Parts of it don't apply
          to the current exam (v{EXAM_GUIDE.version}).{' '}
          {current && (
            <>
              Study from the{' '}
              <Link to={`/guides/${slug}`} className="underline">
                current {current.meta.title.toLowerCase()}
              </Link>
              .
            </>
          )}
        </p>
      </header>
      <div className="prose max-w-none prose-a:text-brand-dark prose-code:before:content-none prose-code:after:content-none">
        <Content components={{ a: ExternalLink }} />
      </div>
    </article>
  )
}

function ArchivedSkillView({ version, skillId }: { version: string; skillId: string }) {
  const archive = getArchive(version)
  const skill = archive?.skills.find((s) => s.id === skillId)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [version, skillId])
  if (!archive || !skill || !hasContent(archive, skillId)) return <NotInArchive />
  const lesson = archive.lessons.get(skillId)
  const questions = archive.questions.filter((q) => q.skillId === skillId)
  const label = `v${version} · ${skill.id} ${skill.title}`
  const current = getSkill(skillId)

  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm text-slate-500">
          <Link to="/archive" className="hover:underline">
            Archive
          </Link>{' '}
          / Exam Guide v{version}
        </p>
        <h1 className="text-3xl font-bold">
          {skill.id} {skill.title}
        </h1>
        <p className="rounded border border-amber-300 bg-amber-50 p-3 text-sm">
          Written for Exam Guide v{version}, where this skill was {skill.weight}% of the exam. The current exam (v
          {EXAM_GUIDE.version}) no longer covers this content in this form.{' '}
          {current ? (
            <>
              The skill continues as{' '}
              <Link to={`/learn/${current.id}`} className="underline">
                {current.id} {current.title}
              </Link>
              .
            </>
          ) : (
            <>
              See the{' '}
              <Link to="/learn" className="underline">
                current lessons
              </Link>
              .
            </>
          )}
        </p>
        <p className="text-sm text-slate-600">{skill.summary}</p>
      </header>

      {lesson && (
        <>
          <p className="rounded-lg border-l-4 border-slate-400 bg-white p-4">
            <strong>TL;DR:</strong> {lesson.meta.tldr}
          </p>
          <div className="prose max-w-none prose-a:text-brand-dark prose-code:before:content-none prose-code:after:content-none">
            <lesson.Content components={{ a: ExternalLink }} />
          </div>
          <section className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="font-semibold">Official docs</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {lesson.meta.links.map((link) => (
                <li key={link.url}>
                  <ExternalLink href={link.url} className="text-brand-dark underline">
                    {link.title}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      {questions.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Questions ({questions.length})</h2>
          <p className="text-sm text-slate-600">Open a question to answer it. Answers here aren't saved.</p>
          <ul className="space-y-2">
            {questions.map((q) => (
              <li key={q.id}>
                <details className="rounded-lg border border-slate-200 bg-white p-3">
                  <summary className="cursor-pointer">
                    <span className="line-clamp-2">{q.stem}</span>
                  </summary>
                  <div className="mt-4">
                    <ArchivedQuestion question={q} skillLabel={label} />
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}

function ArchivedQuestion({ question, skillLabel }: { question: Question; skillLabel: string }) {
  const [selected, setSelected] = useState<string[]>([])
  const [revealed, setRevealed] = useState(false)
  return (
    <div className="space-y-3">
      <ItemView
        question={question}
        selected={selected}
        onChange={setSelected}
        revealed={revealed}
        skillLabel={skillLabel}
      />
      {revealed ? (
        <button
          onClick={() => {
            setSelected([])
            setRevealed(false)
          }}
          className="rounded border px-4 py-2 text-sm"
        >
          Try again
        </button>
      ) : (
        <button
          onClick={() => setRevealed(true)}
          disabled={selected.length !== question.selectCount}
          className="rounded bg-brand px-4 py-2 font-medium text-chalk disabled:opacity-40"
        >
          Check answer
        </button>
      )}
    </div>
  )
}
