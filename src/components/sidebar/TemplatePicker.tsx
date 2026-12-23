'use client';
import { CheckCircle2 } from 'lucide-react';
import { templates } from '@/lib/templates';
import { useSheetboxStore } from '@/store/useSheetboxStore';

const SPAN = { 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4', 6: 'col-span-6' };

export default function TemplatePicker() {
  const { activeTemplateId, set } = useSheetboxStore();
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-slate-500 dark:text-slate-400">
          Template
        </h3>
        <span className="text-[11px] text-slate-400 dark:text-slate-500">{templates.length} layouts</span>
      </div>
      <div className="space-y-2">
        {templates.map((t) => {
          const active = t.id === activeTemplateId;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => set({ activeTemplateId: t.id })}
              title={t.description}
              className={`block w-full rounded-xl p-2.5 text-left transition-all duration-150 ${
                active
                  ? 'border-2 border-[#0D9488] bg-[#CCFBF1]/25 dark:bg-teal-950/30'
                  : 'border border-slate-200 bg-white hover:border-slate-400 dark:border-slate-700 dark:bg-[#0F172A]/40 dark:hover:border-slate-500'
              }`}
            >
              <span aria-hidden className="mb-2 grid grid-cols-6 gap-0.5">
                {t.layout.map((w) => (
                  <span
                    key={w.kind}
                    className={`rounded-sm ${SPAN[w.span]} ${
                      w.kind === 'kpis'
                        ? 'h-1.5 bg-[#0D9488]'
                        : w.kind === 'table'
                          ? 'h-2 bg-slate-300 dark:bg-slate-600'
                          : 'h-3.5 bg-slate-200 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </span>
              <span className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#1E293B] dark:text-slate-100">{t.name}</span>
                {active && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" aria-hidden="true" />}
              </span>
              <span className="mt-0.5 block text-[11px] text-slate-500 dark:text-slate-400">{t.description}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
