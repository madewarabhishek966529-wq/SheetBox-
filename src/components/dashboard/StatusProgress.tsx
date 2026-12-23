import type { Point } from '@/types/sheetbox';

export const tone = (s: string, dark = false): [string, string] =>
  /complet|deliver|paid|active/i.test(s)
    ? [
        dark ? '#D8E3FB' : '#1E293B',
        'bg-[#D1FAE5] text-[#00201D] dark:bg-emerald-950/60 dark:text-emerald-200',
      ]
    : /ship/i.test(s)
      ? ['#0D9488', 'bg-[#E0F2FE] text-[#1E293B] dark:bg-sky-950/60 dark:text-sky-200']
      : /pend|progress|hold/i.test(s)
        ? ['#F59E0B', 'bg-[#FEF3C7] text-[#1E293B] dark:bg-amber-950/60 dark:text-amber-200']
        : /cancel|fail|churn|inactive/i.test(s)
          ? ['#F97316', 'bg-[#FEE2E2] text-[#410002] dark:bg-red-950/60 dark:text-red-200']
          : ['#64748B', 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'];

export default function StatusProgress({
  data,
  total,
  dark = false,
}: {
  data: Point[];
  total: number;
  dark?: boolean;
}) {
  if (!data.length) return <p className="text-sm text-slate-500 dark:text-slate-400">No status column to show.</p>;
  return (
    <ul className="my-auto space-y-4">
      {data.slice(0, 7).map((s) => {
        const pct = total > 0 ? Math.round((s.a / total) * 100) : 0;
        return (
          <li key={s.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#1E293B] dark:text-slate-200">{s.name}</span>
              <span className="tabular-nums">
                <span className="font-semibold text-[#1E293B] dark:text-slate-100">{s.a}</span>
                <span className="ml-1 text-xs text-slate-500 dark:text-slate-400">({pct}%)</span>
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full transition-all duration-150"
                style={{ width: `${pct}%`, backgroundColor: tone(s.name, dark)[0] }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
