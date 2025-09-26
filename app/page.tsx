"use client";
import { DashboardHeader } from "@/components/dashboard-header";
import { ChartSection } from "@/components/chart-section";
import { TableSection } from "@/components/table-section";
import { FormulaSection } from "@/components/formula-section";
import dynamic from "next/dynamic";

const AIAssistantSection = dynamic(
  () =>
    import("../components/ai-assistant-section").then(
      (AI) => AI.AIAssistantSection
    ),
  {
    ssr: false,
  }
);
export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 space-y-8">
        <DashboardHeader />
        <div className="grid gap-8">
          <ChartSection />
          <TableSection />
          <FormulaSection />
          <AIAssistantSection />
        </div>
      </div>
    </div>
  );
}
