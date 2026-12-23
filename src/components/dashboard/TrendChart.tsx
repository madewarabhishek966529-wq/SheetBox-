'use client';
import { useId, useState } from 'react';
import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function TrendChart({ data, label, color }: { data: Point[]; label: string; color: string }) {
  const gradId = useId();
  const [hover, setHover] = useState<number | null>(null);
  if (!data.length) return <p className="text-sm text-slate-500 dark:text-slate-400">No date column to show a trend.</p>;

  const W = 600;
  const H = 220;
  const L = 54;
  const R = 18;
  const T = 18;
  const B = 34;
  const pw = W - L - R;
  const ph = H - T - B;
  const maxVal = Math.max(1, ...data.map((d) => d.a));
  const xAt = (i: number) => (data.length === 1 ? L + pw / 2 : L + (pw * i) / (data.length - 1));
  const yAt = (v: number) => T + ph - (Math.max(0, v) / maxVal) * ph;

  const pts = data.map((d, i) => ({ x: xAt(i), y: yAt(d.a), d }));
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area =
    pts.length > 1
      ? `${line} L${pts[pts.length - 1].x.toFixed(1)},${T + ph} L${pts[0].x.toFixed(1)},${T + ph} Z`
      : '';
  const step = Math.max(1, Math.ceil(data.length / 8));
  const active = hover !== null ? pts[hover] : null;
  const colW = data.length > 1 ? pw / (data.length - 1) : pw;

  return (
    <div className="w-full space-y-1.5">
      <div className="flex min-h-[1rem] items-center justify-between text-xs">
        <span className="text-slate-500 dark:text-slate-400">{label}</span>
        <span className="font-medium text-[#1E293B] tabular-nums dark:text-slate-100">
          {active ? `${active.d.name}: ${fmt(active.d.a)}` : ''}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-56 w-full select-none"
        role="img"
        aria-label={`${label} trend chart`}
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>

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

        {area && <path d={area} fill={`url(#${gradId})`} />}
        {pts.length > 1 && <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />}

        {active && (
          <line x1={active.x} y1={T} x2={active.x} y2={T + ph} stroke={color} strokeOpacity="0.35" strokeDasharray="3 3" />
        )}

        {pts.map((p, i) => (
          <g key={p.d.name} onMouseEnter={() => setHover(i)} className="cursor-pointer">
            <rect x={p.x - colW / 2} y={T} width={Math.max(12, colW)} height={ph} fill="transparent" />
            {(pts.length <= 16 || hover === i) && (
              <circle cx={p.x} cy={p.y} r={hover === i ? 5 : 3} fill={color} stroke="#FFFFFF" strokeWidth="1.5" />
            )}
            {(i % step === 0 || i === pts.length - 1) && (
              <text x={p.x} y={H - 12} textAnchor="middle" fontSize="11" fill="#64748B">
                {p.d.name}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
