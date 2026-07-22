/**
 * Charts
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/charts/index.html
 * Fidelidade: MEDIA
 * Adaptações: grade demonstrativa consolidando todos os graficos reutilizaveis.
 */
import {
  AreaChart,
  BarChart,
  ChartContainer,
  DonutChart,
  LineChart,
  PieChart,
  RadarChart,
  Sparkline,
} from "@/shared/components/charts";
import { PageHeader } from "@/shared/components/ui";

const monthly = [
  { month: "Jan", cpu: 42, memory: 58 },
  { month: "Fev", cpu: 47, memory: 55 },
  { month: "Mar", cpu: 51, memory: 61 },
  { month: "Abr", cpu: 48, memory: 59 },
  { month: "Mai", cpu: 56, memory: 64 },
  { month: "Jun", cpu: 61, memory: 67 },
];

const categories = [
  { name: "Compute", value: 36 },
  { name: "Storage", value: 24 },
  { name: "Network", value: 18 },
  { name: "Security", value: 12 },
  { name: "Monitoring", value: 10 },
];

export function ChartsContent() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Charts"
        description="Chart playground mirroring the dedicated Signal charts route."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Charts" }]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ChartContainer title="CPU vs Memory" description="Multi-series line chart">
          <LineChart
            data={monthly}
            xKey="month"
            series={[
              { key: "cpu", label: "CPU" },
              { key: "memory", label: "Memory" },
            ]}
            showLegend
          />
        </ChartContainer>
        <ChartContainer title="Resource allocation" description="Donut composition">
          <DonutChart data={categories} centerLabel="stack" centerValue="100%" showLegend />
        </ChartContainer>
        <ChartContainer title="Deployment throughput" description="Grouped bars by month">
          <BarChart
            data={monthly}
            xKey="month"
            series={[
              { key: "cpu", label: "Deploys" },
              { key: "memory", label: "Rollbacks" },
            ]}
            variant="grouped"
            showLegend
          />
        </ChartContainer>
        <ChartContainer title="Capacity trends" description="Area trend with shared palette">
          <AreaChart
            data={monthly}
            xKey="month"
            series={[
              { key: "cpu", label: "Capacity" },
              { key: "memory", label: "Headroom" },
            ]}
          />
        </ChartContainer>
        <ChartContainer title="Regional mix" description="Pie example">
          <PieChart data={categories} showLegend />
        </ChartContainer>
        <ChartContainer title="Threat posture" description="Radar example">
          <RadarChart
            data={[
              { metric: "IAM", score: 83 },
              { metric: "Network", score: 76 },
              { metric: "Backups", score: 91 },
              { metric: "Secrets", score: 72 },
              { metric: "Audit", score: 88 },
            ]}
            angleKey="metric"
            series={[{ key: "score", label: "Coverage" }]}
          />
        </ChartContainer>
      </div>

      <ChartContainer title="Sparklines" description="Compact trend previews">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {[38, 42, 48, 46, 52, 58, 63].map((_, index) => (
            <Sparkline
              key={index}
              data={[34 + index, 41 + index, 39 + index, 47 + index, 55 + index, 52 + index, 60 + index]}
            />
          ))}
        </div>
      </ChartContainer>
    </div>
  );
}
