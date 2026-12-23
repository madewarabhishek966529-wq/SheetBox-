'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import BrandMark from '@/components/BrandMark';
import Dropzone from '@/components/upload/Dropzone';
import DataPreview from '@/components/upload/DataPreview';
import { parseFile } from '@/lib/parser';
import { useSheetboxStore } from '@/store/useSheetboxStore';
import type { Dataset, TemplateId } from '@/types/sheetbox';

const PRESETS: { id: TemplateId; label: string; preview: React.ReactNode }[] = [
  {
    id: 'sales-overview',
    label: 'Executive Sales Overview',
    preview: (
      <>
        <div className="flex items-center gap-1">
          <div className="h-2.5 w-10 rounded-sm bg-[#1E293B] dark:bg-[#D8E3FB]" />
          <div className="h-2.5 w-8 rounded-sm bg-[#0D9488]" />
          <div className="h-2.5 w-8 rounded-sm bg-slate-200 dark:bg-slate-700" />
        </div>
        <svg viewBox="0 0 180 48" className="h-12 w-full" aria-hidden="true">
          <rect x="4" y="20" width="12" height="24" rx="2" className="fill-[#1E293B] dark:fill-[#D8E3FB]" />
          <rect x="19" y="28" width="12" height="16" rx="2" fill="#0D9488" />
          <rect x="44" y="12" width="12" height="32" rx="2" className="fill-[#1E293B] dark:fill-[#D8E3FB]" />
          <rect x="59" y="22" width="12" height="22" rx="2" fill="#0D9488" />
          <rect x="84" y="16" width="12" height="28" rx="2" className="fill-[#1E293B] dark:fill-[#D8E3FB]" />
          <rect x="99" y="26" width="12" height="18" rx="2" fill="#0D9488" />
          <circle cx="150" cy="24" r="16" fill="none" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="6" />
          <circle cx="150" cy="24" r="16" fill="none" stroke="#0D9488" strokeWidth="6" strokeDasharray="60 40" strokeDashoffset="15" />
        </svg>
      </>
    ),
  },
  {
    id: 'ecommerce-retail',
    label: 'E-Commerce & Retail',
    preview: (
      <>
        <div className="flex items-center gap-1">
          <div className="h-2.5 w-12 rounded-sm bg-slate-200 dark:bg-slate-700" />
          <div className="h-2.5 w-10 rounded-sm bg-slate-200 dark:bg-slate-700" />
        </div>
        <svg viewBox="0 0 180 48" className="h-12 w-full" aria-hidden="true">
          <polyline
            points="6,38 38,28 70,32 104,16 138,20 172,8"
            fill="none"
            className="stroke-[#1E293B] dark:stroke-[#D8E3FB]"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="6,42 38,36 70,38 104,28 138,30 172,22"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </>
    ),
  },
  {
    id: 'saas-metrics',
    label: 'SaaS & Subscriptions',
    preview: (
      <>
        <div className="flex items-center gap-1">
          <div className="h-2.5 w-9 rounded-sm bg-slate-200 dark:bg-slate-700" />
          <div className="h-2.5 w-9 rounded-sm bg-slate-200 dark:bg-slate-700" />
          <div className="h-2.5 w-9 rounded-sm bg-slate-200 dark:bg-slate-700" />
        </div>
        <svg viewBox="0 0 180 48" className="h-12 w-full" aria-hidden="true">
          <rect x="6" y="10" width="168" height="7" rx="3.5" className="fill-slate-200 dark:fill-slate-700" />
          <rect x="6" y="10" width="128" height="7" rx="3.5" fill="#0D9488" />
          <rect x="6" y="23" width="168" height="7" rx="3.5" className="fill-slate-200 dark:fill-slate-700" />
          <rect x="6" y="23" width="96" height="7" rx="3.5" className="fill-[#1E293B] dark:fill-[#D8E3FB]" />
          <rect x="6" y="36" width="168" height="7" rx="3.5" className="fill-slate-200 dark:fill-slate-700" />
          <rect x="6" y="36" width="64" height="7" rx="3.5" fill="#F97316" />
        </svg>
      </>
    ),
  },
  {
    id: 'hr-ops',
    label: 'HR & Operations',
    preview: (
      <>
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-14 rounded-sm bg-slate-200 dark:bg-slate-700" />
          <div className="h-2.5 w-6 rounded-sm bg-[#CCFBF1] dark:bg-teal-900" />
        </div>
        <svg viewBox="0 0 180 48" className="h-12 w-full" aria-hidden="true">
          <rect x="6" y="8" width="168" height="1" className="fill-slate-200 dark:fill-slate-700" />
          <rect x="6" y="15" width="44" height="4" rx="2" className="fill-[#1E293B] dark:fill-[#D8E3FB]" />
          <rect x="64" y="15" width="32" height="4" rx="2" fill="#94A3B8" />
          <rect x="142" y="14" width="30" height="6" rx="3" fill="#D1FAE5" />
          <rect x="6" y="27" width="48" height="4" rx="2" className="fill-[#1E293B] dark:fill-[#D8E3FB]" />
          <rect x="64" y="27" width="28" height="4" rx="2" fill="#94A3B8" />
          <rect x="142" y="26" width="30" height="6" rx="3" fill="#FEF3C7" />
          <rect x="6" y="39" width="38" height="4" rx="2" className="fill-[#1E293B] dark:fill-[#D8E3FB]" />
          <rect x="64" y="39" width="36" height="4" rx="2" fill="#94A3B8" />
          <rect x="142" y="38" width="30" height="6" rx="3" fill="#E0F2FE" />
        </svg>
      </>
    ),
  },
];

export default function Home() {
  const router = useRouter();
  const load = useSheetboxStore((s) => s.load);
  const [preview, setPreview] = useState<Dataset | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [pickedTemplate, setPickedTemplate] = useState<TemplateId | null>(null);

  const activeVisual = pickedTemplate ?? 'sales-overview';
  useEffect(() => {
    router.prefetch('/workspace');
  }, [router]);
  const open = (d: Dataset) => {
    load(d, pickedTemplate ?? undefined);
    router.push('/workspace');
  };

  async function read(get: () => Promise<File>, direct = false) {
    setBusy(true);
    setError('');
    setPreview(null);
    try {
      const data = await parseFile(await get());
      if (direct) open(data);
      else setPreview(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not read this file.');
    }
    setBusy(false);
  }

  const demo = async () => {
    const res = await fetch('/samples/sales_2026.csv');
    if (!res.ok) throw new Error('Demo data could not be loaded.');
    return new File([await res.blob()], 'sales_2026.csv');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="w-full border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#1E293B]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="inline-flex items-center gap-2">
            <BrandMark />
            <span className="text-base font-semibold tracking-tight text-[#1E293B] dark:text-slate-100">
              Sheetbox
            </span>
          </div>
          <nav aria-label="Primary navigation">
            <a
              href="#templates"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#1E293B] dark:text-slate-300 dark:hover:text-white"
            >
              Sample Templates
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-8 px-6 py-10">
        <section className="mx-auto flex max-w-2xl flex-col items-center gap-4 pt-2 text-center">
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-[#1E293B] md:text-[40px] md:leading-[48px] dark:text-slate-50">
            Drop a spreadsheet. Get a dashboard.
          </h1>
          <p className="max-w-prose text-base text-slate-600 dark:text-slate-400">
            Upload any .xlsx, .csv, or .json file to automatically generate KPIs, charts, and filters in seconds — right in your browser.
          </p>
        </section>

        <section className="mx-auto w-full max-w-2xl space-y-4">
          <Dropzone busy={busy} onFile={(f) => read(async () => f)} onDemo={() => read(demo, true)} />
          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-[#FEE2E2] px-4 py-2.5 text-sm font-medium text-[#410002] dark:border-red-900 dark:bg-red-950/60 dark:text-red-200"
            >
              {error}
            </p>
          )}
          {preview && <DataPreview data={preview} onOpen={() => open(preview)} />}
        </section>

        <section id="templates" className="w-full space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">
              Choose a starting template
            </h2>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">4 executive presets</span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRESETS.map((p) => {
              const selected = activeVisual === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPickedTemplate(p.id)}
                  className={`flex h-full flex-col gap-4 rounded-xl bg-white p-4 text-left shadow-sm transition-all duration-150 dark:bg-[#1E293B] ${
                    selected
                      ? 'border-2 border-[#0D9488] hover:shadow-md'
                      : 'border border-slate-200 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-500'
                  }`}
                >
                  <div className="flex h-24 w-full flex-col justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] p-2 dark:border-slate-700 dark:bg-[#0F172A]">
                    {p.preview}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#1E293B] dark:text-slate-100">{p.label}</span>
                    {selected && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
