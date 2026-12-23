'use client';
import { useState } from 'react';
import { Upload } from 'lucide-react';

export default function Dropzone({ onFile, busy }: { onFile: (f: File) => void; busy: boolean }) {
  const [over, setOver] = useState(false);
  return (
    <label
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); const f = e.dataTransfer.files[0]; if (f) onFile(f); }}
      className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed bg-white p-12 focus-within:border-indigo-700 ${over ? 'border-indigo-700' : 'border-slate-300'} dark:bg-slate-900`}
    >
      <Upload />
      <span className="font-semibold">{busy ? 'Reading file…' : 'Drop a spreadsheet here, or click to choose'}</span>
      <span className="text-sm text-slate-500">.xlsx, .xls, .csv or .json, up to 10 MB. It stays in your browser.</span>
      <input type="file" className="sr-only" accept=".xlsx,.xls,.csv,.json" disabled={busy}
        onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ''; }} />
    </label>
  );
}
