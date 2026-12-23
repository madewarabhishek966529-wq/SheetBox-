'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import BrandMark from '@/components/BrandMark';
import TemplateThumb from '@/components/TemplateThumb';
import Dropzone from '@/components/upload/Dropzone';
import DataPreview from '@/components/upload/DataPreview';
import { parseFile } from '@/lib/parser';
import { TEMPLATE_CATEGORIES, templates } from '@/lib/templates';
import { useSheetboxStore } from '@/store/useSheetboxStore';
import type { Dataset, TemplateCategory, TemplateId } from '@/types/sheetbox';

export default function Home() {
  const router = useRouter();
  const load = useSheetboxStore((s) => s.load);
  const [preview, setPreview] = useState<Dataset | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [opening, setOpening] = useState(false);
  const [pickedTemplate, setPickedTemplate] = useState<TemplateId | null>(null);
  const [category, setCategory] = useState<'All' | TemplateCategory>('All');

  const activeVisual = pickedTemplate ?? 'sales-overview';
  const visible = category === 'All' ? templates : templates.filter((t) => t.category === category);

  useEffect(() => {
    router.prefetch('/workspace');
  }, [router]);

  const open = (d: Dataset) => {
    setOpening(true);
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
      setOpening(false);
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
              20 Templates
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center gap-10 px-6 py-10">
        <section className="mx-auto flex max-w-2xl flex-col items-center gap-4 pt-2 text-center">
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-[#1E293B] md:text-[40px] md:leading-[48px] dark:text-slate-50">
            Drop a spreadsheet. Get a dashboard.
          </h1>
          <p className="max-w-prose text-base text-slate-600 dark:text-slate-400">
            Upload any .xlsx, .csv, or .json file to automatically generate instant KPIs, interactive charts, and filters — zero waiting, right in your browser.
          </p>
        </section>

        <section className="mx-auto w-full max-w-2xl space-y-4">
          <Dropzone busy={busy || opening} onFile={(f) => read(async () => f)} onDemo={() => read(demo, true)} />
          {opening && (
            <p className="text-center text-sm font-medium text-[#0D9488]">Opening dashboard…</p>
          )}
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

        <section id="templates" className="w-full space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#1E293B] dark:text-slate-100">
                Choose a starting template
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                20 industry-specific analytical dashboards in light and dark themes
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', ...TEMPLATE_CATEGORIES] as const).map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#1E293B] text-white dark:bg-[#D8E3FB] dark:text-[#111C2D]'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat === 'All' ? `All (${templates.length})` : cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {visible.map((t) => {
              const selected = activeVisual === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPickedTemplate(t.id)}
                  className={`flex h-full flex-col gap-3 rounded-xl bg-white p-3.5 text-left shadow-sm transition-all duration-150 dark:bg-[#1E293B] ${
                    selected
                      ? 'border-2 border-[#0D9488] hover:shadow-md'
                      : 'border border-slate-200 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-500'
                  }`}
                >
                  <TemplateThumb dark={t.dark} accent={t.accent} thumb={t.thumb} />
                  <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-medium text-slate-400">{t.code}</span>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                            t.dark
                              ? 'bg-slate-800 text-slate-200'
                              : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {t.dark ? 'Dark' : 'Light'}
                        </span>
                        {selected && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" aria-hidden="true" />}
                      </div>
                    </div>
                    <span className="text-xs font-semibold leading-snug text-[#1E293B] dark:text-slate-100">
                      {t.name}
                    </span>
                    <span className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                      {t.description}
                    </span>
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
