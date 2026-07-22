"use client";

import {
  Cell,
  Legend,
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { cn } from "@/shared/utils/cn";

import { chartTheme, getSeriesColor } from "./_chart-theme";
import { ChartEmptyState } from "./chart-empty-state.component";
import { ChartLegend } from "./chart-legend.component";
import { ChartTooltip } from "./chart-tooltip.component";
import type { DonutDatum } from "./chart.types";

export interface PieChartProps {
  data: DonutDatum[];
  height?: number;
  className?: string;
  showLegend?: boolean;
  ariaLabel?: string;
}

export function PieChart({
  data,
  height = 300,
  className,
  showLegend = false,
  ariaLabel = "Pie chart",
}: PieChartProps) {
  if (!data.length) {
    return <ChartEmptyState />;
  }

  return (
    <div className={cn("w-full animate-chartFadeIn", className)} role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsPieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            startAngle={chartTheme.donut.startAngle}
            endAngle={chartTheme.donut.endAngle}
            outerRadius="82%"
            stroke="var(--background)"
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell
                key={`${entry.name}-${index}`}
                fill={getSeriesColor(index, entry.color)}
              />
            ))}
          </Pie>
          <Tooltip
            content={
              <ChartTooltip
                valueFormatter={(value) =>
                  typeof value === "number" ? `${value}%` : String(value)
                }
              />
            }
          />
          {showLegend ? <Legend content={<ChartLegend />} /> : null}
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}

