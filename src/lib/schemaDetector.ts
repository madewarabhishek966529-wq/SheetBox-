import type { Column, ColumnType, Domain, Row, TemplateId } from '@/types/sheetbox';

export const toNumber = (v: unknown) => {
  if (typeof v === 'number') return v;
  const s = String(v ?? '')
    .replace(/â‚¹|₹|\$|€|£|¥|\b(rs\.?|inr|usd|eur|gbp)(?![a-z])|\/-|[,%\s]/gi, '')
    .replace(/^\((.*)\)$/, '-$1');
  return s === '' ? NaN : Number(s);
};
const DATEISH = /^\d{4}[-/]\d{1,2}[-/]\d{1,2}|^\d{1,2}[-/ ](\d{1,2}|[A-Za-z]{3,})[-/ ]\d{2,4}$/;
const MONEY = /revenue|profit|price|salary|amount|cost|mrr|gmv|payroll|budget|sales$|total|compensation|ctc|rent|ebitda|spend/i;

export function detectSchema(rows: Row[]): Column[] {
  const n = rows.length;
  if (!n) return [];
  const step = Math.max(1, Math.floor(n / 250));
  return Object.keys(rows[0] ?? {}).map((name) => {
    const vals: string[] = [];
    for (let i = 0; i < n; i += step) {
      const s = String(rows[i][name] ?? '').trim();
      if (s) vals.push(s);
    }
    const most = (test: (v: string) => boolean) => vals.length > 0 && vals.filter(test).length / vals.length >= 0.9;
    let type: ColumnType = 'text';
    if (most((v) => DATEISH.test(v) && !isNaN(Date.parse(v)))) {
      type = 'date';
    } else if (most((v) => !isNaN(toNumber(v))) && !/\bid\b|_id$|phone|zip|pin ?code/i.test(name)) {
      type = MONEY.test(name) || vals.some((v) => /[₹$€£¥]|\b(rs|inr|usd)\b/i.test(v)) ? 'currency' : 'number';
    } else {
      const unique = new Set<string>();
      for (let i = 0; i < n; i++) {
        const s = String(rows[i][name] ?? '').trim();
        if (s) {
          unique.add(s);
          if (unique.size > 25) break;
        }
      }
      if (unique.size > 0 && unique.size <= 25 && unique.size <= Math.max(3, n * 0.6)) type = 'category';
    }
    return { name, type };
  });
}

export function detectDomain(headers: string[]): Domain {
  const h = headers.join(' ').toLowerCase();
  if (/fraud|chargeback|anomaly|flagged|risk.?score/.test(h)) return 'fraud';
  if (/threat|cve|severity|malware|intrusion|firewall|alert/.test(h)) return 'security';
  if (/oee|machine|plant|downtime|defect|sensor|factory/.test(h)) return 'iot';
  if (/emission|co2|carbon|kwh|renewable|esg|waste/.test(h)) return 'esg';
  if (/patient|ward|hospital|admission|diagnosis|clinic/.test(h)) return 'healthcare';
  if (/student|gpa|course|enrollment|attendance|graduation/.test(h)) return 'education';
  if (/latency|uptime|cluster|cpu|devops|deployment|pod/.test(h)) return 'devops';
  if (/sentiment|mention|hashtag|follower|retweet/.test(h)) return 'social';
  if (/ticket|csat|sla|resolution|first.?response/.test(h)) return 'support';
  if (/warehouse|carrier|freight|lead.?time|shipment|logistics/.test(h)) return 'logistics';
  if (/property|lease|tenant|occupancy|rental|noi/.test(h)) return 'realestate';
  if (/campaign|cpa|roas|cpc|impression|ad.?spend/.test(h)) return 'marketing';
  if (/ebitda|cash.?flow|ledger|balance|opex|capex/.test(h)) return 'finance';
  if (/session|bounce|pageview|referrer|traffic/.test(h)) return 'web';
  if (/dau|mau|crash|install|android|ios|app.?version/.test(h)) return 'mobile';
  if (/employee|salary|department|hire|designation/.test(h)) return 'hr';
  if (/mrr|subscription|plan\b|churn|account/.test(h)) return 'saas';
  if (/store|branch|footfall|basket/.test(h)) return 'retail';
  if (/gmv|sku|cart|shipping|fulfil/.test(h)) return 'ecommerce';
  if (/revenue|sales|profit|order|region/.test(h)) return 'sales';
  return 'general';
}

export const templateForDomain: Record<Domain, TemplateId> = {
  sales: 'sales-overview',
  marketing: 'marketing-roi',
  finance: 'corporate-finance',
  ecommerce: 'ecommerce-retail',
  logistics: 'supply-chain',
  support: 'customer-support',
  hr: 'hr-ops',
  healthcare: 'healthcare-ops',
  web: 'website-traffic',
  devops: 'cloud-devops',
  social: 'social-sentiment',
  saas: 'saas-metrics',
  iot: 'iot-manufacturing',
  esg: 'esg-sustainability',
  retail: 'retail-store',
  security: 'cyber-security',
  realestate: 'real-estate',
  mobile: 'mobile-app',
  fraud: 'fraud-risk',
  education: 'education-success',
  general: 'sales-overview',
};
