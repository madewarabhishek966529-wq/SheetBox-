import { create } from 'zustand';
import { templateForDomain } from '@/lib/schemaDetector';
import { templates } from '@/lib/templates';
import type { Dataset, Filters, TemplateId } from '@/types/sheetbox';

const empty: Filters = { values: {}, from: '', to: '', search: '' };
const findTemplate = (id: TemplateId) => templates.find((t) => t.id === id) ?? templates[0];

interface State {
  data: Dataset | null;
  activeTemplateId: TemplateId;
  filters: Filters;
  dark: boolean;
  accent: string;
  title: string;
  logo: string;
  aiInsights: string[];
  load: (d: Dataset, templateId?: TemplateId) => void;
  selectTemplate: (id: TemplateId) => void;
  set: (p: Partial<Omit<State, 'set' | 'load' | 'selectTemplate' | 'reset'>>) => void;
  reset: () => void;
}
export const useSheetboxStore = create<State>((set) => ({
  data: null,
  activeTemplateId: 'sales-overview',
  filters: empty,
  dark: false,
  accent: '#2563EB',
  title: '',
  logo: '',
  aiInsights: [],
  load: (data, templateId) => {
    const t = findTemplate(templateId ?? templateForDomain[data.domain]);
    set({
      data,
      activeTemplateId: t.id,
      dark: t.dark,
      accent: t.accent,
      filters: empty,
      aiInsights: [],
      title: data.fileName.replace(/\.\w+$/, '').replace(/[_-]+/g, ' '),
    });
  },
  selectTemplate: (id) => {
    const t = findTemplate(id);
    set({ activeTemplateId: t.id, dark: t.dark, accent: t.accent });
  },
  set: (p) => set(p),
  reset: () => set({ filters: empty }),
}));
