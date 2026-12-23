import type { TemplateId, Widget, WidgetKind } from '@/types/sheetbox';

export interface Template {
  id: TemplateId; name: string; amount: RegExp; amountLabel: string; group: RegExp; share: RegExp;
  description: string; layout: Widget[];
}

const w = (kind: WidgetKind, span: Widget['span'] = 6): Widget => ({ kind, span });
const classic = [w('kpis'), w('bar', 2), w('donut', 2), w('status', 2), w('insights'), w('table')];
const general = { amount: /revenue|sales$|amount|total|gmv|mrr|salary|cost|budget/i, group: /region|department|channel|country|city|plan|team/i, share: /category|product|role|segment|type/i };
export const templates: Template[] = [
  { id: 'sales-overview', name: 'Executive Sales Overview', amount: /revenue|sales$|amount|total/i, amountLabel: 'Revenue', group: /region|country|city|zone/i, share: /category|product/i, description: 'Revenue, profit and orders at a glance', layout: classic },
  { id: 'ecommerce-retail', name: 'E-commerce Retail', amount: /gmv|revenue|order.?value|amount|total/i, amountLabel: 'GMV', group: /region|channel|country|city/i, share: /category|product/i, description: 'GMV, carts and fulfilment', layout: classic },
  { id: 'saas-metrics', name: 'SaaS Metrics', amount: /mrr|revenue|amount/i, amountLabel: 'MRR', group: /plan|tier|region|segment/i, share: /segment|industry|plan|category/i, description: 'MRR, accounts and retention', layout: classic },
  { id: 'hr-ops', name: 'HR Operations', amount: /salary|compensation|ctc|payroll|budget|revenue/i, amountLabel: 'Payroll', group: /department|team|location|region/i, share: /role|designation|type|gender|category/i, description: 'Headcount and payroll', layout: classic },
  { id: 'studio-report', name: 'Studio Report', ...general, amountLabel: 'Value', description: 'One-page report: trend first, then details',
    layout: [w('kpis'), w('trend', 4), w('donut', 2), w('bar', 3), w('ranking', 3), w('table')] },
  { id: 'trend-analysis', name: 'Trend Analysis', ...general, amountLabel: 'Value', description: 'How values move month by month',
    layout: [w('trend'), w('kpis'), w('bar', 4), w('status', 2), w('insights'), w('table')] },
  { id: 'leaderboard', name: 'Leaderboard', ...general, group: /rep|agent|employee|product|customer|region/i, amountLabel: 'Value', description: 'Who and what ranks highest',
    layout: [w('kpis'), w('ranking', 3), w('bar', 3), w('donut', 3), w('insights', 3), w('table')] },
  { id: 'breakdown-matrix', name: 'Breakdown Matrix', ...general, amountLabel: 'Value', description: 'Heatmap of two categories',
    layout: [w('kpis'), w('matrix'), w('ranking', 3), w('donut', 3), w('table')] },
];
