'use client';
import { useRef, useState } from 'react';
import { Database, FileUp } from 'lucide-react';

const FORMATS = ['.XLSX', '.XLS', '.CSV', '.JSON'];

export default function Dropzone({
  onFile,
  onDemo,
  busy,
}: {
  onFile: (f: File) => void;
  onDemo: () => void;
  busy: boolean;
}) {
  const [over, setOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const openPicker = () => {
    if (!busy) inputRef.current?.click();
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-disabled={busy}
      onClick={openPicker}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPicker();
        }
      }}
      onDragOver={(e) => {
        e.preventDefault();
        if (!busy) setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const f = e.dataTransfer.files[0];
        if (f && !busy) onFile(f);
      }}
      className={`flex w-full cursor-pointer flex-col items-center gap-5 rounded-xl border-2 border-dashed px-6 py-8 text-center shadow-sm transition-colors duration-150 ${
        over
          ? 'border-[#0D9488] bg-[#F8FAFC] dark:bg-slate-800/70'
          : 'border-slate-200 bg-white hover:border-[#0D9488] dark:border-slate-700 dark:bg-[#1E293B] dark:hover:border-[#0D9488]'
      } ${busy ? 'cursor-wait opacity-75' : ''}`}
    >
      <input
        ref={inputRef}
        type="file"
        className="sr-only"
        accept=".xlsx,.xls,.csv,.json"
        aria-label="Upload spreadsheet file"
        disabled={busy}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = '';
        }}
      />

      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-[#0D9488] dark:border-slate-700 dark:bg-slate-800">
        <FileUp className="h-6 w-6" aria-hidden="true" />
      </div>

      <div className="flex flex-col items-center gap-2.5">
        <h2 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">
          {busy ? 'Reading file…' : 'Click to upload or drag and drop'}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {FORMATS.map((ext) => (
            <span
              key={ext}
              className="rounded-md border border-slate-200 bg-slate-100 px-2 py-1 font-mono text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {ext}
            </span>
          ))}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Up to 10 MB · Parsed privately in your browser
        </p>
      </div>

      <div className="w-full max-w-xs border-t border-slate-200 dark:border-slate-700" />

      <button
        type="button"
        disabled={busy}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onDemo();
        }}
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#1E293B] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
      >
        <Database className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
        Try Sample Sales Data (100 rows)
      </button>
    </div>
  );
}
