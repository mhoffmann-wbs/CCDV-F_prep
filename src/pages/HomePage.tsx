import { Link } from 'react-router'
import {
  DOMAINS,
  EXAM_FORMAT,
  EXAM_GUIDE,
  SKILLJAR_PATH_URL,
  allocateItems,
  domainWeight,
  formatWeight,
} from '../content/blueprint'

const PILLARS = [
  { to: '/learn', title: 'Learn', text: 'One lesson per blueprint skill, with exam traps and links to the official docs and Skilljar courses.' },
  { to: '/practice', title: 'Check', text: 'Scenario questions in the style of the real exam, with explanations, and a timed mock exam with a score report.' },
  { to: '/labs', title: 'Build', text: 'Ten hands-on Python labs that together build one app, the Gridiron Assistant, with your own API key.' },
]

export default function HomePage() {
  const alloc = allocateItems()
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold">Claude Developer Certification Made Simple</h1>
        <p className="text-lg text-slate-700">
          Learn, check and build everything on the Claude Certified Developer – Foundations (CCDV-F) blueprint:{' '}
          {EXAM_FORMAT.items} questions ({EXAM_FORMAT.scoredItems} of them scored) in {EXAM_FORMAT.minutes} minutes, a scaled {EXAM_FORMAT.passingScaled} on{' '}
          {EXAM_FORMAT.scaledMin}–{EXAM_FORMAT.scaledMax} to pass.
        </p>
      </section>
      <section className="grid gap-4 sm:grid-cols-3">
        {PILLARS.map((p) => (
          <Link key={p.to} to={p.to} className="rounded-lg border border-slate-200 bg-white p-4 hover:border-brand">
            <h2 className="text-lg font-semibold text-brand-dark">{p.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{p.text}</p>
          </Link>
        ))}
      </section>
      <p className="text-sm text-slate-600">
        Before the exam: the printable{' '}
        <Link to="/guides/cheat-sheet" className="text-brand-dark underline">
          cheat sheet
        </Link>{' '}
        and the{' '}
        <Link to="/guides/exam-day" className="text-brand-dark underline">
          exam-day guide
        </Link>
        .
      </p>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">The blueprint</h2>
        <p className="text-sm text-slate-600">
          Domain weights are the official ones. The guide gives no per-skill weights, so each skill shows an even
          share of its domain. Question counts follow the mock exam's split of {EXAM_FORMAT.items} items.{' '}
          <a href={EXAM_GUIDE.url} target="_blank" rel="noreferrer" className="underline">
            Exam Guide v{EXAM_GUIDE.version}
          </a>
          {' · '}
          <a href={SKILLJAR_PATH_URL} target="_blank" rel="noreferrer" className="underline">
            Official prep path
          </a>
          {' · '}
          <Link to="/archive" className="underline">
            Former exam versions
          </Link>
        </p>
        {DOMAINS.map((d) => {
          const count = d.skills.reduce((n, s) => n + (alloc.get(s.id) ?? 0), 0)
          return (
            <details key={d.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <summary className="flex cursor-pointer justify-between gap-4 font-semibold">
                <span>
                  {d.id}. {d.title}
                </span>
                <span className="shrink-0 font-normal text-slate-500">
                  {formatWeight(domainWeight(d))} · {count} {count === 1 ? 'question' : 'questions'}
                </span>
              </summary>
              <ul className="mt-2 space-y-1 text-sm">
                {d.skills.map((s) => (
                  <li key={s.id} className="flex justify-between gap-4">
                    <Link to={`/learn/${s.id}`} className="text-brand-dark hover:underline">
                      {s.id} {s.title}
                    </Link>
                    <span className="shrink-0 font-mono text-slate-500">≈{formatWeight(s.weight)}</span>
                  </li>
                ))}
              </ul>
            </details>
          )
        })}
      </section>
    </div>
  )
}
