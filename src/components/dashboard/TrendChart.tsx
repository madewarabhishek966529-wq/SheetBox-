'use client';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function TrendChart({ data, label, color }: { data: Point[]; label: string; color: string }) {
  if (!data.length) return <p className="text-sm text-slate-500 dark:text-slate-400">No date column to show a trend.</p>;
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data}>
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
          contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 12, color: '#1E293B' }}
        />
        <Area
          type="monotone"
          dataKey="a"
          name={label}
          stroke={color}
          strokeWidth={2}
          fill={color}
          fillOpacity={0.12}
          dot={data.length === 1}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
