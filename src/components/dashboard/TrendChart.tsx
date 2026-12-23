'use client';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function TrendChart({ data, label, color }: { data: Point[]; label: string; color: string }) {
  if (!data.length) return <p className="text-sm text-slate-500">No date column to show a trend.</p>;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data}>
        <CartesianGrid vertical={false} stroke="#94a3b8" strokeOpacity={0.25} />
        <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} />
        <YAxis tickFormatter={fmt} tick={{ fontSize: 12, fill: '#64748b' }} width={55} />
        <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={{ color: '#0f172a' }} />
        <Area dataKey="a" name={label} stroke={color} fill={color} fillOpacity={0.15} dot={data.length === 1} isAnimationActive={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
