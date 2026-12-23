import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { detectDomain, detectSchema } from './schemaDetector';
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

export async function parseFile(file: File): Promise<Dataset> {
  if (file.size > 10 * 1024 * 1024) throw new Error('File is over 10 MB. Split it and upload a smaller part.');
  const ext = file.name.split('.').pop()?.toLowerCase();
  let raw: Record<string, unknown>[];
  if (ext === 'csv') {
    raw = Papa.parse<Record<string, unknown>>(await file.text(), { header: true, skipEmptyLines: 'greedy' }).data;
  } else if (ext === 'json') {
    let json;
    try { json = JSON.parse(await file.text()); } catch { throw new Error('This JSON file is not valid.'); }
    const list = Array.isArray(json) ? json : Object.values(json ?? {}).find(Array.isArray);
    raw = ((list as unknown[]) ?? []).filter((r): r is Record<string, unknown> => !!r && typeof r === 'object' && !Array.isArray(r));
  } else if (ext === 'xlsx' || ext === 'xls') {
    const wb = XLSX.read(await file.arrayBuffer(), { cellDates: true });
    raw = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: '' });
  } else throw new Error('Use a .xlsx, .xls, .csv or .json file.');
  if (!raw.length) throw new Error('No data rows found. The first row must hold column names.');
  const headers = Array.from(new Set(raw.flatMap((r) => Object.keys(r)))).filter((h) => h !== '__parsed_extra');
  const rows: Row[] = raw.map((r) => Object.fromEntries(headers.map((h) => [h, cell(r[h])])));
  return { fileName: file.name, rows, columns: detectSchema(rows), domain: detectDomain(headers) };
}
