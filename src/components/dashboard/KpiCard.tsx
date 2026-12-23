import type { Kpi } from '@/types/sheetbox';

export default function KpiCard({ label, value, sub }: Kpi) {
  return (
    <article className="card flex flex-col justify-between gap-2">
      <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-slate-500 dark:text-slate-400">
        {label}
      </div>
      <div className="space-y-0.5">
        <div className="text-2xl font-bold tracking-tight text-[#1E293B] tabular-nums dark:text-slate-50">
          {value}
        </div>
        <div className="min-h-[1rem] text-xs text-slate-500 tabular-nums dark:text-slate-400">{sub}</div>
      </div>
    </article>
  );
}
