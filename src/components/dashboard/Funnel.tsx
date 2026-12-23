import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function Funnel({ data, color }: { data: Point[]; color: string }) {
  const stages = data.slice(0, 5);
  if (!stages.length) return <p className="text-sm text-slate-500 dark:text-slate-400">No stages to show.</p>;
  const top = Math.max(1, stages[0].a);

  return (
    <ol className="my-auto space-y-2.5">
      {stages.map((s, i) => {
        const pct = (Math.max(0, s.a) / top) * 100;
        const width = Math.max(28, pct);
        const opacity = Math.max(0.35, 1 - i * 0.16);
        return (
          <li key={s.name} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="truncate font-medium text-[#1E293B] dark:text-slate-200">{s.name}</span>
              <span className="shrink-0 tabular-nums text-slate-600 dark:text-slate-300">
                <span className="font-semibold text-[#1E293B] dark:text-slate-100">{fmt(s.a)}</span>
                <span className="ml-1 text-[11px] text-slate-400">({pct.toFixed(0)}%)</span>
              </span>
            </div>
            <div className="flex justify-center">
              <div
                className="h-5 rounded-md transition-all duration-150"
                style={{ width: `${width}%`, backgroundColor: color, opacity }}
              />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
