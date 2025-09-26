import { create } from "zustand";
import { sampleData, type DashboardData } from "@/lib/data";

interface DashboardStore {
  data: DashboardData;
  selectedBrand: string | null;
  selectedCategory: string | null;
  viewMode: "normal" | "cumulative" | "week-over-week";
  dateRange: [number, number]; // indices for start and end

  // Actions
  setSelectedBrand: (brand: string | null) => void;
  setSelectedCategory: (category: string | null) => void;
  setViewMode: (mode: "normal" | "cumulative" | "week-over-week") => void;
  setDateRange: (range: [number, number]) => void;
  resetFilters: () => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  data: sampleData,
  selectedBrand: null,
  selectedCategory: null,
  viewMode: "normal",
  dateRange: [0, sampleData.dateRange.length - 1],

  setSelectedBrand: (brand) =>
    set({ selectedBrand: brand, selectedCategory: null }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setDateRange: (range) => set({ dateRange: range }),
  resetFilters: () =>
    set({
      selectedBrand: null,
      selectedCategory: null,
      viewMode: "normal",
      dateRange: [0, sampleData.dateRange.length - 1],
    }),
}));
