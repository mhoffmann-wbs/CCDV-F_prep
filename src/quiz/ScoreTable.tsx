import type { DomainScore } from './grade'

/** Correct count and percentage per domain, in blueprint order. Shared by the mock report and practice. */
export function ScoreTable({ byDomain }: { byDomain: readonly DomainScore[] }) {
  return (
    <table className="w-full max-w-2xl text-sm">
      <thead>
        <tr className="border-b border-slate-200 text-left text-slate-500">
          <th className="py-1 font-medium">Domain</th>
          <th className="py-1 text-right font-medium">Correct</th>
          <th className="py-1 text-right font-medium">%</th>
        </tr>
      </thead>
      <tbody>
        {byDomain.map((d) => (
          <tr key={d.domainId} className="border-b border-slate-100">
            <td className="py-1 pr-2">
              {d.domainId}. {d.title}
            </td>
            <td className="py-1 text-right font-mono">
              {d.correct}/{d.total}
            </td>
            <td className="py-1 text-right font-mono">{Math.round((d.correct / d.total) * 100)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
