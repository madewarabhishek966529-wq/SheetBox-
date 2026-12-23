import { toNumber } from './schemaDetector';
import type { Template } from './templates';
import type { AggregatedMetrics, Column, Filters, GaugeMetric, Kpi, Point, Row } from '@/types/sheetbox';

export const fmt = (n: number) => new Intl.NumberFormat('en-IN', { notation: Math.abs(n) >= 1e5 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(n);
const DONE = /^(completed|shipped|delivered|paid|fulfilled|resolved|closed|approved|pass|passed|compliant)$/i;
const ACTIVE = /^(active|retained|completed|shipped|paid|online|healthy|positive)$/i;
const MARGIN_TEMPLATES = new Set(['corporate-finance', 'sales-overview', 'retail-store', 'real-estate']);

export const dateKey = (v: unknown) => {
  const s = String(v ?? '');
  if (/^\d{4}-\d\d-\d\d/.test(s)) return s.slice(0, 10);
  const d = new Date(s);
  return isNaN(+d) ? '' : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function aggregateData(all: Row[], columns: Column[], f: Filters, t: Template): AggregatedMetrics {
  const dateCol = columns.find((c) => c.type === 'date')?.name;
  const q = f.search.toLowerCase();
  const rows = all.filter((r) => {
    if (Object.entries(f.values).some(([k, v]) => v && String(r[k]) !== v)) return false;
    if (dateCol && (f.from || f.to)) {
      const d = dateKey(r[dateCol]);
      if (!d || (f.from && d < f.from) || (f.to && d > f.to)) return false;
    }
    return !q || Object.values(r).some((v) => String(v).toLowerCase().includes(q));
  });

  const nums = columns.filter((c) => c.type === 'number' || c.type === 'currency');
  const amount = (nums.find((c) => t.amount.test(c.name)) ?? nums.find((c) => c.type === 'currency') ?? nums[0])?.name;
  const profit = nums.find((c) => /profit|margin amount/i.test(c.name) && c.name !== amount)?.name;
  const units = nums.find((c) => /units|qty|quantity/i.test(c.name))?.name;
  const orderId = columns.find((c) => /order.?(id|no|number)/i.test(c.name))?.name;
  const cats = columns.filter((c) => c.type === 'category').map((c) => c.name);
  const status = columns.find((c) => /status|stage|sentiment|severity|result/i.test(c.name))?.name;
  const other = cats.filter((c) => c !== status);
  const group = other.find((c) => t.group.test(c)) ?? other[0] ?? status;
  const share = other.find((c) => c !== group && t.share.test(c)) ?? other.find((c) => c !== group) ?? group;

  const sum = (list: Row[], k?: string) => (k ? list.reduce((s, r) => s + (toNumber(r[k]) || 0), 0) : 0);
  const by = (k?: string): Point[] => {
    const m = new Map<string, Point>();
    if (k) for (const r of rows) {
      const name = String(r[k] || 'Blank');
      const p = m.get(name) ?? { name, a: 0, b: 0 };
      p.a += amount ? toNumber(r[amount]) || 0 : 1;
      p.b += profit ? toNumber(r[profit]) || 0 : 0;
      m.set(name, p);
    }
    return Array.from(m.values()).sort((x, y) => y.a - x.a);
  };

  const n = rows.length;
  const total = sum(rows, amount);
  const pSum = sum(rows, profit);
  const orders = orderId ? new Set(rows.map((r) => r[orderId])).size : n;
  const rate = (re: RegExp) => (status && n ? `${((rows.filter((r) => re.test(String(r[status]))).length / n) * 100).toFixed(1)}%` : '—');
  const k = (label: string, value: string, sub?: string): Kpi => ({ label, value, sub });
  const money = (v: number) => (amount ? fmt(v) : '—');
  let kpis: Kpi[];
  if (t.id === 'ecommerce-retail') {
    kpis = [k('GMV', money(total)), k('Total orders', fmt(orders)), k('Avg cart value', money(total / (orders || 1))), k('Fulfillment rate', rate(DONE))];
  } else if (t.id === 'saas-metrics') {
    const latest = dateCol ? rows.map((r) => dateKey(r[dateCol]).slice(0, 7)).sort().pop() : '';
    const cur = latest ? rows.filter((r) => dateKey(r[dateCol!]).startsWith(latest)) : rows;
    const accountCol = columns.find((c) => /account|customer|company/i.test(c.name))?.name;
    const active = status ? cur.filter((r) => ACTIVE.test(String(r[status]))) : cur;
    const accounts = accountCol ? new Set(active.map((r) => r[accountCol])).size : active.length;
    const mrr = sum(active, amount);
    kpis = [k('MRR', money(mrr), latest), k('Active accounts', fmt(accounts)), k('ARPU', money(mrr / (accounts || 1))), k('Retention rate', rate(ACTIVE), 'share of active rows')];
  } else if (t.id === 'hr-ops') {
    kpis = [k('Headcount', fmt(n)), k('Payroll / budget', money(total)), k('Avg compensation', money(total / (n || 1))), k('Active rate', rate(ACTIVE))];
  } else {
    kpis = [
      k(`Total ${t.amountLabel.toLowerCase()}`, money(total)),
      k('Total profit', profit ? fmt(pSum) : '—', profit && total ? `${((pSum / total) * 100).toFixed(1)}% margin` : undefined),
      k('Total orders', fmt(orders)),
      k('Units sold', units ? fmt(sum(rows, units)) : '—'),
      k('Avg order value', money(total / (orders || 1))),
      k('Completion rate', rate(DONE)),
    ];
  }

  const allGroups = by(group);
  const allShares = by(share);
  const statusCounts = new Map<string, number>();
  if (status) {
    for (const r of rows) {
      const name = String(r[status] || 'Blank');
      statusCounts.set(name, (statusCounts.get(name) ?? 0) + 1);
    }
  }
  const statuses: Point[] = Array.from(statusCounts, ([name, a]) => ({ name, a, b: 0 })).sort((x, y) => y.a - x.a);
  const value = (r: Row) => (amount ? toNumber(r[amount]) || 0 : 1);
  const trend = dateCol
    ? by2((r) => dateKey(r[dateCol]).slice(0, 7)).sort((x, y) => x.name.localeCompare(y.name))
    : [];
  function by2(key: (r: Row) => string): Point[] {
    const m = new Map<string, Point>();
    for (const r of rows) {
      const name = key(r);
      if (!name) continue;
      const p = m.get(name) ?? { name, a: 0, b: 0 };
      p.a += value(r);
      p.b += profit ? toNumber(r[profit]) || 0 : 0;
      m.set(name, p);
    }
    return Array.from(m.values());
  }

  const gaugeLabel = t.gaugeLabel || 'Completion rate';
  let gauge: GaugeMetric;
  if (profit && total > 0 && MARGIN_TEMPLATES.has(t.id)) {
    const pct = (pSum / total) * 100;
    gauge = { label: gaugeLabel, value: Math.max(0, Math.min(100, pct)), display: `${pct.toFixed(1)}%`, sub: 'Profit margin' };
  } else if (status && n > 0) {
    const matched = rows.filter((r) => DONE.test(String(r[status])) || ACTIVE.test(String(r[status]))).length;
    const pct = (matched / n) * 100;
    gauge = { label: gaugeLabel, value: Math.max(0, Math.min(100, pct)), display: `${pct.toFixed(1)}%`, sub: `${matched} of ${n} records` };
  } else if (allGroups[0] && total > 0) {
    const pct = (allGroups[0].a / total) * 100;
    gauge = { label: gaugeLabel, value: Math.max(0, Math.min(100, pct)), display: `${pct.toFixed(1)}%`, sub: `${allGroups[0].name} share` };
  } else {
    gauge = { label: gaugeLabel, value: 0, display: '—', sub: 'No rate metric detected' };
  }

  // Matrix needs two different categories; capped at 10 x 6 to stay readable
  const two = group && share && group !== share;
  const cols = two ? allShares.slice(0, 6).map((p) => p.name) : [];
  const topGroups = two ? allGroups.slice(0, 10) : [];
  const colIdx = new Map(cols.map((c, i) => [c, i]));
  const cellMap = new Map(topGroups.map((g) => [g.name, new Array<number>(cols.length).fill(0)]));
  if (two) {
    for (const r of rows) {
      const rowCells = cellMap.get(String(r[group] || 'Blank'));
      const ci = colIdx.get(String(r[share] || 'Blank'));
      if (rowCells && ci !== undefined) rowCells[ci] += value(r);
    }
  }
  const matrix = {
    cols,
    rows: topGroups.map((g) => ({ name: g.name, cells: cellMap.get(g.name)!, total: g.a })),
  };
  return {
    rows, kpis, trend, gauge, matrix, groups: allGroups.slice(0, 12), shares: allShares, statuses,
    labels: { group: group ?? '', share: share ?? '', amount: amount ? t.amountLabel : 'Rows', profit, status },
  };
}

export function localInsights(m: AggregatedMetrics): string[] {
  if (!m.rows.length) return [];
  const total = m.shares.reduce((s, p) => s + p.a, 0);
  const out: string[] = [];
  if (m.groups[0]) out.push(`${m.groups[0].name} leads by ${m.labels.group} with ${fmt(m.groups[0].a)} in ${m.labels.amount}.`);
  if (m.shares[0] && total > 0) out.push(`${m.shares[0].name} is ${((m.shares[0].a / total) * 100).toFixed(0)}% of ${m.labels.amount} across ${m.labels.share}.`);
  if (m.statuses[0]) out.push(`${m.statuses[0].name} is the most common status: ${m.statuses[0].a} of ${m.rows.length} rows.`);
  return out;
}
