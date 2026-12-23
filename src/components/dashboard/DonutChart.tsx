'use client';
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { fmt } from '@/lib/aggregator';
import type { Point } from '@/types/sheetbox';

export default function DonutChart({ data, color }: { data: Point[]; color: string }) {
  const colors = [color, '#0d9488', '#d97706', '#db2777', '#0284c7', '#64748b'];
  const top = data.length > 6 ? [...data.slice(0, 5), { name: 'Other', a: data.slice(5).reduce((s, p) => s + p.a, 0), b: 0 }] : data;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={top} dataKey="a" nameKey="name" innerRadius={55} outerRadius={90} isAnimationActive={false}>
          {top.map((p, i) => <Cell key={p.name} fill={colors[i]} />)}
        </Pie>
        <Tooltip formatter={(v) => fmt(Number(v))} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
