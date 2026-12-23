'use client';
import { templates } from '@/lib/templates';
import { useSheetboxStore } from '@/store/useSheetboxStore';

const SPAN = { 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4', 6: 'col-span-6' };

export default function TemplatePicker() {
  const { activeTemplateId, set } = useSheetboxStore();
  return (
    <div className="max-h-[28rem] space-y-2 overflow-y-auto p-1">
      <h2 className="font-semibold">Template</h2>
      {templates.map((t) => (
        <button key={t.id} aria-pressed={t.id === activeTemplateId} onClick={() => set({ activeTemplateId: t.id })}
          title={t.description}
          className={`block w-full rounded-md border p-2 text-left text-sm ${t.id === activeTemplateId ? 'border-accent ring-1 ring-accent' : 'border-slate-200 dark:border-slate-700'}`}>
          <span aria-hidden className="mb-1 grid grid-cols-6 gap-0.5">
            {t.layout.map((w) => <span key={w.kind} className={`rounded-sm ${SPAN[w.span]} ${w.kind === 'kpis' ? 'h-1.5 bg-accent' : w.kind === 'table' ? 'h-2 bg-slate-300 dark:bg-slate-700' : 'h-4 bg-slate-200 dark:bg-slate-800'}`} />)}
          </span>
          <span className="font-medium">{t.name}</span>
          <span className="block text-xs text-slate-500">{t.description}</span>
        </button>
      ))}
    </div>
  );
}
