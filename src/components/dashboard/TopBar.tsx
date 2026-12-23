'use client';
import Link from 'next/link';
import { dateKey } from '@/lib/aggregator';
import { exportCsv, exportSnapshot, exportXlsx } from '@/lib/exporter';
import { useSheetboxStore } from '@/store/useSheetboxStore';
import type { Row } from '@/types/sheetbox';

export default function TopBar({ rows }: { rows: Row[] }) {
  const { data, filters, set, reset, title } = useSheetboxStore();
  if (!data) return null;
  const name = title || 'sheetbox';
  const hasDate = data.columns.some((c) => c.type === 'date');
  const run = async (kind: string) => {
    const el = document.getElementById('dashboard');
    try {
      if (kind === 'csv') exportCsv(rows, name);
      else if (kind === 'xlsx') exportXlsx(rows, name);
      else if (el && (kind === 'pdf' || kind === 'png')) await exportSnapshot(el, name, kind);
    } catch { alert('Export failed. Try CSV, or a smaller browser zoom.'); }
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link href="/" className="mr-2 font-bold">Sheetbox</Link>
      {data.columns.filter((c) => c.type === 'category').map((c) => (
        <select key={c.name} className="field" aria-label={c.name} value={filters.values[c.name] ?? ''}
          onChange={(e) => set({ filters: { ...filters, values: { ...filters.values, [c.name]: e.target.value } } })}>
          <option value="">{c.name}: all</option>
          {Array.from(new Set(data.rows.map((r) => String(r[c.name])).filter(Boolean))).sort().map((v) => <option key={v}>{v}</option>)}
        </select>
      ))}
      {hasDate && (['from', 'to'] as const).map((k) => (
        <label key={k} className="text-sm">{k === 'from' ? 'From' : 'To'} <input type="date" className="field" value={dateKey(filters[k])} onChange={(e) => set({ filters: { ...filters, [k]: e.target.value } })} /></label>
      ))}
      <button className="field" onClick={reset}>Clear filters</button>
      <select className="field ml-auto font-semibold" aria-label="Export" value="" onChange={(e) => run(e.target.value)}>
        <option value="" disabled>Export</option><option value="pdf">PDF snapshot</option><option value="png">PNG snapshot</option><option value="csv">Filtered CSV</option><option value="xlsx">Filtered XLSX</option>
      </select>
    </div>
  );
}
