"use client";
import { useDashboardStore } from "@/hooks/use-dashboard-store";
import { SalesChart } from "@/components/sales-chart";
import { useEffect, useMemo } from "react";

export function ChartSection() {
  //get data from zustand state for chart
  const {
    data,
    selectedBrand,
    setSelectedBrand,
    setSelectedCategory,
    setViewMode,
    viewMode,
    dateRange,
    setDateRange,
  } = useDashboardStore();

  //memorize the brand because it does not change after initial render in this scenario
  const brands = useMemo(() => data.brands.map((brand) => brand.name), []);
  // use useMemo because this is an expensive operation and should only be called when selectedBrand or Brands changes
  const categories = useMemo(
    () =>
      selectedBrand
        ? data.brands
            .find((b) => b.name === selectedBrand)
            ?.categories.map((c) => c.name) || []
        : [],
    [selectedBrand, data.brands],
  );

  console.log("I was called");
  return (
    <div>
      {/* Introduced "All" since that is not in the primary data and offer user a quicker way of changing brand and categories */}
      <div>Sales Analytics</div>
      <div className="flex flex-wrap gap-4 items-center">
        <select
          value={selectedBrand || "All"}
          onChange={(e) => {
            let val: string | null = e.target.value;
            if (val === "All") val = null;
            setSelectedBrand(val || null);
          }}
        >
          {["All", ...brands].map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
        {selectedBrand && (
          <select
            onChange={(e) => {
              let val: string | null = e.target.value;
              if (val === "All") val = null;
              setSelectedCategory(val || null);
            }}
          >
            {["All", ...categories].map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        )}

        <label className="flex gap-2" htmlFor="from">
          From:
          <select
            id="from"
            value={dateRange[0]}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (val >= dateRange[1]) {
                setDateRange([val, val + 1]);
              } else {
                setDateRange([val, dateRange[1]]);
              }
            }}
          >
            {data.dateRange.slice(0, dateRange[1]).map((date, i) => (
              <option key={date} value={i}>
                {date}
              </option>
            ))}
          </select>
        </label>

        <label className="flex gap-2" htmlFor="to">
          To:
          <select
            id="to"
            value={dateRange[1]}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (val <= dateRange[0]) {
                setDateRange([val - 1, val]);
              } else {
                setDateRange([dateRange[0], val]);
              }
            }}
          >
            {data.dateRange.slice(dateRange[0] + 1).map((date, i) => (
              <option key={date} value={i + dateRange[0] + 1}>
                {date}
              </option>
            ))}
          </select>
        </label>

        <div className="flex gap-2 [&_button]:border [&_button]:rounded-sm [&_button]:cursor-pointer [&_button]:p-2 [&_button]:py-1">
          {(["normal", "cumulative", "week-over-week"] as const).map((view) => {
            return (
              <button
                key={view}
                style={{
                  backgroundColor: viewMode === view ? "blue" : "white",
                  color: viewMode === view ? "white" : "black",
                }}
                onClick={() => setViewMode(view)}
              >
                {view}
              </button>
            );
          })}
        </div>
      </div>
      <SalesChart />
    </div>
  );
}
