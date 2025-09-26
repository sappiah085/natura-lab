"use client";
import { useDashboardStore } from "@/hooks/use-dashboard-store";
import { calculateAverage } from "@/lib/data";

export function TableSection() {
  const { data, selectedBrand, selectedCategory, dateRange } =
    useDashboardStore();

  // Filter data based on selections
  const filteredBrands = selectedBrand
    ? data.brands.filter((brand) => brand.name === selectedBrand)
    : data.brands;

  // Prepare table data
  const tableData = filteredBrands.flatMap((brand) => {
    const categories = selectedCategory
      ? brand.categories.filter((cat) => cat.name === selectedCategory)
      : brand.categories;

    return categories.map((category) => {
      const salesSlice = category.sales.slice(dateRange[0], dateRange[1] + 1);
      const dateSlice = data.dateRange.slice(dateRange[0], dateRange[1] + 1);
      const total = salesSlice.reduce<number>(
        (sum, sale) => sum + (sale || 0),
        0,
      );
      const average = calculateAverage(salesSlice);

      return {
        brand: brand.name,
        category: category.name,
        sales: salesSlice,
        dates: dateSlice,
        total,
        average,
      };
    });
  });

  const dateHeaders = data.dateRange.slice(dateRange[0], dateRange[1] + 1);

  return (
    <div className="flex flex-col gap-2">
      <div className="text-lg flex flex-col gap-2">
        <div className="font-bold">Sales Data Table</div>
        <p className="text-sm text-muted-foreground">
          Detailed breakdown of sales data with totals and averages
        </p>
      </div>
      <div>
        {tableData.length > 0 && (
          <table className="w-full flex flex-col  [&_tr]:py-3 [&_tr]:my-1 [&_tr]:border-y-1 [&_tr]:min-h-[50px] [&_td]:w-full [&_td]:text-center   [&_tr]:justify-between [&_tr]:flex [&_td]:items-center shrink-0">
            <thead>
              <tr>
                <th className="font-semibold">Brand</th>
                <th className="font-semibold">Category</th>
                {dateHeaders.map((date) => (
                  <th key={date} className="text-center font-semibold">
                    {date}
                  </th>
                ))}
                <th className="text-center font-semibold">Total</th>
                <th className="text-center font-semibold">Average</th>
              </tr>
            </thead>

            {tableData.length === 0 ? (
              <tbody>
                <tr>
                  <tr className="text-center text-muted-foreground py-8">
                    No data available for the selected filters
                  </tr>
                </tr>
              </tbody>
            ) : (
              tableData.map((row, index) => (
                <tbody key={`${row.brand}-${row.category}-${index}`}>
                  <tr>
                    <td className="font-medium">
                      <div>{row.brand}</div>
                    </td>
                    <td>
                      <div>{row.category}</div>
                    </td>
                    {row.sales.map((sale, saleIndex) => (
                      <td key={saleIndex * 1} className="text-center">
                        {sale === null ? (
                          <span className="text-muted-foreground italic">
                            No data
                          </span>
                        ) : (
                          <span className="font-mono">{sale}</span>
                        )}
                      </td>
                    ))}
                    <td className="text-center font-semibold">
                      <div>{row.total}</div>
                    </td>
                    <td className="text-center font-mono">
                      {row.average.toFixed(1)}
                    </td>
                  </tr>
                </tbody>
              ))
            )}
          </table>
        )}

        {tableData.length > 0 && (
          <div className="mt-4 p-4 bg-muted rounded-lg bg-black/10">
            <h4 className="font-semibold mb-2">Summary</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Total Records:</span>
                <span className="ml-2 font-semibold">{tableData.length}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Date Range:</span>
                <span className="ml-2 font-semibold">
                  {dateHeaders[0]} - {dateHeaders[dateHeaders.length - 1]}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Grand Total:</span>
                <span className="ml-2 font-semibold">
                  {tableData.reduce((sum, row) => sum + row.total, 0)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
