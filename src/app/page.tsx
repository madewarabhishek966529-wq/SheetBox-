'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Dropzone from '@/components/upload/Dropzone';
import DataPreview from '@/components/upload/DataPreview';
import { parseFile } from '@/lib/parser';
import { useSheetboxStore } from '@/store/useSheetboxStore';
import type { Dataset } from '@/types/sheetbox';

export default function Home() {
  const router = useRouter();
  const load = useSheetboxStore((s) => s.load);
  const [preview, setPreview] = useState<Dataset | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const open = (d: Dataset) => { load(d); router.push('/workspace'); };

  async function read(get: () => Promise<File>, direct = false) {
    setBusy(true); setError(''); setPreview(null);
    try {
      const data = await parseFile(await get());
      if (direct) open(data); else setPreview(data);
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
    <main className="mx-auto max-w-3xl space-y-5 px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Sheetbox</h1>
      <p className="text-lg text-slate-600 dark:text-slate-400">Drop in a spreadsheet and get a dashboard you can filter and export.</p>
      <Dropzone busy={busy} onFile={(f) => read(async () => f)} />
      <button disabled={busy} onClick={() => read(demo, true)} className="field font-semibold">Try demo data</button>
      {error && <p role="alert" className="text-red-600">{error}</p>}
      {preview && <DataPreview data={preview} onOpen={() => open(preview)} />}
    </main>
  );
}
