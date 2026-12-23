import GroupedBarChart from './GroupedBarChart';
import DonutChart from './DonutChart';
import StatusProgress from './StatusProgress';
import TrendChart from './TrendChart';
import Ranking from './Ranking';
import Matrix from './Matrix';
import Gauge from './Gauge';
import Funnel from './Funnel';
import KpiCard from './KpiCard';
import type { AggregatedMetrics, Widget } from '@/types/sheetbox';

// Static class names so Tailwind can find them
const SPAN = { 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4', 6: 'lg:col-span-6' };

interface Props {
  layout: Widget[];
  m: AggregatedMetrics;
  color: string;
  dark?: boolean;
  insights: React.ReactNode;
  table: React.ReactNode;
}

export default function ChartGrid({ layout, m, color, dark, insights, table }: Props) {
  const { labels: l } = m;
  const card = (title: string, body: React.ReactNode, meta?: string) => (
    <section className="card flex h-full min-w-0 flex-col">
      <header className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">{title}</h2>
        {meta && <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">{meta}</span>}
      </header>
      <div className="flex flex-1 flex-col justify-center">{body}</div>
    </section>
  );
  const render = {
    kpis: () => (
      <div
        className={`grid grid-cols-2 gap-4 md:grid-cols-3 ${
          m.kpis.length === 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-4'
        }`}
      >
        {m.kpis.map((k) => (
          <KpiCard key={k.label} {...k} />
        ))}
      </div>
    ),
    bar: () =>
      card(
        `${l.amount}${l.profit ? ' & profit' : ''} by ${l.group || 'group'}`,
        <GroupedBarChart data={m.groups} a={l.amount} b={l.profit} color={color} />,
      ),
    donut: () =>
      card(
        `${l.amount} share by ${l.share || 'group'}`,
        <DonutChart data={m.shares} color={color} />,
      ),
    status: () =>
      card(
        `${l.status || 'Status'} breakdown`,
        <StatusProgress data={m.statuses} total={m.rows.length} dark={dark} />,
        `${m.rows.length} entries`,
      ),
    trend: () =>
      card(`${l.amount} by month`, <TrendChart data={m.trend} label={l.amount} color={color} />),
    ranking: () => card(`Top ${l.group || 'groups'}`, <Ranking data={m.groups} color={color} />),
    matrix: () =>
      card(`${l.amount}: ${l.group} by ${l.share}`, <Matrix data={m.matrix} color={color} />),
    gauge: () => card(m.gauge.label, <Gauge data={m.gauge} color={color} />),
    funnel: () =>
      card(
        `${m.statuses.length ? l.status || 'Stage' : l.group || 'Stage'} funnel`,
        <Funnel data={m.statuses.length ? m.statuses : m.groups} color={color} />,
      ),
    insights: () => insights,
    table: () => table,
  };
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-6">
      {layout.map((w) => (
        <div key={w.kind} className={`min-w-0 ${SPAN[w.span]}`}>
          {render[w.kind]()}
        </div>
      ))}
    </div>
  );
}
