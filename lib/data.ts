// Sample data as provided in the test requirements
export const sampleData = {
  brands: [
    {
      name: "Lifestyle Brand A",
      categories: [
        { name: "Fitness", sales: [120, 150, 180, null, 210] },
        { name: "Recovery", sales: [90, 100, 85, 110, null] },
      ],
    },
    {
      name: "Fashion Brand A",
      categories: [
        { name: "Supplements", sales: [300, 280, 310, 295, 330] },
        { name: "Gear", sales: [50, null, 65, 70, 80] },
      ],
    },
  ],
  dateRange: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
};

// Types for better type safety
export interface Category {
  name: string;
  sales: (number | null)[];
}

export type Brand = {
  name: string;
  categories: Category[];
};

export type DashboardData = {
  brands: Brand[];
  dateRange: string[];
};

// Utility functions for data processing
export const calculateAverage = (sales: (number | null)[]): number => {
  const validSales = sales.filter((sale) => sale !== null);
  if (validSales.length === 0) return 0;
  return validSales.reduce((sum, sale) => sum + sale, 0) / validSales.length;
};

export const calculateCumulative = (sales: number[]): number[] => {
  let cumulative = 0;
  return sales.map((sale) => {
    cumulative += sale;
    return cumulative;
  });
};

export const calculateWeekOverWeek = (sales: number[]): number[] => {
  return sales.map((sale, index) => {
    if (index === 0 || sales[index - 1] === null) return 0;
    return sale - sales[index - 1];
  });
};
