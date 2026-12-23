'use client';
import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react';
import { toNumber } from '@/lib/schemaDetector';
import { tone } from './StatusProgress';
import type { Column, Row } from '@/types/sheetbox';

export default function DataTable({
  rows,
  columns,
  search,
  onSearch,
}: {
  rows: Row[];
  columns: Column[];
  search: string;
  onSearch: (s: string) => void;
}) {
  const [sort, setSort] = useState({ key: '', dir: 1 });
  const [page, setPage] = useState(0);
  const numeric = (c?: Column) => c?.type === 'number' || c?.type === 'currency';
  const isNum = numeric(columns.find((c) => c.name === sort.key));
  const sorted = useMemo(
    () =>
      sort.key
        ? [...rows].sort(
            (a, b) =>
              sort.dir *
              (isNum
                ? (toNumber(a[sort.key]) || 0) - (toNumber(b[sort.key]) || 0)
                : String(a[sort.key]).localeCompare(String(b[sort.key]), undefined, { numeric: true })),
          )
        : rows,
    [rows, sort, isNum],
  );
  const pages = Math.max(1, Math.ceil(rows.length / 10));
  const at = Math.min(page, pages - 1);
  const start = rows.length ? at * 10 + 1 : 0;
  const end = Math.min(rows.length, at * 10 + 10);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#1E293B]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <h2 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">Data Records</h2>
        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-1.5 pl-9 pr-3 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-none dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:placeholder:text-slate-500"
            placeholder="Search all rows..."
            aria-label="Search all rows"
            value={search}
            onChange={(e) => {
              onSearch(e.target.value);
              setPage(0);
            }}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-800/50">
              {columns.map((c) => {
                const active = sort.key === c.name;
                return (
                  <th
                    key={c.name}
                    scope="col"
                    className={`whitespace-nowrap px-5 py-3 text-xs font-medium ${
                      numeric(c) ? 'text-right' : 'text-left'
                    } ${active ? 'text-[#1E293B] dark:text-slate-100' : 'text-slate-600 dark:text-slate-300'}`}
                    aria-sort={!active ? 'none' : sort.dir > 0 ? 'ascending' : 'descending'}
                  >
                    <button
                      type="button"
                      onClick={() => setSort({ key: c.name, dir: active ? -sort.dir : 1 })}
                      className={`inline-flex items-center gap-1 transition-colors hover:text-[#1E293B] dark:hover:text-white ${
                        numeric(c) ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <span>{c.name}</span>
                      {active ? (
                        sort.dir > 0 ? (
                          <ArrowUp className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                        ) : (
                          <ArrowDown className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      )}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {sorted.slice(at * 10, at * 10 + 10).map((r, i) => (
              <tr key={i} className="transition-colors hover:bg-[#F8FAFC] dark:hover:bg-slate-800/40">
                {columns.map((c) => (
                  <td
                    key={c.name}
                    className={`whitespace-nowrap px-5 py-3.5 text-sm ${
                      numeric(c)
                        ? 'text-right font-medium text-[#1E293B] tabular-nums dark:text-slate-100'
                        : 'text-[#1E293B] dark:text-slate-200'
                    }`}
                  >
                    {/status|stage/i.test(c.name) ? (
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${tone(String(r[c.name]))[1]}`}
                      >
                        {r[c.name]}
                      </span>
                    ) : c.type === 'currency' && !isNaN(toNumber(r[c.name])) ? (
                      toNumber(r[c.name]).toLocaleString('en-IN')
                    ) : (
                      r[c.name]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!rows.length && (
        <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
          No rows match. Clear a filter or the search.
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-5 py-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span className="tabular-nums">
          Showing {start}–{end} of {rows.length} rows · Page {at + 1} of {pages}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="field px-3 py-1 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-40"
            disabled={at === 0}
            onClick={() => setPage(at - 1)}
          >
            Previous
          </button>
          <button
            type="button"
            className="field px-3 py-1 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-40"
            disabled={at >= pages - 1}
            onClick={() => setPage(at + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
