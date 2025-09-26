"use client";
import { useDashboardStore } from "@/hooks/use-dashboard-store";
import { useChartData } from "@/hooks/useChartData";
import {
  CategoryScale,
  Chart,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { useEffect, useRef } from "react";
//register chart plugins
Chart.register([
  CategoryScale,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
]);

export function SalesChart() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { data, dateRange } = useDashboardStore();
  const chartData = useChartData();
  useEffect(() => {
    if (!canvasRef.current) return;
    const chart = new Chart(canvasRef.current, {
      type: "line",
      data: {
        labels: data.dateRange.slice(dateRange[0], dateRange[1] + 1),
        datasets: chartData,
      },
      options: {
        plugins: {
          tooltip: {
            enabled: true,
          },
        },
      },
    });
    return () => {
      chart.destroy();
    };
  }, [chartData]);

  if (chartData.length === 0) {
    return (
      <div className="h-54 flex items-center justify-center text-muted-foreground">
        No data available for the selected filters
      </div>
    );
  }
  return (
    <div className="h-[500px] mt-4">
      <canvas className="h-full mx-auto" ref={canvasRef} />
    </div>
  );
}
