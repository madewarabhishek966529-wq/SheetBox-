import type { TemplateId } from '@/types/sheetbox';

export interface Template {
  id: TemplateId; name: string; amount: RegExp; amountLabel: string; group: RegExp; share: RegExp;
}
export const templates: Template[] = [
  { id: 'sales-overview', name: 'Executive Sales Overview', amount: /revenue|sales$|amount|total/i, amountLabel: 'Revenue', group: /region|country|city|zone/i, share: /category|product/i },
  { id: 'ecommerce-retail', name: 'E-commerce Retail', amount: /gmv|revenue|order.?value|amount|total/i, amountLabel: 'GMV', group: /region|channel|country|city/i, share: /category|product/i },
  { id: 'saas-metrics', name: 'SaaS Metrics', amount: /mrr|revenue|amount/i, amountLabel: 'MRR', group: /plan|tier|region|segment/i, share: /segment|industry|plan|category/i },
  { id: 'hr-ops', name: 'HR Operations', amount: /salary|compensation|ctc|payroll|budget|revenue/i, amountLabel: 'Payroll', group: /department|team|location|region/i, share: /role|designation|type|gender|category/i },
];
