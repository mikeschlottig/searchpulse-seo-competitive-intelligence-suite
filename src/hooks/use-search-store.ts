import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
interface SearchState {
  currentDomain: string;
  currentKeyword: string;
  recentDomains: string[];
  recentKeywords: string[];
  setDomain: (domain: string) => void;
  setKeyword: (keyword: string) => void;
  addToDomainHistory: (domain: string) => void;
  addToKeywordHistory: (keyword: string) => void;
  clearHistory: () => void;
}
export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      currentDomain: 'google.com',
      currentKeyword: 'marketing',
      recentDomains: [],
      recentKeywords: [],
      setDomain: (domain: string) => set({ currentDomain: domain }),
      setKeyword: (keyword: string) => set({ currentKeyword: keyword }),
      addToDomainHistory: (domain: string) => set((state) => {
        const filtered = state.recentDomains.filter(d => d !== domain);
        return { recentDomains: [domain, ...filtered].slice(0, 5) };
      }),
      addToKeywordHistory: (keyword: string) => set((state) => {
        const filtered = state.recentKeywords.filter(k => k !== keyword);
        return { recentKeywords: [keyword, ...filtered].slice(0, 5) };
      }),
      clearHistory: () => set({ recentDomains: [], recentKeywords: [] }),
    }),
    {
      name: 'search-pulse-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);