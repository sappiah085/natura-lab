"use client";

import { useDashboardStore } from "@/hooks/use-dashboard-store";

export function DashboardHeader() {
  const { resetFilters } = useDashboardStore();

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Natura Labs Dashboard
        </h1>
        <p className="text-muted-foreground mt-2">
          Interactive sales analytics with AI-powered insights
        </p>
      </div>
      <button
        onClick={resetFilters}
        className="border p-2 cursor-pointer rounded-md bg-gray-500/30"
      >
        Reset Filters
      </button>
    </div>
  );
}
