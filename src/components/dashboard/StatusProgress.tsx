import type { Point } from '@/types/sheetbox';

export const tone = (s: string) =>
  /complet|deliver|paid|active/i.test(s) ? ['#059669', 'bg-emerald-100 text-emerald-800'] :
  /ship/i.test(s) ? ['#0284c7', 'bg-sky-100 text-sky-800'] :
  /pend|progress|hold/i.test(s) ? ['#d97706', 'bg-amber-100 text-amber-800'] :
  /cancel|fail|churn|inactive/i.test(s) ? ['#dc2626', 'bg-red-100 text-red-800'] : ['#64748b', 'bg-slate-200 text-slate-800'];

export default function StatusProgress({ data, total }: { data: Point[]; total: number }) {
  if (!data.length) return <p className="text-sm text-slate-500">No status column to show.</p>;
  return (
    <ul className="space-y-4">
      {data.slice(0, 7).map((s) => (
        <li key={s.name}>
          <div className="flex justify-between text-sm"><span>{s.name}</span><span>{s.a} ({Math.round((s.a / total) * 100)}%)</span></div>
          <div className="mt-1 h-2 rounded bg-slate-200 dark:bg-slate-800"><div className="h-2 rounded" style={{ width: `${(s.a / total) * 100}%`, background: tone(s.name)[0] }} /></div>
        </li>
      ))}
    </ul>
  );
}
