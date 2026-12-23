import { fmt } from '@/lib/aggregator';
import type { AggregatedMetrics } from '@/types/sheetbox';

export default function Matrix({ data, color }: { data: AggregatedMetrics['matrix']; color: string }) {
  if (!data.rows.length) return <p className="text-sm text-slate-500 dark:text-slate-400">Needs two category columns.</p>;
  const max = Math.max(1, ...data.rows.flatMap((r) => r.cells));
  // 8-digit hex alpha, so the heatmap also survives html2canvas export
  const shade = (v: number) =>
    color + Math.round(Math.max(0, v / max) * 110).toString(16).padStart(2, '0');
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="w-full border-collapse text-right text-sm tabular-nums">
        <thead>
          <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-700 dark:bg-slate-800/50">
            <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 dark:text-slate-400" />
            {data.cols.map((c) => (
              <th key={c} className="whitespace-nowrap px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                {c}
              </th>
            ))}
            <th className="whitespace-nowrap px-3 py-2 text-xs font-semibold text-[#1E293B] dark:text-slate-100">
              Total
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          {data.rows.map((r) => (
            <tr key={r.name}>
              <th className="whitespace-nowrap px-3 py-2 text-left text-xs font-semibold text-[#1E293B] dark:text-slate-100">
                {r.name}
              </th>
              {r.cells.map((v, i) => (
                <td key={data.cols[i]} className="px-3 py-2 text-xs text-[#1E293B] dark:text-slate-100" style={{ background: shade(v) }}>
                  {fmt(v)}
                </td>
              ))}
              <td className="px-3 py-2 text-xs font-semibold text-[#1E293B] dark:text-slate-100">
                {fmt(r.total)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
