'use client';
import { templates } from '@/lib/templates';
import { useSheetboxStore } from '@/store/useSheetboxStore';

export default function TemplatePicker() {
  const { activeTemplateId, set } = useSheetboxStore();
  return (
    <div className="space-y-1">
      <h2 className="font-semibold">Template</h2>
      {templates.map((t) => (
        <button key={t.id} aria-pressed={t.id === activeTemplateId} onClick={() => set({ activeTemplateId: t.id })}
          className={`block w-full rounded-md px-3 py-2 text-left text-sm ${t.id === activeTemplateId ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : ''}`}>{t.name}</button>
      ))}
    </div>
  );
}
