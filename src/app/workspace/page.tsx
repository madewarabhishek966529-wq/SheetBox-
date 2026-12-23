'use client';
import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import TopBar from '@/components/dashboard/TopBar';
import KpiCard from '@/components/dashboard/KpiCard';
import ChartGrid from '@/components/dashboard/ChartGrid';
import DataTable from '@/components/dashboard/DataTable';
import TemplatePicker from '@/components/sidebar/TemplatePicker';
import ThemePanel from '@/components/sidebar/ThemePanel';
import { aggregateData, localInsights } from '@/lib/aggregator';
import { templates } from '@/lib/templates';
import { useSheetboxStore } from '@/store/useSheetboxStore';

export default function Workspace() {
  const router = useRouter();
  const { data, filters, activeTemplateId, accent, dark, title, logo, aiInsights, set } = useSheetboxStore();
  const template = templates.find((t) => t.id === activeTemplateId) ?? templates[0];
  const m = useMemo(() => data && aggregateData(data.rows, data.columns, filters, template), [data, filters, template]);

  useEffect(() => { if (!data) router.replace('/'); }, [data, router]);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.setProperty('--accent', accent);
  }, [dark, accent]);
  // Optional AI: sends headers and 5 rows only. Ignored if unavailable.
  useEffect(() => {
    if (!data) return;
    let stale = false;
    fetch('/api/analyze', { method: 'POST', body: JSON.stringify({ headers: data.columns.map((c) => c.name), sample: data.rows.slice(0, 5) }) })
      .then((r) => r.json())
      .then((r) => { if (!stale && r.source !== 'local') set({ aiInsights: r.insights, ...(r.template && { activeTemplateId: r.template }) }); })
      .catch(() => {});
    return () => { stale = true; };
  }, [data, set]);

  if (!data || !m) return null;
  const takeaways = localInsights(m);
  const list = (heading: string, items: string[]) => items.length > 0 && (
    <section className="card"><h2 className="mb-1 font-semibold">{heading}</h2><ul className="list-disc pl-5 text-sm">{items.map((t) => <li key={t}>{t}</li>)}</ul></section>
  );
  return (
    <div className="mx-auto max-w-[1600px] space-y-4 p-4">
      <TopBar rows={m.rows} />
      <div className="flex flex-col gap-4 md:flex-row">
        <aside className="card h-fit space-y-6 md:w-60 md:shrink-0"><TemplatePicker /><ThemePanel /></aside>
        <main id="dashboard" className="min-w-0 flex-1 space-y-4 p-1">
          <header className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {logo && <img src={logo} alt="Company logo" className="h-10" onError={() => set({ logo: '' })} />}
            <div><h1 className="text-2xl font-bold">{title}</h1><p className="text-sm text-slate-500">{template.name}</p></div>
          </header>
          <div className={`grid grid-cols-2 gap-3 ${m.kpis.length === 6 ? 'md:grid-cols-3 xl:grid-cols-6' : 'xl:grid-cols-4'}`}>{m.kpis.map((k) => <KpiCard key={k.label} {...k} />)}</div>
          <ChartGrid m={m} color={accent} />
          {list('Key takeaways', takeaways)}
          {list('AI notes (from a 5-row sample)', aiInsights)}
          <DataTable key={data.fileName} rows={m.rows} columns={data.columns} search={filters.search} onSearch={(search) => set({ filters: { ...filters, search } })} />
        </main>
      </div>
    </div>
  );
}
