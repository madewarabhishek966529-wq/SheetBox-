export type ColumnType = 'date' | 'currency' | 'number' | 'category' | 'text';
export type Domain = 'sales' | 'ecommerce' | 'saas' | 'hr' | 'general';
export type TemplateId = 'sales-overview' | 'ecommerce-retail' | 'saas-metrics' | 'hr-ops'
  | 'studio-report' | 'trend-analysis' | 'leaderboard' | 'breakdown-matrix';
export type WidgetKind = 'kpis' | 'bar' | 'donut' | 'status' | 'trend' | 'ranking' | 'matrix' | 'insights' | 'table';
/** span is out of 6 grid columns */
export interface Widget { kind: WidgetKind; span: 2 | 3 | 4 | 6 }
export type Row = Record<string, string | number>;
export interface Column { name: string; type: ColumnType }
export interface Dataset { fileName: string; rows: Row[]; columns: Column[]; domain: Domain }
export interface Filters { values: Record<string, string>; from: string; to: string; search: string }
export interface Kpi { label: string; value: string; sub?: string }
export interface Point { name: string; a: number; b: number }
export interface AggregatedMetrics {
  rows: Row[]; kpis: Kpi[]; groups: Point[]; shares: Point[]; statuses: Point[];
  trend: Point[]; matrix: { cols: string[]; rows: { name: string; cells: number[]; total: number }[] };
  labels: { group: string; share: string; amount: string; profit?: string; status?: string };
}
