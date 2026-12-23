'use client';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function DonutChart({ data, color }: { data: Point[]; color: string }) {
  const colors = [color, '#0D9488', '#F59E0B', '#F97316', '#0284C7', '#64748B'];
  const top =
    data.length > 6
      ? [...data.slice(0, 5), { name: 'Other', a: data.slice(5).reduce((s, p) => s + p.a, 0), b: 0 }]
      : data;
  const total = top.reduce((s, p) => s + p.a, 0);

  if (!top.length) return <p className="text-sm text-slate-500 dark:text-slate-400">No data to show.</p>;

  return (
    <div className="my-auto flex flex-col items-center gap-4 sm:flex-row">
      <div className="relative h-44 w-44 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={top}
              dataKey="a"
              nameKey="name"
              innerRadius={52}
              outerRadius={80}
              paddingAngle={1}
              stroke="none"
              isAnimationActive={false}
            >
              {top.map((p, i) => (
                <Cell key={p.name} fill={colors[i % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(v) => fmt(Number(v))}
              contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 12, color: '#1E293B' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Total</span>
          <span className="text-sm font-bold text-[#1E293B] tabular-nums dark:text-slate-100">{fmt(total)}</span>
        </div>
      </div>

      <ul className="w-full min-w-0 flex-1 space-y-2.5">
        {top.map((p, i) => {
          const pct = total > 0 ? ((p.a / total) * 100).toFixed(1) : '0.0';
          return (
            <li key={p.name} className="flex items-center justify-between gap-2 text-xs">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-sm"
                  style={{ backgroundColor: colors[i % colors.length] }}
                  aria-hidden="true"
                />
                <span className="truncate text-[#1E293B] dark:text-slate-200">{p.name}</span>
              </div>
              <span className="shrink-0 font-medium text-slate-600 tabular-nums dark:text-slate-300">
                {pct}%
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
