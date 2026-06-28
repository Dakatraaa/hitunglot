import { create } from "zustand";

export type KalkulatorTab = "average" | "rights" | "recovery" | "dividen" | "alokasi";

export interface HistoryItem {
  id: string;
  tab: KalkulatorTab;
  label: string;
  result: string;
  time: Date;
}

interface AppStore {
  activeTab: KalkulatorTab;
  setActiveTab: (tab: KalkulatorTab) => void;
  history: HistoryItem[];
  addHistory: (item: Omit<HistoryItem, "id" | "time">) => void;
  clearHistory: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  activeTab: "average",
  setActiveTab: (tab) => set({ activeTab: tab }),
  history: [],
  addHistory: (item) =>
    set((state) => ({
      history: [
        { ...item, id: Math.random().toString(36).slice(2), time: new Date() },
        ...state.history.slice(0, 9),
      ],
    })),
  clearHistory: () => set({ history: [] }),
}));
