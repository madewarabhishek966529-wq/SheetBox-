'use client';
import { useSheetboxStore } from '@/store/useSheetboxStore';

const SWATCHES = [
  { color: '#1E293B', label: 'Slate Navy' },
  { color: '#0D9488', label: 'Teal' },
  { color: '#0284C7', label: 'Sky' },
  { color: '#4338CA', label: 'Indigo' },
];

export default function ThemePanel() {
  const { dark, accent, title, logo, set } = useSheetboxStore();
  return (
    <div className="space-y-4 text-sm">
      <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-slate-500 dark:text-slate-400">
        Theme &amp; Brand
      </h3>

      <label className="flex cursor-pointer items-center justify-between">
        <span className="text-xs font-medium text-[#1E293B] dark:text-slate-200">Dark mode</span>
        <button
          type="button"
          role="switch"
          aria-checked={dark}
          onClick={() => set({ dark: !dark })}
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
            dark ? 'bg-[#0D9488]' : 'bg-slate-200 dark:bg-slate-700'
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
              dark ? 'translate-x-4' : 'translate-x-1'
            }`}
          />
        </button>
      </label>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#1E293B] dark:text-slate-200">Accent color</span>
          <input
            type="color"
            aria-label="Custom accent color"
            value={accent}
            onChange={(e) => set({ accent: e.target.value })}
            className="h-6 w-8 cursor-pointer rounded border border-slate-200 bg-transparent p-0.5 dark:border-slate-700"
          />
        </div>
        <div className="flex items-center gap-2">
          {SWATCHES.map((s) => {
            const active = accent.toLowerCase() === s.color.toLowerCase();
            return (
              <button
                key={s.color}
                type="button"
                title={s.label}
                aria-label={`Set accent to ${s.label}`}
                aria-pressed={active}
                onClick={() => set({ accent: s.color })}
                className={`h-6 w-6 rounded-full border-2 transition-transform hover:scale-105 ${
                  active ? 'border-[#0D9488] ring-2 ring-[#0D9488]/30' : 'border-white shadow-sm dark:border-slate-700'
                }`}
                style={{ backgroundColor: s.color }}
              />
            );
          })}
        </div>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-medium text-[#1E293B] dark:text-slate-200">Dashboard title</span>
        <input className="field w-full" value={title} onChange={(e) => set({ title: e.target.value })} />
      </label>

      <label className="block space-y-1.5">
        <span className="text-xs font-medium text-[#1E293B] dark:text-slate-200">Company logo</span>
        <input
          type="file"
          accept="image/png,image/jpeg"
          className="block w-full text-xs text-slate-500 file:mr-3 file:rounded-md file:border file:border-slate-200 file:bg-slate-50 file:px-2.5 file:py-1 file:text-xs file:font-medium file:text-[#1E293B] hover:file:bg-slate-100 dark:text-slate-400 dark:file:border-slate-700 dark:file:bg-slate-800 dark:file:text-slate-200"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = () => set({ logo: String(reader.result) });
            reader.readAsDataURL(f);
          }}
        />
      </label>

      {logo && (
        <button
          type="button"
          className="text-xs font-medium text-[#0D9488] underline hover:opacity-80"
          onClick={() => set({ logo: '' })}
        >
          Remove logo
        </button>
      )}
    </div>
  );
}
