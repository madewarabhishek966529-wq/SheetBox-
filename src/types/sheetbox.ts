export type ColumnType = 'date' | 'currency' | 'number' | 'category' | 'text';
export type Domain =
  | 'sales' | 'marketing' | 'finance' | 'ecommerce' | 'logistics'
  | 'support' | 'hr' | 'healthcare' | 'web' | 'devops'
  | 'social' | 'saas' | 'iot' | 'esg' | 'retail'
  | 'security' | 'realestate' | 'mobile' | 'fraud' | 'education'
  | 'general';
export type TemplateId =
  | 'sales-overview' | 'marketing-roi' | 'corporate-finance' | 'ecommerce-retail' | 'supply-chain'
  | 'customer-support' | 'hr-ops' | 'healthcare-ops' | 'website-traffic' | 'cloud-devops'
  | 'social-sentiment' | 'saas-metrics' | 'iot-manufacturing' | 'esg-sustainability' | 'retail-store'
  | 'cyber-security' | 'real-estate' | 'mobile-app' | 'fraud-risk' | 'education-success';
export type TemplateCategory =
  | 'Revenue & Finance'
  | 'Growth & Marketing'
  | 'Operations & Supply'
  | 'Tech & Security'
  | 'People & Public';
export type ThumbKind =
  | 'trend-funnel'
  | 'bar-donut'
  | 'trend-gauge'
  | 'matrix-trend'
  | 'donut-status'
  | 'gauge-bar';
export type WidgetKind = 'kpis' | 'bar' | 'donut' | 'status' | 'trend' | 'ranking' | 'matrix' | 'gauge' | 'funnel' | 'insights' | 'table';
/** span is out of 6 grid columns */
export interface Widget { kind: WidgetKind; span: 2 | 3 | 4 | 6 }
export type Row = Record<string, string | number>;
export interface Column { name: string; type: ColumnType }
export interface Dataset { fileName: string; rows: Row[]; columns: Column[]; domain: Domain }
export interface Filters { values: Record<string, string>; from: string; to: string; search: string }
export interface Kpi { label: string; value: string; sub?: string }
export interface Point { name: string; a: number; b: number }
export interface GaugeMetric { label: string; value: number; display: string; sub: string }
export interface AggregatedMetrics {
  rows: Row[];
  kpis: Kpi[];
  groups: Point[];
  shares: Point[];
  statuses: Point[];
  trend: Point[];
  gauge: GaugeMetric;
  matrix: { cols: string[]; rows: { name: string; cells: number[]; total: number }[] };
  labels: { group: string; share: string; amount: string; profit?: string; status?: string };
}
