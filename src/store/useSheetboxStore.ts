import { create } from 'zustand';
import { templateForDomain } from '@/lib/schemaDetector';
import type { Dataset, Filters, TemplateId } from '@/types/sheetbox';

const empty: Filters = { values: {}, from: '', to: '', search: '' };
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
  set: (p: Partial<Omit<State, 'set' | 'load' | 'reset'>>) => void;
  reset: () => void;
}
export const useSheetboxStore = create<State>((set) => ({
  data: null,
  activeTemplateId: 'sales-overview',
  filters: empty,
  dark: false,
  accent: '#1E293B',
  title: '',
  logo: '',
  aiInsights: [],
  load: (data, templateId) =>
    set({
      data,
      activeTemplateId: templateId ?? templateForDomain[data.domain],
      filters: empty,
      aiInsights: [],
      title: data.fileName.replace(/\.\w+$/, '').replace(/[_-]+/g, ' '),
    }),
  set: (p) => set(p),
  reset: () => set({ filters: empty }),
}));
