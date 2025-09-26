import { useMemo } from "react";
import { useDashboardStore } from "./use-dashboard-store";
import {
  calculateCumulative,
  calculateWeekOverWeek,
  Category,
} from "@/lib/data";
import { useFilterBrands } from "./useFilterBrands";
type dataPointTypes = {
  label: string;
  data: (number | null)[];
  borderColor: string;
  backgroundColor: string;
}[];
export const useChartData = () => {
  const { selectedCategory, viewMode, dateRange } = useDashboardStore();
  const filteredBrands = useFilterBrands();
  //colors for categories
  const colors = [
    "#000000", // black
    "#E6194B", // red
    "#3CB44B", // green
    "#0082C8", // blue
    "#F58231", // orange
    "#911EB4", // purple
    "#46F0F0", // cyan
    "#F032E6", // magenta
    "#D2F53C", // lime
    "#FABEBE", // pink
    "#008080", // teal
    "#E6BEFF", // lavender
    "#AA6E28", // brown
    "#FFFAC8", // beige
    "#800000", // maroon
    "#808000", // olive
  ];
  // Prepare chart data into categories
  const formatCategoryIntoDataPoints = (category: Category) => {
    //turn  no data values into zero and return it within date range
    let sales = category.sales
      .slice(dateRange[0], dateRange[1] + 1)
      .map((sale) => sale || 0);
    // randomize color selections
    const color = Math.ceil(Math.random() * colors.length - 1);
    // Apply view mode transformations
    if (viewMode === "cumulative") {
      sales = calculateCumulative(sales);
    } else if (viewMode === "week-over-week") {
      sales = calculateWeekOverWeek(sales);
    }
    return {
      label: category.name,
      data: sales,
      borderColor: colors[color],
      backgroundColor: colors[color],
    };
  };
  const chartData = useMemo(
    () =>
      filteredBrands.reduce<dataPointTypes>((acc, { categories }) => {
        // if category is selected use that else return all data points
        const category = selectedCategory
          ? categories.filter((cat) => cat.name === selectedCategory)
          : categories;
        category.forEach((cat) => {
          acc.push(formatCategoryIntoDataPoints(cat));
        });
        return acc;
      }, []),
    [filteredBrands, selectedCategory, viewMode, dateRange],
  );
  return chartData;
};
