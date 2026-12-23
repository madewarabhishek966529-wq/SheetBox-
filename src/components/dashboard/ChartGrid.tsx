import GroupedBarChart from './GroupedBarChart';
import DonutChart from './DonutChart';
import StatusProgress from './StatusProgress';
import type { AggregatedMetrics } from '@/types/sheetbox';

export default function ChartGrid({ m, color }: { m: AggregatedMetrics; color: string }) {
  const { labels: l } = m;
  const card = (title: string, body: React.ReactNode) => <section className="card min-w-0"><h2 className="mb-3 font-semibold">{title}</h2>{body}</section>;
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {card(`${l.amount}${l.profit ? ' and profit' : ''} by ${l.group || 'group'}`, <GroupedBarChart data={m.groups} a={l.amount} b={l.profit} color={color} />)}
      {card(`${l.amount} share by ${l.share || 'group'}`, <DonutChart data={m.shares} color={color} />)}
      {card(`${l.status || 'Status'} breakdown`, <StatusProgress data={m.statuses} total={m.rows.length} />)}
    </div>
  );
}
