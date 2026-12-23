'use client';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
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
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} barGap={4}>
        <CartesianGrid vertical={false} stroke="#E2E8F0" strokeDasharray="3 3" strokeOpacity={0.6} />
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#64748B' }}
        />
        <YAxis
          tickFormatter={fmt}
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#64748B' }}
          width={52}
        />
        <Tooltip
          formatter={(v) => fmt(Number(v))}
          cursor={{ fill: 'rgba(148, 163, 184, 0.12)' }}
          contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 12, color: '#1E293B' }}
        />
        <Legend iconType="square" iconSize={10} wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        <Bar dataKey="a" name={a} fill={color} radius={[4, 4, 0, 0]} maxBarSize={32} isAnimationActive={false} />
        {b && (
          <Bar dataKey="b" name={b} fill="#0D9488" radius={[4, 4, 0, 0]} maxBarSize={32} isAnimationActive={false} />
        )}
      </BarChart>
    </ResponsiveContainer>
  );
}
