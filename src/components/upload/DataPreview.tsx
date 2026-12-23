import { ArrowRight, FileSpreadsheet } from 'lucide-react';
import type { Dataset } from '@/types/sheetbox';

export default function DataPreview({ data, onOpen }: { data: Dataset; onOpen: () => void }) {
  return (
    <section className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#1E293B]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0D9488] dark:bg-slate-800">
            <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#1E293B] dark:text-slate-100">{data.fileName}</p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="tabular-nums">{data.rows.length} rows</span>
              <span className="inline-flex items-center rounded-full bg-[#CCFBF1] px-2 py-0.5 text-[11px] font-medium text-[#00201D] dark:bg-teal-950/60 dark:text-teal-200">
                Detected: {data.domain}
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E293B] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-[#D8E3FB] dark:text-[#111C2D]"
        >
          Open Dashboard
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50">
              {data.columns.map((c) => (
                <th key={c.name} className="whitespace-nowrap px-4 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <div>{c.name}</div>
                  <div className="mt-0.5 font-mono text-[10px] font-medium uppercase text-slate-400 dark:text-slate-500">
                    {c.type}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {data.rows.slice(0, 5).map((r, i) => (
              <tr key={i} className="hover:bg-[#F8FAFC] dark:hover:bg-slate-800/40">
                {data.columns.map((c) => (
                  <td key={c.name} className="whitespace-nowrap px-4 py-2.5 text-sm text-[#1E293B] dark:text-slate-200">
                    {r[c.name]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
