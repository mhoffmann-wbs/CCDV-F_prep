import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { EXAM_FORMAT } from '../content/blueprint'
import { QUESTIONS } from '../content/bank'
import { recordAnswer, recordMockResult } from '../progress/store'
import { ItemView } from '../quiz/ItemView'
import { ShortcutHint } from '../quiz/ShortcutHint'
import { useShortcuts } from '../quiz/shortcuts'
import { ScoreTable } from '../quiz/ScoreTable'
import { isCorrect, scoreExam, type ScoreReport } from '../quiz/grade'
import { buildMockExam, type MockExam } from '../quiz/sampler'

type Answers = Record<string, string[]>

export default function MockExamPage() {
  const [exam, setExam] = useState<MockExam | null>(null)
  const [result, setResult] = useState<{ report: ScoreReport; answers: Answers } | null>(null)
  // Keys the runner so a new exam starts with a fresh clock, answers and flags.
  const [attempt, setAttempt] = useState(0)

  function start() {
    setExam(buildMockExam(QUESTIONS))
    setResult(null)
    setAttempt((a) => a + 1)
  }

  if (result && exam) {
    return (
      <MockResults
        exam={exam}
        report={result.report}
        answers={result.answers}
        onRestart={start}
      />
    )
  }
  if (exam) {
    return (
      <MockRunner
        key={attempt}
        exam={exam}
        onSubmit={(answers) => {
          const report = scoreExam(exam.questions, answers)
          const at = Date.now()
          for (const q of exam.questions) recordAnswer(q.id, isCorrect(q, answers[q.id] ?? []), at)
          recordMockResult({ at, ...report })
          setResult({ report, answers })
        }}
      />
    )
  }
  return <MockIntro onStart={start} />
}

function MockIntro({ onStart }: { onStart: () => void }) {
  const preview = buildMockExam(QUESTIONS)
  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">Mock exam</h1>
      <p>
        The real CCDV-F has {EXAM_FORMAT.items} items in {EXAM_FORMAT.minutes} minutes. Only{' '}
        {EXAM_FORMAT.scoredItems} of them count, but the unscored ones aren't marked, so this mock has{' '}
        {EXAM_FORMAT.items} items and scores them all. Items are drawn by blueprint weight. There is no feedback until you submit, and you can flag items and review them before
        submitting.
      </p>
      <p className="text-sm text-slate-600">
        Want a mixed set without the clock and with feedback after every item? Run a{' '}
        <Link to="/practice" className="text-brand-dark underline">
          mixed set
        </Link>{' '}
        on the Practice page.
      </p>
      {preview.shortfall > 0 && (
        <p className="rounded border border-amber-300 bg-amber-50 p-3 text-sm">
          The question bank is still growing. This mock has <strong>{preview.questions.length}</strong> items,
          and its time limit is scaled to the real exam's pace: <strong>{preview.minutes} min</strong>.
        </p>
      )}
      <button onClick={onStart} className="rounded bg-brand px-5 py-2 font-medium text-chalk">
        Kick off
      </button>
    </div>
  )
}

function MockRunner({ exam, onSubmit }: { exam: MockExam; onSubmit: (answers: Answers) => void }) {
  const [deadline] = useState(() => Date.now() + exam.minutes * 60_000)
  const [now, setNow] = useState(() => Date.now())
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [flagged, setFlagged] = useState<Set<string>>(new Set())
  const [reviewing, setReviewing] = useState(false)
  // Once the review screen has been reached, items offer a way straight back to it.
  const [reviewed, setReviewed] = useState(false)

  const submit = useCallback(() => onSubmit(answers), [answers, onSubmit])
  const remaining = Math.max(0, deadline - now)

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (remaining === 0) submit()
  }, [remaining, submit])

  const question = exam.questions[index]
  const isAnswered = (id: string, selectCount: number) => (answers[id]?.length ?? 0) === selectCount
  const unanswered = exam.questions.filter((q) => !isAnswered(q.id, q.selectCount)).length

  function toggleFlag(id: string) {
    setFlagged((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const isLast = index + 1 === exam.questions.length
  const openReview = () => {
    setReviewing(true)
    setReviewed(true)
  }
  const goNext = () => (isLast ? openReview() : setIndex((i) => i + 1))
  // M for "mark": F is an answer letter on six-option items.
  useShortcuts(
    {
      Enter: goNext,
      ArrowRight: goNext,
      ArrowLeft: () => setIndex((i) => Math.max(0, i - 1)),
      m: () => toggleFlag(question.id),
      ...(reviewed && { r: openReview }),
    },
    !reviewing,
  )

  return (
    <div className="space-y-6">
      <div className="sticky top-0 z-10 flex items-center justify-between rounded bg-header px-4 py-2 text-chalk">
        <span>
          {reviewing ? 'Review' : `Item ${index + 1} of ${exam.questions.length}`}
        </span>
        <span className="font-mono" aria-label="time remaining">
          {formatClock(remaining)}
        </span>
      </div>

      {reviewing ? (
        <div className="space-y-4">
          <p>
            {unanswered === 0 ? 'All items answered.' : `${unanswered} item(s) unanswered.`} {flagged.size}{' '}
            flagged.
          </p>
          <ol className="grid grid-cols-6 gap-2 sm:grid-cols-10">
            {exam.questions.map((q, i) => (
              <li key={q.id}>
                <button
                  onClick={() => {
                    setIndex(i)
                    setReviewing(false)
                  }}
                  className={`w-full rounded border px-2 py-1 text-sm ${
                    isAnswered(q.id, q.selectCount) ? 'border-brand bg-brand/10' : 'border-slate-300 bg-white'
                  } ${flagged.has(q.id) ? 'ring-2 ring-amber-400' : ''}`}
                >
                  {i + 1}
                  {flagged.has(q.id) ? ' ⚑' : ''}
                </button>
              </li>
            ))}
          </ol>
          <div className="flex justify-between">
            <button onClick={() => setReviewing(false)} className="rounded border px-4 py-2">
              Back to items
            </button>
            <button onClick={submit} className="rounded bg-brand px-4 py-2 font-medium text-chalk">
              Submit exam
            </button>
          </div>
        </div>
      ) : (
        <>
          <ItemView
            question={question}
            selected={answers[question.id] ?? []}
            onChange={(sel) => setAnswers((a) => ({ ...a, [question.id]: sel }))}
            keyboard
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={() => setIndex((i) => i - 1)}
              disabled={index === 0}
              className="rounded border px-4 py-2 disabled:opacity-40"
            >
              Previous
            </button>
            <button onClick={() => toggleFlag(question.id)} className="rounded border px-4 py-2">
              {flagged.has(question.id) ? 'Unflag' : 'Flag for review'}
            </button>
            {reviewed && (
              <button onClick={openReview} className="rounded border px-4 py-2">
                Back to review
              </button>
            )}
            <button onClick={goNext} className="rounded bg-brand px-4 py-2 text-chalk">
              {isLast ? 'Review' : 'Next'}
            </button>
          </div>
          <ShortcutHint
            items={[
              ['1–6', 'or A–F select'],
              ['Enter', isLast ? 'review' : 'next'],
              ['← →', 'move'],
              ['M', 'flag'],
              ...(reviewed ? [['R', 'review'] satisfies [string, string]] : []),
            ]}
          />
        </>
      )}
    </div>
  )
}

function MockResults({
  exam,
  report,
  answers,
  onRestart,
}: {
  exam: MockExam
  report: ScoreReport
  answers: Answers
  onRestart: () => void
}) {
  const [showReview, setShowReview] = useState(false)
  return (
    <div className="space-y-8">
      {/* Mirrors the official score report: pass/fail, scaled score, percent correct by domain. */}
      <section className="space-y-4">
        <h1 className="text-3xl font-bold">{report.passed ? 'Pass' : 'Not yet: keep practising'}</h1>
        <p className="text-lg">
          Estimated scaled score: <strong>{report.scaledEstimate}</strong> (pass at {EXAM_FORMAT.passingScaled}) ·{' '}
          {report.correct}/{report.total} correct
        </p>
        <p className="text-xs text-slate-500">
          This is a linear estimate. The official exam uses an unpublished, criterion-referenced scale, so treat this
          number as a rough guide only.
        </p>
        <ScoreTable byDomain={report.byDomain} />
      </section>
      <div className="flex gap-3">
        <button onClick={() => setShowReview((v) => !v)} className="rounded border px-4 py-2">
          {showReview ? 'Hide answers' : 'Review answers'}
        </button>
        <button onClick={onRestart} className="rounded bg-brand px-4 py-2 text-chalk">
          Start a new mock exam
        </button>
      </div>
      {showReview &&
        exam.questions.map((q, i) => (
          <section key={q.id} className="border-t border-slate-200 pt-6">
            <p className="mb-2 text-sm text-slate-500">Item {i + 1}</p>
            <ItemView question={q} selected={answers[q.id] ?? []} onChange={() => {}} revealed />
          </section>
        ))}
    </div>
  )
}

function formatClock(ms: number): string {
  const total = Math.ceil(ms / 1000)
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
