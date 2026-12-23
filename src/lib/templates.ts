import type { TemplateCategory, TemplateId, ThumbKind, Widget, WidgetKind } from '@/types/sheetbox';

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  'Revenue & Finance',
  'Growth & Marketing',
  'Operations & Supply',
  'Tech & Security',
  'People & Public',
];

export interface Template {
  id: TemplateId;
  code: string;
  name: string;
  category: TemplateCategory;
  dark: boolean;
  accent: string;
  thumb: ThumbKind;
  gaugeLabel?: string;
  amount: RegExp;
  amountLabel: string;
  group: RegExp;
  share: RegExp;
  description: string;
  layout: Widget[];
}

const w = (kind: WidgetKind, span: Widget['span'] = 6): Widget => ({ kind, span });
const base = {
  amount: /revenue|sales$|amount|total|gmv|mrr|salary|cost|budget|value/i,
  group: /region|department|channel|country|city|plan|team|source|category/i,
  share: /category|product|role|segment|type|channel|status/i,
};

export const templates: Template[] = [
  {
    id: 'sales-overview', code: '01', name: 'Sales & Revenue Analytics',
    category: 'Revenue & Finance', dark: false, accent: '#2563EB', thumb: 'trend-funnel',
    amount: /revenue|sales$|amount|total/i, amountLabel: 'Revenue',
    group: /region|country|city|zone|rep|territory/i, share: /category|product|segment/i,
    description: 'Growth trend, sales funnel, and top products',
    layout: [w('kpis'), w('trend', 4), w('funnel', 2), w('bar', 3), w('ranking', 3), w('insights'), w('table')],
  },
  {
    id: 'marketing-roi', code: '02', name: 'Marketing & Campaign ROI',
    category: 'Growth & Marketing', dark: true, accent: '#8B5CF6', thumb: 'bar-donut',
    amount: /spend|cost|revenue|roi|conversions|budget|amount|total/i, amountLabel: 'Spend',
    group: /campaign|channel|source|medium|region/i, share: /channel|platform|type|category/i,
    description: 'Campaign spend, CPA trends, and channel mix',
    layout: [w('kpis'), w('bar', 3), w('ranking', 3), w('trend', 4), w('donut', 2), w('table')],
  },
  {
    id: 'corporate-finance', code: '03', name: 'Corporate Finance & Cash Flow',
    category: 'Revenue & Finance', dark: false, accent: '#10B981', thumb: 'trend-gauge',
    gaugeLabel: 'Operating margin',
    amount: /cash|ebitda|revenue|expense|amount|profit|budget|total/i, amountLabel: 'Cash Flow',
    group: /department|account|entity|region|cost.?center/i, share: /category|type|line.?item|quarter/i,
    description: 'P&L trend, operating margin gauge, and cost breakdown',
    layout: [w('kpis'), w('trend', 4), w('gauge', 2), w('bar', 3), w('status', 3), w('table')],
  },
  {
    id: 'ecommerce-retail', code: '04', name: 'E-Commerce & Retail Performance',
    category: 'Revenue & Finance', dark: false, accent: '#F97316', thumb: 'trend-funnel',
    amount: /gmv|revenue|order.?value|amount|total/i, amountLabel: 'GMV',
    group: /region|channel|country|city|store/i, share: /category|product|brand/i,
    description: 'GMV velocity, conversion funnel, and category share',
    layout: [w('kpis'), w('trend', 4), w('funnel', 2), w('bar', 3), w('donut', 3), w('table')],
  },
  {
    id: 'supply-chain', code: '05', name: 'Supply Chain & Logistics',
    category: 'Operations & Supply', dark: true, accent: '#F59E0B', thumb: 'gauge-bar',
    gaugeLabel: 'On-time fulfillment',
    amount: /freight|shipping|cost|lead.?time|qty|units|quantity|value|total/i, amountLabel: 'Volume',
    group: /warehouse|carrier|route|supplier|region|hub/i, share: /category|product|mode|status/i,
    description: 'Carrier performance, warehouse capacity, and fulfillment',
    layout: [w('kpis'), w('bar', 3), w('trend', 3), w('gauge', 2), w('status', 2), w('ranking', 2), w('table')],
  },
  {
    id: 'customer-support', code: '06', name: 'Customer Support & CSAT',
    category: 'People & Public', dark: false, accent: '#0D9488', thumb: 'gauge-bar',
    gaugeLabel: 'Resolution & CSAT',
    amount: /csat|score|rating|tickets|volume|response|hours|amount|total/i, amountLabel: 'Tickets',
    group: /agent|team|assignee|queue|region/i, share: /category|priority|channel|issue|type/i,
    description: 'CSAT gauge, ticket trends, and agent leaderboard',
    layout: [w('kpis'), w('gauge', 2), w('trend', 4), w('ranking', 3), w('status', 3), w('table')],
  },
  {
    id: 'hr-ops', code: '07', name: 'HR & Workforce Analytics',
    category: 'People & Public', dark: false, accent: '#3B82F6', thumb: 'bar-donut',
    amount: /salary|compensation|ctc|payroll|budget|revenue/i, amountLabel: 'Payroll',
    group: /department|team|location|region/i, share: /role|designation|type|gender|category/i,
    description: 'Headcount, diversity mix, hiring funnel, and status',
    layout: [w('kpis'), w('bar', 2), w('donut', 2), w('funnel', 2), w('status', 3), w('ranking', 3), w('table')],
  },
  {
    id: 'healthcare-ops', code: '08', name: 'Healthcare & Hospital Operations',
    category: 'Operations & Supply', dark: false, accent: '#0284C7', thumb: 'bar-donut',
    amount: /patients|admissions|visits|occupancy|billing|cost|amount|total/i, amountLabel: 'Patients',
    group: /ward|department|hospital|clinic|physician|region/i, share: /specialty|diagnosis|type|category/i,
    description: 'Occupancy, patient flow, and department outcomes',
    layout: [w('kpis'), w('bar', 3), w('trend', 3), w('status', 2), w('insights', 4), w('table')],
  },
  {
    id: 'website-traffic', code: '09', name: 'Website & Traffic Analytics',
    category: 'Growth & Marketing', dark: true, accent: '#38BDF8', thumb: 'trend-funnel',
    amount: /sessions|visits|users|views|bounce|clicks|revenue|total/i, amountLabel: 'Sessions',
    group: /source|channel|page|country|region|medium/i, share: /device|browser|country|category|type/i,
    description: 'Live sessions trend, top sources, and conversion funnel',
    layout: [w('kpis'), w('trend', 4), w('ranking', 2), w('donut', 3), w('funnel', 3), w('table')],
  },
  {
    id: 'cloud-devops', code: '10', name: 'Cloud Infrastructure & DevOps',
    category: 'Tech & Security', dark: true, accent: '#10B981', thumb: 'matrix-trend',
    gaugeLabel: 'Uptime SLA',
    amount: /cost|spend|latency|cpu|memory|requests|errors|uptime|total/i, amountLabel: 'Usage',
    group: /service|cluster|region|env|environment|host|instance/i, share: /provider|type|severity|team|tier/i,
    description: 'Uptime SLA, service latency matrix, and error status',
    layout: [w('kpis'), w('trend', 4), w('gauge', 2), w('matrix', 4), w('status', 2), w('table')],
  },
  {
    id: 'social-sentiment', code: '11', name: 'Social Media & Sentiment',
    category: 'Growth & Marketing', dark: false, accent: '#F97316', thumb: 'gauge-bar',
    gaugeLabel: 'Positive sentiment',
    amount: /mentions|engagement|likes|shares|reach|impressions|score|total/i, amountLabel: 'Engagement',
    group: /platform|channel|network|campaign|author|region/i, share: /sentiment|topic|format|type|category/i,
    description: 'Sentiment gauge, brand mentions, and top channels',
    layout: [w('kpis'), w('gauge', 2), w('bar', 4), w('trend', 3), w('ranking', 3), w('table')],
  },
  {
    id: 'saas-metrics', code: '12', name: 'SaaS Product & User Retention',
    category: 'Growth & Marketing', dark: false, accent: '#6366F1', thumb: 'matrix-trend',
    amount: /mrr|arr|revenue|users|seats|amount|total/i, amountLabel: 'MRR',
    group: /plan|tier|cohort|region|segment/i, share: /segment|industry|plan|feature|category/i,
    description: 'Retention matrix, MRR trend, and feature adoption',
    layout: [w('kpis'), w('matrix', 4), w('trend', 2), w('bar', 3), w('donut', 3), w('table')],
  },
  {
    id: 'iot-manufacturing', code: '13', name: 'IoT & Manufacturing OEE',
    category: 'Operations & Supply', dark: true, accent: '#14B8A6', thumb: 'trend-gauge',
    gaugeLabel: 'Overall OEE',
    amount: /output|units|oee|yield|downtime|energy|defect|qty|total/i, amountLabel: 'Output',
    group: /line|machine|plant|shift|factory|sensor|site/i, share: /product|shift|defect|type|status/i,
    description: 'OEE gauge, line rankings, status, and output waveform',
    layout: [w('kpis'), w('gauge', 2), w('ranking', 2), w('status', 2), w('trend', 6), w('table')],
  },
  {
    id: 'esg-sustainability', code: '14', name: 'ESG & Energy Sustainability',
    category: 'Operations & Supply', dark: false, accent: '#16A34A', thumb: 'trend-gauge',
    gaugeLabel: 'Compliance score',
    amount: /emission|co2|carbon|energy|kwh|water|waste|score|total/i, amountLabel: 'Impact',
    group: /site|facility|region|department|building|country/i, share: /source|scope|energy|category|type/i,
    description: 'Carbon reduction trend, compliance gauge, and energy mix',
    layout: [w('kpis'), w('trend', 4), w('gauge', 2), w('bar', 3), w('donut', 3), w('table')],
  },
  {
    id: 'retail-store', code: '15', name: 'Retail Store Performance',
    category: 'Revenue & Finance', dark: false, accent: '#4F46E5', thumb: 'matrix-trend',
    amount: /sales|revenue|basket|footfall|traffic|amount|total/i, amountLabel: 'Sales',
    group: /store|branch|location|region|city|district/i, share: /category|department|product|channel/i,
    description: 'Store comparison, category matrix, and traffic trend',
    layout: [w('kpis'), w('bar', 3), w('ranking', 3), w('matrix', 4), w('trend', 2), w('table')],
  },
  {
    id: 'cyber-security', code: '16', name: 'Cyber Security & Threat Analytics',
    category: 'Tech & Security', dark: true, accent: '#EF4444', thumb: 'donut-status',
    amount: /threats|alerts|incidents|events|attacks|score|count|total/i, amountLabel: 'Alerts',
    group: /source|vector|host|ip|asset|system|region/i, share: /severity|threat|type|category|status/i,
    description: 'Threat severity ring, incident trends, and risk status',
    layout: [w('kpis'), w('donut', 2), w('trend', 4), w('status', 3), w('ranking', 3), w('table')],
  },
  {
    id: 'real-estate', code: '17', name: 'Real Estate & Property Portfolio',
    category: 'Revenue & Finance', dark: false, accent: '#0F766E', thumb: 'trend-gauge',
    amount: /rent|yield|value|revenue|noi|lease|occupancy|amount|total/i, amountLabel: 'Rent',
    group: /property|building|city|market|region|portfolio/i, share: /type|class|unit|category|status/i,
    description: 'Rent trends, portfolio mix, and lease renewal status',
    layout: [w('kpis'), w('trend', 4), w('donut', 2), w('ranking', 3), w('status', 3), w('table')],
  },
  {
    id: 'mobile-app', code: '18', name: 'Mobile App Analytics',
    category: 'Tech & Security', dark: false, accent: '#6366F1', thumb: 'gauge-bar',
    gaugeLabel: 'Crash-free sessions',
    amount: /dau|mau|installs|sessions|downloads|revenue|crashes|total/i, amountLabel: 'Sessions',
    group: /version|screen|country|region|campaign|feature/i, share: /platform|os|device|type|category/i,
    description: 'Platform usage, crash-free gauge, and install funnel',
    layout: [w('kpis'), w('bar', 4), w('gauge', 2), w('trend', 3), w('funnel', 3), w('table')],
  },
  {
    id: 'fraud-risk', code: '19', name: 'Fraud Detection & Risk Analytics',
    category: 'Tech & Security', dark: true, accent: '#F97316', thumb: 'donut-status',
    amount: /loss|fraud|risk|amount|exposure|flagged|score|total/i, amountLabel: 'Flagged',
    group: /merchant|account|country|region|rule|channel/i, share: /type|severity|tier|category|status/i,
    description: 'Flagged anomalies, risk trend, and investigation insights',
    layout: [w('kpis'), w('ranking', 3), w('trend', 3), w('status', 2), w('insights', 4), w('table')],
  },
  {
    id: 'education-success', code: '20', name: 'Education & Student Success',
    category: 'People & Public', dark: false, accent: '#2563EB', thumb: 'trend-gauge',
    gaugeLabel: 'Completion & pass rate',
    amount: /gpa|score|grade|enrollment|students|attendance|tuition|total/i, amountLabel: 'Students',
    group: /course|department|program|campus|cohort|instructor/i, share: /major|grade|level|type|category/i,
    description: 'Enrollment trends, pass rate gauge, and course rankings',
    layout: [w('kpis'), w('trend', 4), w('gauge', 2), w('bar', 3), w('ranking', 3), w('table')],
  },
];

export { base };
