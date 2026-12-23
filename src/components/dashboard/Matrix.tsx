import { fmt } from '@/lib/aggregator';
import type { AggregatedMetrics } from '@/types/sheetbox';

export default function Matrix({ data, color }: { data: AggregatedMetrics['matrix']; color: string }) {
  if (!data.rows.length) return <p className="text-sm text-slate-500">Needs two category columns.</p>;
  const max = Math.max(1, ...data.rows.flatMap((r) => r.cells));
  // 8-digit hex alpha, so the heatmap also survives html2canvas export
  const shade = (v: number) => color + Math.round(Math.max(0, v / max) * 110).toString(16).padStart(2, '0');
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-right text-sm">
        <thead><tr><th />{data.cols.map((c) => <th key={c} className="px-2 py-1">{c}</th>)}<th className="px-2 py-1">Total</th></tr></thead>
        <tbody>{data.rows.map((r) => (
          <tr key={r.name}>
            <th className="whitespace-nowrap px-2 py-1 text-left font-medium">{r.name}</th>
            {r.cells.map((v, i) => <td key={data.cols[i]} className="px-2 py-1" style={{ background: shade(v) }}>{fmt(v)}</td>)}
            <td className="px-2 py-1 font-semibold">{fmt(r.total)}</td>
          </tr>))}
        </tbody>
      </table>
    </div>
  );
}
