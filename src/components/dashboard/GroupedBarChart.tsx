'use client';
import { useState } from 'react';
import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function GroupedBarChart({
  data,
  a,
  b,
  color,
}: {
  data: Point[];
  a: string;
  b?: string;
  color: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  if (!data.length) return <p className="text-sm text-slate-500 dark:text-slate-400">No data to show.</p>;

  const W = 560;
  const H = 220;
  const L = 52;
  const R = 16;
  const T = 16;
  const B = 38;
  const pw = W - L - R;
  const ph = H - T - B;
  const maxVal = Math.max(1, ...data.flatMap((d) => (b ? [d.a, d.b] : [d.a])));
  const slot = pw / data.length;
  const barW = Math.min(28, Math.max(6, (slot * (b ? 0.68 : 0.56)) / (b ? 2 : 1)));
  const gap = b ? Math.min(4, barW * 0.25) : 0;
  const active = hover !== null ? data[hover] : null;
  const trim = (s: string) => (s.length > 10 ? s.slice(0, 9) + '…' : s);

  return (
    <div className="w-full space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: color }} />
            {a}
          </span>
          {b && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#0D9488]" />
              {b}
            </span>
          )}
        </div>
        <div className="min-h-[1rem] font-medium text-[#1E293B] tabular-nums dark:text-slate-100">
          {active ? `${active.name}: ${fmt(active.a)}${b ? ` / ${fmt(active.b)}` : ''}` : ''}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-56 w-full select-none"
        role="img"
        aria-label={`${a}${b ? ` and ${b}` : ''} bar chart`}
        onMouseLeave={() => setHover(null)}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = T + ph * (1 - t);
          return (
            <g key={t}>
              <line x1={L} y1={y} x2={W - R} y2={y} stroke="#CBD5E1" strokeOpacity={0.45} strokeDasharray={t === 0 ? undefined : '3 3'} />
              <text x={L - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#64748B">
                {fmt(maxVal * t)}
              </text>
            </g>
          );
        })}

        {data.map((d, i) => {
          const cx = L + slot * i + slot / 2;
          const ha = Math.max(d.a > 0 ? 2 : 0, (Math.max(0, d.a) / maxVal) * ph);
          const hb = b ? Math.max(d.b > 0 ? 2 : 0, (Math.max(0, d.b) / maxVal) * ph) : 0;
          const totalW = b ? barW * 2 + gap : barW;
          const xa = cx - totalW / 2;
          const isActive = hover === i;
          return (
            <g
              key={d.name}
              onMouseEnter={() => setHover(i)}
              className="cursor-pointer"
              opacity={hover === null || isActive ? 1 : 0.45}
            >
              <rect x={L + slot * i} y={T} width={slot} height={ph} fill={isActive ? 'rgba(148,163,184,0.12)' : 'transparent'} rx="4" />
              <rect x={xa} y={T + ph - ha} width={barW} height={ha} rx="3" fill={color} />
              {b && <rect x={xa + barW + gap} y={T + ph - hb} width={barW} height={hb} rx="3" fill="#0D9488" />}
              <text x={cx} y={H - 14} textAnchor="middle" fontSize="11" fill="#64748B">
                {trim(d.name)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
