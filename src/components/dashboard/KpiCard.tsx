import type { Kpi } from '@/types/sheetbox';
export default function KpiCard({ label, value, sub }: Kpi) {
  return (
    <div className="card border-t-2" style={{ borderTopColor: 'var(--accent)' }}>
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
      <div className="h-4 text-xs text-slate-500">{sub}</div>
    </div>
  );
}
