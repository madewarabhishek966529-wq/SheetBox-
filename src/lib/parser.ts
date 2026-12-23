import { detectDomain, detectSchema, toNumber } from './schemaDetector';
import type { Dataset, Row } from '@/types/sheetbox';

const pad = (n: number) => String(n).padStart(2, '0');
const cell = (v: unknown): string | number => {
  if (v instanceof Date) {
    const d = new Date(v.getTime() + 43200000); // round away timezone drift
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }
  if (typeof v === 'number') return v;
  return v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v).trim();
};

type Matrix = unknown[][];
const filled = (v: unknown) => v != null && String(v).trim() !== '';
const isLabel = (v: unknown) => typeof v === 'string' && filled(v) && isNaN(toNumber(v));

// Find the real table: the header block with the most (width x data rows).
// Skips titles, summary boxes and blank space around it.
function findTable(m: Matrix) {
  let best = { score: 0, row: 0, start: 0, end: 0 };
  for (let i = 0; i < Math.min(m.length, 50); i++) {
    const head = m[i] ?? [], next = m[i + 1] ?? [];
    for (let start = 0; start < head.length; start++) {
      if (!isLabel(head[start])) continue;
      let end = start + 1;
      while (isLabel(head[end]) || (!filled(head[end]) && filled(next[end]))) end++;
      if (end - start >= 2) {
        let count = 0, gap = 0;
        for (let j = i + 1; j < m.length && gap < 3; j++) {
          if ((m[j] ?? []).slice(start, end).filter(filled).length >= (end - start) / 2) { count++; gap = 0; } else gap++;
        }
        const score = count * (end - start);
        if (score > best.score) best = { score, row: i, start, end };
      }
      start = end - 1;
    }
  }
  return best;
}

function toRecords(m: Matrix): Record<string, unknown>[] {
  const { score, row, start, end } = findTable(m);
  if (!score) return [];
  const seen: Record<string, number> = {};
  const names = Array.from({ length: end - start }, (_, i) => {
    const n = String(m[row][start + i] ?? '').trim() || `Column ${i + 1}`;
    seen[n] = (seen[n] ?? 0) + 1;
    return seen[n] > 1 ? `${n} ${seen[n]}` : n;
  });
  return m.slice(row + 1)
    .map((r) => (r ?? []).slice(start, end))
    .filter((r) => r.filter(filled).length >= 2 && !r.some((v) => /^(grand |sub ?)?total:?$/i.test(String(v).trim())))
    .map((r) => Object.fromEntries(names.map((n, i) => [n, r[i] ?? ''])));
}

// Excel often saves CSV as Windows-1252, not UTF-8
async function readText(file: File) {
  const buf = await file.arrayBuffer();
  try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); }
  catch { return new TextDecoder('windows-1252').decode(buf); }
}

export async function parseFile(file: File): Promise<Dataset> {
  if (file.size > 10 * 1024 * 1024) throw new Error('File is over 10 MB. Split it and upload a smaller part.');
  const ext = file.name.split('.').pop()?.toLowerCase();
  let raw: Record<string, unknown>[];
  if (ext === 'csv') {
    const { default: Papa } = await import('papaparse');
    raw = toRecords(Papa.parse<string[]>(await readText(file)).data);
  } else if (ext === 'json') {
    let json;
    try { json = JSON.parse(await file.text()); } catch { throw new Error('This JSON file is not valid.'); }
    const list = Array.isArray(json) ? json : Object.values(json ?? {}).find(Array.isArray);
    raw = ((list as unknown[]) ?? []).filter((r): r is Record<string, unknown> => !!r && typeof r === 'object' && !Array.isArray(r));
  } else if (ext === 'xlsx' || ext === 'xls') {
    const XLSX = await import('xlsx');
    const wb = XLSX.read(await file.arrayBuffer(), { cellDates: true });
    // Use the sheet with the biggest table, not just the first one
    const sheets = wb.SheetNames.map((n) => XLSX.utils.sheet_to_json<unknown[]>(wb.Sheets[n], { header: 1, defval: '' }));
    raw = toRecords(sheets.sort((a, b) => findTable(b).score - findTable(a).score)[0] ?? []);
  } else throw new Error('Use a .xlsx, .xls, .csv or .json file.');
  if (!raw.length) throw new Error('No table found. Add a row of column names above the data.');
  const headers = Array.from(new Set(raw.flatMap((r) => Object.keys(r)))).filter((h) => h !== '__parsed_extra');
  const rows: Row[] = raw.map((r) => Object.fromEntries(headers.map((h) => [h, cell(r[h])])));
  return { fileName: file.name, rows, columns: detectSchema(rows), domain: detectDomain(headers) };
}
