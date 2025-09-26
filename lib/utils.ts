import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const generateMockResponse = (
  query: string,
  setSelectedBrand: (val: string) => void,
  setSelectedCategory: (val: string) => void,
  setViewMode: (val: "normal" | "cumulative" | "week-over-week") => void,
): {
  content: string;
  actions?: string[];

  filterActions?: (() => void)[];
} => {
  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes("brand a") || lowerQuery.includes("lifestyle")) {
    return {
      content:
        "I've filtered the dashboard to show Lifestyle Brand A data. Looking at the trends, I can see that Fitness category shows strong growth from 120 to 210 sales (75% increase), while Recovery category has more volatile performance with some missing data in Week 5.",
      actions: [
        "Show cumulative view",
        "Compare with Fashion Brand A",
        "Analyze missing data patterns",
      ],
      filterActions: [() => setSelectedBrand("Lifestyle Brand A")],
    };
  }

  if (
    lowerQuery.includes("best performing") ||
    lowerQuery.includes("top category")
  ) {
    return {
      content:
        "Based on the data analysis, Supplements is the best performing category with consistent high sales (300, 280, 310, 295, 330) and the highest total of 1,515 units. It shows steady performance with minimal volatility.",
      actions: [
        "Show Supplements data",
        "Compare all categories",
        "View performance metrics",
      ],
      filterActions: [() => setSelectedCategory("Supplements")],
    };
  }

  if (lowerQuery.includes("week over week") || lowerQuery.includes("growth")) {
    return {
      content:
        "I've switched to week-over-week view to show growth patterns. This view highlights periods of acceleration and deceleration in sales, making it easier to identify trends and seasonal patterns.",
      actions: [
        "Switch to cumulative view",
        "Analyze growth rates",
        "Identify peak periods",
      ],
      filterActions: [() => setViewMode("week-over-week")],
    };
  }

  if (lowerQuery.includes("fitness") && lowerQuery.includes("recovery")) {
    return {
      content:
        "Comparing Fitness vs Recovery categories: Fitness shows stronger overall performance with higher peak sales (210 vs 110) and better growth trajectory. Recovery has more data gaps and lower consistency, suggesting potential supply or demand issues.",
      actions: [
        "Filter to Lifestyle Brand A",
        "Show data completeness",
        "Analyze missing data impact",
      ],
    };
  }

  if (lowerQuery.includes("missing data") || lowerQuery.includes("null")) {
    return {
      content:
        "I've identified several data gaps in the dataset: Recovery category is missing Week 5 data, and Gear category is missing Week 2 data. This represents 8.3% missing data overall. These gaps could indicate supply chain issues, reporting problems, or seasonal unavailability.",
      actions: [
        "Show data completeness report",
        "Highlight affected periods",
        "Suggest data collection improvements",
      ],
    };
  }

  // Default response
  return {
    content: `I understand you're asking about "${query}". While I'm a mock AI assistant for this demo, in a real implementation, I would analyze your sales data using advanced ML models and provide actionable insights. I could help with trend analysis, forecasting, anomaly detection and automated reporting.`,
    actions: [
      "Show me Brand A trends",
      "What's the best performing category?",
      "Analyze data completeness",
      "Compare all brands",
    ],
  };
};
