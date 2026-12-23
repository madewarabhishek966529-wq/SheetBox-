import type { Dataset } from '@/types/sheetbox';

export default function DataPreview({ data, onOpen }: { data: Dataset; onOpen: () => void }) {
  return (
    <section className="card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p><b>{data.fileName}</b>: {data.rows.length} rows, looks like {data.domain} data</p>
        <button onClick={onOpen} className="rounded-md bg-indigo-700 px-4 py-2 text-sm font-semibold text-white">Open dashboard</button>
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr>{data.columns.map((c) => <th key={c.name} className="whitespace-nowrap px-2 py-1">{c.name}<div className="text-xs font-normal text-slate-500">{c.type}</div></th>)}</tr></thead>
          <tbody>{data.rows.slice(0, 5).map((r, i) => <tr key={i} className="border-t dark:border-slate-800">{data.columns.map((c) => <td key={c.name} className="whitespace-nowrap px-2 py-1">{r[c.name]}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
