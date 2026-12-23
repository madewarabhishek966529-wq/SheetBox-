'use client';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function GroupedBarChart({ data, a, b, color }: { data: Point[]; a: string; b?: string; color: string }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <CartesianGrid vertical={false} stroke="#94a3b8" strokeOpacity={0.25} />
        <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} />
        <YAxis tickFormatter={fmt} tick={{ fontSize: 12, fill: '#64748b' }} width={55} />
        <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={{ color: '#0f172a' }} />
        <Legend />
        <Bar dataKey="a" name={a} fill={color} isAnimationActive={false} />
        {b && <Bar dataKey="b" name={b} fill="#0d9488" isAnimationActive={false} />}
      </BarChart>
    </ResponsiveContainer>
  );
}
