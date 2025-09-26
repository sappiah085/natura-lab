import { useMemo } from "react";
import { useDashboardStore } from "./use-dashboard-store";

export const useFilterBrands = () => {
  const { selectedBrand, data } = useDashboardStore();
  // Filter data based on selections and memorize since this operation is expensive
  const filteredBrands = useMemo(
    () =>
      selectedBrand
        ? data.brands.filter((brand) => brand.name === selectedBrand)
        : data.brands,
    [selectedBrand]
  );
  return filteredBrands;
};
