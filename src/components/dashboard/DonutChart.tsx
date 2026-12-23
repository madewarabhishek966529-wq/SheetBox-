'use client';
import { useState } from 'react';
import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function DonutChart({ data, color }: { data: Point[]; color: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const colors = [color, '#0D9488', '#F59E0B', '#F97316', '#0284C7', '#64748B'];
  const top =
    data.length > 6
      ? [...data.slice(0, 5), { name: 'Other', a: data.slice(5).reduce((s, p) => s + p.a, 0), b: 0 }]
      : data;
  const total = top.reduce((s, p) => s + Math.max(0, p.a), 0);

  if (!top.length || total <= 0) {
    return <p className="text-sm text-slate-500 dark:text-slate-400">No data to show.</p>;
  }

  const r = 64;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const active = hover !== null ? top[hover] : null;

  return (
    <div className="my-auto flex flex-col items-center gap-4 sm:flex-row">
      <div className="relative h-44 w-44 shrink-0" onMouseLeave={() => setHover(null)}>
        <svg viewBox="0 0 176 176" className="h-44 w-44" role="img" aria-label="Share breakdown donut chart">
          <g transform="rotate(-90 88 88)">
            {top.map((p, i) => {
              const frac = Math.max(0, p.a) / total;
              const dash = frac * c;
              const currentOffset = offset;
              offset += dash;
              const isActive = hover === i;
              return (
                <circle
                  key={p.name}
                  cx="88"
                  cy="88"
                  r={r}
                  fill="none"
                  stroke={colors[i % colors.length]}
                  strokeWidth={isActive ? 30 : 26}
                  strokeDasharray={`${Math.max(0, dash - 1.5)} ${c}`}
                  strokeDashoffset={-currentOffset}
                  opacity={hover === null || isActive ? 1 : 0.45}
                  className="cursor-pointer transition-all duration-150"
                  onMouseEnter={() => setHover(i)}
                />
              );
            })}
          </g>
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="max-w-full truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {active ? active.name : 'Total'}
          </span>
          <span className="text-sm font-bold text-[#1E293B] tabular-nums dark:text-slate-100">
            {active ? fmt(active.a) : fmt(total)}
          </span>
        </div>
      </div>

      <ul className="w-full min-w-0 flex-1 space-y-2">
        {top.map((p, i) => {
          const pct = ((Math.max(0, p.a) / total) * 100).toFixed(1);
          const isActive = hover === i;
          return (
            <li
              key={p.name}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className={`flex cursor-pointer items-center justify-between gap-2 rounded-md px-1.5 py-0.5 text-xs transition-colors ${
                isActive ? 'bg-slate-100 dark:bg-slate-800/70' : ''
              }`}
            >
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
