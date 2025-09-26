"use client";
import { useDashboardStore } from "@/hooks/use-dashboard-store";
import { useFilterBrands } from "@/hooks/useFilterBrands";
import { calculateAverage } from "@/lib/data";

export function FormulaSection() {
  const { selectedCategory, dateRange } = useDashboardStore();
  // Filter data based on selections
  const filteredBrands = useFilterBrands();
  // Calculate metrics for each brand/category combination
  const metrics = filteredBrands.flatMap((brand) => {
    const categories = selectedCategory
      ? brand.categories.filter((cat) => cat.name === selectedCategory)
      : brand.categories;

    return categories.map((category) => {
      const salesSlice = category.sales.slice(dateRange[0], dateRange[1] + 1);
      const validSales = salesSlice.filter(
        (sale): sale is number => sale !== null,
      );
      const totalSales = validSales.reduce((sum, sale) => sum + sale, 0);
      const weeksWithData = validSales.length;
      const average = calculateAverage(validSales);
      const completeness = ((weeksWithData / salesSlice.length) * 100).toFixed(
        1,
      );

      return {
        brand: brand.name,
        category: category.name,
        totalSales,
        weeksWithData,
        totalWeeks: salesSlice.length,
        average,
        completeness,
      };
    });
  });

  return (
    <div>
      <div className="text-lg  flex flex-col gap-2">
        <div className="font-bold">Formula Analysis</div>
        <p className="text-sm text-muted-foreground ">
          Mathematical breakdown of sales performance metrics
        </p>
      </div>
      <div className="mt-2">
        <div className="space-y-6">
          {metrics.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              No data available for the selected filters
            </div>
          ) : (
            metrics.map((metric, index) => (
              <div
                key={`${metric.brand}-${metric.category}-${index}`}
                className="border rounded-lg p-4"
              >
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="font-semibold text-lg">{metric.brand}</h3>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">
                    {metric.category}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 [&_>div>div]:bg-black/10">
                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground">
                      Average Sales per Week
                    </h4>
                    <div className="bg-muted p-4 rounded-lg font-mono text-center">
                      {"\\frac{\\text{Total Sales}}{\\text{Weeks with Data}}"}
                    </div>
                    <div className="bg-secondary p-3 rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">
                        Calculation:
                      </div>
                      <div className="font-mono">
                        {`\\frac{${metric.totalSales}}{${
                          metric.weeksWithData
                        }} = ${metric.average.toFixed(1)}`}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground">
                      Data Completeness
                    </h4>
                    <div className="bg-muted p-4 rounded-lg font-mono text-center ">
                      {
                        "\\frac{\\text{Weeks with Data}}{\\text{Total Weeks}}\\times 100\\%"
                      }
                    </div>
                    <div className="bg-secondary p-3 rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">
                        Calculation:
                      </div>
                      <div className="font-mono">
                        {` \\frac{${metric.weeksWithData}}{${metric.totalWeeks}} \\times 100\\% = ${metric.completeness}\\%`}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-accent rounded-lg bg-black/10">
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm text-center">
                    <div>
                      <span className="text-muted-foreground">
                        Total Sales:
                      </span>
                      <div className="font-semibold">{metric.totalSales}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">
                        Weeks with Data:
                      </span>
                      <div className="font-semibold">
                        {metric.weeksWithData}
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">
                        Total Weeks:
                      </span>
                      <div className="font-semibold">{metric.totalWeeks}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Average:</span>
                      <div className="font-semibold">
                        {metric.average.toFixed(1)}
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">
                        Completeness:
                      </span>
                      <div className="font-semibold">
                        {metric.completeness}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
