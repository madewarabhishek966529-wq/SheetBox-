'use client';
import { useState } from 'react';
import { CheckCircle2, Search } from 'lucide-react';
import TemplateThumb from '@/components/TemplateThumb';
import { TEMPLATE_CATEGORIES, templates } from '@/lib/templates';
import { useSheetboxStore } from '@/store/useSheetboxStore';
import type { TemplateCategory } from '@/types/sheetbox';

export default function TemplatePicker() {
  const { activeTemplateId, selectTemplate } = useSheetboxStore();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | TemplateCategory>('All');

  const q = query.trim().toLowerCase();
  const list = templates.filter(
    (t) =>
      (category === 'All' || t.category === category) &&
      (!q || t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.code.includes(q)),
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-slate-500 dark:text-slate-400">
          Templates
        </h3>
        <span className="text-[11px] text-slate-400 dark:text-slate-500">{list.length} of {templates.length}</span>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 20 templates…"
          aria-label="Search templates"
          className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-1.5 pl-8 pr-2.5 text-xs text-[#1E293B] placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-none dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100"
        />
      </div>

      <div className="flex flex-wrap gap-1">
        {(['All', ...TEMPLATE_CATEGORIES] as const).map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors ${
                active
                  ? 'bg-[#1E293B] text-white dark:bg-[#D8E3FB] dark:text-[#111C2D]'
                  : 'border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {cat === 'All' ? 'All' : cat.split(' ')[0]}
            </button>
          );
        })}
      </div>

      <div className="space-y-2">
        {list.map((t) => {
          const active = t.id === activeTemplateId;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => selectTemplate(t.id)}
              title={t.description}
              className={`block w-full rounded-xl p-2.5 text-left transition-all duration-150 ${
                active
                  ? 'border-2 border-[#0D9488] bg-[#CCFBF1]/20 dark:bg-teal-950/30'
                  : 'border border-slate-200 bg-white hover:border-slate-400 dark:border-slate-700 dark:bg-[#0F172A]/40 dark:hover:border-slate-500'
              }`}
            >
              <TemplateThumb dark={t.dark} accent={t.accent} thumb={t.thumb} />
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-1.5">
                  <span className="font-mono text-[10px] text-slate-400">{t.code}</span>
                  <span className="truncate text-xs font-semibold text-[#1E293B] dark:text-slate-100">{t.name}</span>
                </span>
                {active && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" aria-hidden="true" />}
              </div>
              <span className="mt-0.5 block text-[11px] text-slate-500 dark:text-slate-400">{t.description}</span>
            </button>
          );
        })}
        {!list.length && (
          <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">No matching templates.</p>
        )}
      </div>
    </div>
  );
}
