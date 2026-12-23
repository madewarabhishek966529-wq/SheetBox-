'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Calendar, ChevronDown, Download, LayoutGrid, RotateCcw } from 'lucide-react';
import BrandMark from '@/components/BrandMark';
import { dateKey } from '@/lib/aggregator';
import { exportCsv, exportSnapshot, exportXlsx } from '@/lib/exporter';
import { useSheetboxStore } from '@/store/useSheetboxStore';
import type { Row } from '@/types/sheetbox';

interface Props {
  rows: Row[];
  totalRows: number;
  templateName: string;
  onOpenCustomize: () => void;
}

export default function TopBar({ rows, totalRows, templateName, onOpenCustomize }: Props) {
  const { data, filters, set, reset, title, logo } = useSheetboxStore();
  const [exportOpen, setExportOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!exportOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setExportOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExportOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [exportOpen]);

  const categoryOptions = useMemo(() => {
    if (!data) return [];
    return data.columns
      .filter((c) => c.type === 'category')
      .map((c) => ({
        name: c.name,
        options: Array.from(new Set(data.rows.map((r) => String(r[c.name] ?? '')).filter(Boolean))).sort(),
      }));
  }, [data]);

  if (!data) return null;
  const name = title || 'sheetbox';
  const hasDate = data.columns.some((c) => c.type === 'date');
  const hasActiveFilters =
    Boolean(filters.from || filters.to || filters.search) ||
    Object.values(filters.values).some(Boolean);

  const run = async (kind: 'pdf' | 'png' | 'csv' | 'xlsx') => {
    setExportOpen(false);
    const el = document.getElementById('dashboard');
    try {
      if (kind === 'csv') await exportCsv(rows, name);
      else if (kind === 'xlsx') await exportXlsx(rows, name);
      else if (el) await exportSnapshot(el, name, kind);
    } catch {
      alert('Export failed. Try CSV, or a smaller browser zoom.');
    }
  };

  const countLabel =
    rows.length === totalRows ? `${totalRows} entries` : `${rows.length} of ${totalRows} entries`;

  return (
    <header className="sticky top-0 z-20 w-full border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#1E293B]">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-6 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" aria-label="Back to Sheetbox Upload" className="shrink-0 rounded">
            <BrandMark size={32} />
          </Link>
          {logo && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={logo} alt="Company logo" className="h-8 w-auto shrink-0 rounded" onError={() => set({ logo: '' })} />
          )}
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold leading-tight text-[#1E293B] dark:text-slate-100">
              {title}
            </h1>
            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span
                role="status"
                aria-label="Live dashboard"
                className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#0D9488]"
              />
              <span className="truncate tabular-nums">
                {templateName} • {countLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hasDate && (
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600 dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-300">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <input
                type="date"
                aria-label="From date"
                className="bg-transparent text-xs font-medium text-[#1E293B] outline-none dark:text-slate-100"
                value={dateKey(filters.from)}
                onChange={(e) => set({ filters: { ...filters, from: e.target.value } })}
              />
              <span className="text-slate-400">–</span>
              <input
                type="date"
                aria-label="To date"
                className="bg-transparent text-xs font-medium text-[#1E293B] outline-none dark:text-slate-100"
                value={dateKey(filters.to)}
                onChange={(e) => set({ filters: { ...filters, to: e.target.value } })}
              />
            </div>
          )}

          {categoryOptions.map((c) => (
            <select
              key={c.name}
              className="field py-1.5 text-xs font-medium"
              aria-label={c.name}
              value={filters.values[c.name] ?? ''}
              onChange={(e) =>
                set({ filters: { ...filters, values: { ...filters.values, [c.name]: e.target.value } } })
              }
            >
              <option value="">{c.name}: All</option>
              {c.options.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={reset}
              className="field inline-flex items-center gap-1 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCustomize}
            className="field inline-flex items-center gap-1.5 py-1.5 text-xs font-medium"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            Templates
          </button>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={exportOpen}
              onClick={() => setExportOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E293B] px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:bg-[#D8E3FB] dark:text-[#111C2D]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export
              <ChevronDown className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </button>
            {exportOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-1.5 w-44 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-[#1E293B]"
              >
                {(
                  [
                    ['pdf', 'PDF snapshot'],
                    ['png', 'PNG snapshot'],
                    ['csv', 'Filtered CSV'],
                    ['xlsx', 'Filtered XLSX'],
                  ] as const
                ).map(([kind, label]) => (
                  <button
                    key={kind}
                    type="button"
                    role="menuitem"
                    onClick={() => run(kind)}
                    className="block w-full px-3.5 py-2 text-left text-xs font-medium text-[#1E293B] transition-colors hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
