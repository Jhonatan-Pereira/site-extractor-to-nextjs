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

export interface DonutChartProps {
  data: DonutDatum[];
  variant?: "with-center-label" | "plain";
  centerLabel?: string;
  centerValue?: string;
  height?: number;
  className?: string;
  showLegend?: boolean;
  ariaLabel?: string;
}

export function DonutChart({
  data,
  variant = "with-center-label",
  centerLabel,
  centerValue,
  height = 300,
  className,
  showLegend = false,
  ariaLabel = "Donut chart",
}: DonutChartProps) {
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
            innerRadius={chartTheme.donut.innerRadius}
            outerRadius={chartTheme.donut.outerRadius}
            cornerRadius={6}
            stroke="transparent"
          >
            {data.map((entry, index) => (
              <Cell
                key={`${entry.name}-${index}`}
                fill={getSeriesColor(index, entry.color)}
              />
            ))}
          </Pie>
          {variant === "with-center-label" && centerValue ? (
            <text
              x="50%"
              y="48%"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--foreground)"
              fontSize="18"
              fontWeight="700"
            >
              {centerValue}
            </text>
          ) : null}
          {variant === "with-center-label" && centerLabel ? (
            <text
              x="50%"
              y="58%"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--muted-foreground)"
              fontSize="12"
            >
              {centerLabel}
            </text>
          ) : null}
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

