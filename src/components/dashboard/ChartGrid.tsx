import GroupedBarChart from './GroupedBarChart';
import DonutChart from './DonutChart';
import StatusProgress from './StatusProgress';
import TrendChart from './TrendChart';
import Ranking from './Ranking';
import Matrix from './Matrix';
import KpiCard from './KpiCard';
import type { AggregatedMetrics, Widget } from '@/types/sheetbox';

// Static class names so Tailwind can find them
const SPAN = { 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4', 6: 'lg:col-span-6' };

interface Props { layout: Widget[]; m: AggregatedMetrics; color: string; insights: React.ReactNode; table: React.ReactNode }

export default function ChartGrid({ layout, m, color, insights, table }: Props) {
  const { labels: l } = m;
  const card = (title: string, body: React.ReactNode) => <section className="card h-full min-w-0"><h2 className="mb-3 font-semibold">{title}</h2>{body}</section>;
  const render = {
    kpis: () => <div className={`grid grid-cols-2 gap-3 ${m.kpis.length === 6 ? 'md:grid-cols-3 xl:grid-cols-6' : 'xl:grid-cols-4'}`}>{m.kpis.map((k) => <KpiCard key={k.label} {...k} />)}</div>,
    bar: () => card(`${l.amount}${l.profit ? ' and profit' : ''} by ${l.group || 'group'}`, <GroupedBarChart data={m.groups} a={l.amount} b={l.profit} color={color} />),
    donut: () => card(`${l.amount} share by ${l.share || 'group'}`, <DonutChart data={m.shares} color={color} />),
    status: () => card(`${l.status || 'Status'} breakdown`, <StatusProgress data={m.statuses} total={m.rows.length} />),
    trend: () => card(`${l.amount} by month`, <TrendChart data={m.trend} label={l.amount} color={color} />),
    ranking: () => card(`Top ${l.group || 'groups'}`, <Ranking data={m.groups} color={color} />),
    matrix: () => card(`${l.amount}: ${l.group} by ${l.share}`, <Matrix data={m.matrix} color={color} />),
    insights: () => insights,
    table: () => table,
  };
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-6">
      {layout.map((w) => <div key={w.kind} className={`min-w-0 ${SPAN[w.span]}`}>{render[w.kind]()}</div>)}
    </div>
  );
}
