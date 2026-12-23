import type { Column, ColumnType, Domain, Row, TemplateId } from '@/types/sheetbox';

export const toNumber = (v: unknown) => {
  if (typeof v === 'number') return v;
  const s = String(v ?? '')
    .replace(/â‚¹|₹|\$|€|£|¥|\b(rs\.?|inr|usd|eur|gbp)(?![a-z])|\/-|[,%\s]/gi, '')
    .replace(/^\((.*)\)$/, '-$1');
  return s === '' ? NaN : Number(s);
};
const DATEISH = /^\d{4}[-/]\d{1,2}[-/]\d{1,2}|^\d{1,2}[-/ ](\d{1,2}|[A-Za-z]{3,})[-/ ]\d{2,4}$/;
const MONEY = /revenue|profit|price|salary|amount|cost|mrr|gmv|payroll|budget|sales$|total|compensation|ctc/i;

export function detectSchema(rows: Row[]): Column[] {
  return Object.keys(rows[0] ?? {}).map((name) => {
    const vals = rows.map((r) => String(r[name] ?? '').trim()).filter(Boolean);
    const most = (test: (v: string) => boolean) => vals.length > 0 && vals.filter(test).length / vals.length >= 0.9;
    const unique = new Set(vals).size;
    let type: ColumnType = 'text';
    if (most((v) => DATEISH.test(v) && !isNaN(Date.parse(v)))) type = 'date';
    else if (most((v) => !isNaN(toNumber(v))) && !/\bid\b|_id$|phone|zip|pin ?code/i.test(name))
      type = MONEY.test(name) || vals.some((v) => /[₹$€£¥]|\b(rs|inr|usd)\b/i.test(v)) ? 'currency' : 'number';
    else if (unique > 0 && unique <= 25 && unique <= Math.max(3, rows.length * 0.6)) type = 'category';
    return { name, type };
  });
}

export function detectDomain(headers: string[]): Domain {
  const h = headers.join(' ').toLowerCase();
  if (/employee|salary|department|hire|designation/.test(h)) return 'hr';
  if (/mrr|subscription|plan\b|churn|account/.test(h)) return 'saas';
  if (/gmv|sku|cart|shipping|fulfil/.test(h)) return 'ecommerce';
  if (/revenue|sales|profit|order|region/.test(h)) return 'sales';
  return 'general';
}

export const templateForDomain: Record<Domain, TemplateId> = {
  sales: 'sales-overview', general: 'sales-overview', ecommerce: 'ecommerce-retail', saas: 'saas-metrics', hr: 'hr-ops',
};
