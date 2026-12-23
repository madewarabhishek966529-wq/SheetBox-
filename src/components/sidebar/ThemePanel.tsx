'use client';
import { useSheetboxStore } from '@/store/useSheetboxStore';

export default function ThemePanel() {
  const { dark, accent, title, logo, set } = useSheetboxStore();
  return (
    <div className="space-y-3 text-sm">
      <h2 className="text-base font-semibold">Theme and brand</h2>
      <label className="flex justify-between">Dark mode <input type="checkbox" checked={dark} onChange={(e) => set({ dark: e.target.checked })} /></label>
      <label className="flex justify-between">Accent color <input type="color" value={accent} onChange={(e) => set({ accent: e.target.value })} /></label>
      <label className="block">Dashboard title<input className="field mt-1 w-full" value={title} onChange={(e) => set({ title: e.target.value })} /></label>
      <label className="block">Company logo<input type="file" accept="image/png,image/jpeg" className="mt-1 w-full" onChange={(e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => set({ logo: String(reader.result) });
        reader.readAsDataURL(f);
      }} /></label>
      {logo && <button className="underline" onClick={() => set({ logo: '' })}>Remove logo</button>}
    </div>
  );
}
