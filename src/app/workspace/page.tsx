'use client';
import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import TopBar from '@/components/dashboard/TopBar';
import ChartGrid from '@/components/dashboard/ChartGrid';
import DataTable from '@/components/dashboard/DataTable';
import TemplatePicker from '@/components/sidebar/TemplatePicker';
import ThemePanel from '@/components/sidebar/ThemePanel';
import { aggregateData, localInsights } from '@/lib/aggregator';
import { templates } from '@/lib/templates';
import { useSheetboxStore } from '@/store/useSheetboxStore';

export default function Workspace() {
  const router = useRouter();
  const { data, filters, activeTemplateId, accent, dark, title, aiInsights, set } = useSheetboxStore();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const template = templates.find((t) => t.id === activeTemplateId) ?? templates[0];
  const deferredFilters = useDeferredValue(filters);
  const m = useMemo(
    () => data && aggregateData(data.rows, data.columns, deferredFilters, template),
    [data, deferredFilters, template],
  );
  const takeaways = useMemo(() => (m ? localInsights(m) : []), [m]);

  useEffect(() => {
    if (!data) router.replace('/');
  }, [data, router]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.setProperty('--accent', accent);
  }, [dark, accent]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  // Optional AI: deferred slightly so initial dashboard paint stays instant.
  useEffect(() => {
    if (!data) return;
    let stale = false;
    const timer = setTimeout(() => {
      fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          headers: data.columns.map((c) => c.name),
          sample: data.rows.slice(0, 5),
        }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((r) => {
          if (!stale && r && r.source !== 'local') {
            set({ aiInsights: r.insights, ...(r.template && { activeTemplateId: r.template }) });
          }
        })
        .catch(() => {});
    }, 600);
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [data, set]);

  if (!data || !m) return null;
  const chartColor = dark && accent.toLowerCase() === '#1e293b' ? '#D8E3FB' : accent;
  const list = (heading: string, items: string[]) =>
    items.length > 0 && (
      <section className="card">
        <h2 className="mb-3 text-base font-semibold text-[#1E293B] dark:text-slate-100">{heading}</h2>
        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
          {items.map((t) => (
            <li key={t} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488]" aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>
    );

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar
        rows={m.rows}
        totalRows={data.rows.length}
        templateName={template.name}
        onOpenCustomize={() => setDrawerOpen(true)}
      />

      {drawerOpen && (
        <div className="fixed inset-0 z-40 flex justify-end" role="dialog" aria-modal="true" aria-label="Templates and theme">
          <div
            className="fixed inset-0 bg-slate-900/30"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-80 max-w-[90vw] flex-col border-l border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-[#1E293B]">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-[#1E293B] dark:text-slate-100">Templates &amp; Theme</h2>
              <button
                type="button"
                aria-label="Close panel"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#1E293B] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              <TemplatePicker />
              <div className="border-t border-slate-200 dark:border-slate-800" />
              <ThemePanel />
            </div>
          </aside>
        </div>
      )}

      <main id="dashboard" className="mx-auto w-full max-w-[1440px] flex-1 space-y-5 px-6 py-6">
        <ChartGrid
          layout={template.layout}
          m={m}
          color={chartColor}
          dark={dark}
          insights={
            <div className="space-y-4">
              {list('Key takeaways', takeaways)}
              {list('AI notes (from a 5-row sample)', aiInsights)}
            </div>
          }
          table={
            <DataTable
              key={data.fileName}
              rows={m.rows}
              columns={data.columns}
              search={filters.search}
              onSearch={(search) => set({ filters: { ...filters, search } })}
            />
          }
        />
      </main>

      <footer className="mx-auto w-full max-w-[1440px] px-6 pb-6 pt-1">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Data Source: {data.fileName} • {data.rows.length} total entries{title ? ` • ${title}` : ''}
        </p>
      </footer>
    </div>
  );
}
