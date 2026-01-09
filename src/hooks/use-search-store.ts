import { create } from 'zustand';
interface SearchState {
  currentDomain: string;
  currentKeyword: string;
  setDomain: (domain: string) => void;
  setKeyword: (keyword: string) => void;
}
export const useSearchStore = create<SearchState>((set) => ({
  currentDomain: 'google.com',
  currentKeyword: 'marketing',
  setDomain: (domain: string) => set({ currentDomain: domain }),
  setKeyword: (keyword: string) => set({ currentKeyword: keyword }),
}));