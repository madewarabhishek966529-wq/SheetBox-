import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function Ranking({ data, color }: { data: Point[]; color: string }) {
  const max = Math.max(1, ...data.map((p) => p.a));
  return (
    <ol className="my-auto space-y-3 text-sm">
      {data.slice(0, 8).map((p, i) => (
        <li key={p.name} className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-medium text-[#1E293B] dark:text-slate-200">
              <span className="mr-1.5 text-xs text-slate-400 tabular-nums">{i + 1}.</span>
              {p.name}
            </span>
            <span className="shrink-0 font-semibold text-[#1E293B] tabular-nums dark:text-slate-100">
              {fmt(p.a)}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full"
              style={{ width: `${(Math.max(0, p.a) / max) * 100}%`, backgroundColor: color }}
            />
          </div>
        </li>
      ))}
    </ol>
  );
}
