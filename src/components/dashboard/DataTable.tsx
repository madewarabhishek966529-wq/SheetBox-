'use client';
import { useState } from 'react';
import { toNumber } from '@/lib/schemaDetector';
import { tone } from './StatusProgress';
import type { Column, Row } from '@/types/sheetbox';

export default function DataTable({ rows, columns, search, onSearch }: { rows: Row[]; columns: Column[]; search: string; onSearch: (s: string) => void }) {
  const [sort, setSort] = useState({ key: '', dir: 1 });
  const [page, setPage] = useState(0);
  const numeric = (c?: Column) => c?.type === 'number' || c?.type === 'currency';
  const isNum = numeric(columns.find((c) => c.name === sort.key));
  const sorted = sort.key ? [...rows].sort((a, b) => sort.dir * (isNum
    ? (toNumber(a[sort.key]) || 0) - (toNumber(b[sort.key]) || 0)
    : String(a[sort.key]).localeCompare(String(b[sort.key]), undefined, { numeric: true }))) : rows;
  const pages = Math.max(1, Math.ceil(rows.length / 10));
  const at = Math.min(page, pages - 1);
  return (
    <section className="card">
      <input className="field mb-3 w-full sm:w-72" placeholder="Search all rows" aria-label="Search all rows" value={search} onChange={(e) => { onSearch(e.target.value); setPage(0); }} />
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr>{columns.map((c) => (
            <th key={c.name} className={`whitespace-nowrap px-3 py-2 ${numeric(c) ? 'text-right' : 'text-left'}`} aria-sort={sort.key !== c.name ? 'none' : sort.dir > 0 ? 'ascending' : 'descending'}>
              <button onClick={() => setSort({ key: c.name, dir: sort.key === c.name ? -sort.dir : 1 })}>{c.name}{sort.key === c.name ? (sort.dir > 0 ? ' ↑' : ' ↓') : ''}</button>
            </th>))}</tr></thead>
          <tbody>{sorted.slice(at * 10, at * 10 + 10).map((r, i) => (
            <tr key={i} className="border-t border-slate-100 dark:border-slate-800">{columns.map((c) => (
              <td key={c.name} className={`whitespace-nowrap px-3 py-2 ${numeric(c) ? 'text-right' : ''}`}>
                {/status|stage/i.test(c.name) ? <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tone(String(r[c.name]))[1]}`}>{r[c.name]}</span>
                  : c.type === 'currency' && !isNaN(toNumber(r[c.name])) ? toNumber(r[c.name]).toLocaleString('en-IN') : r[c.name]}
              </td>))}</tr>))}
          </tbody>
        </table>
      </div>
      {!rows.length && <p className="py-6 text-center text-slate-500">No rows match. Clear a filter or the search.</p>}
      <div className="mt-3 flex items-center justify-end gap-2 text-sm">
        <span>{rows.length} rows, page {at + 1} of {pages}</span>
        <button className="field disabled:opacity-40" disabled={at === 0} onClick={() => setPage(at - 1)}>Previous</button>
        <button className="field disabled:opacity-40" disabled={at >= pages - 1} onClick={() => setPage(at + 1)}>Next</button>
      </div>
    </section>
  );
}
