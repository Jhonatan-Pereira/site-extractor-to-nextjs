"use client";

import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { cn } from "@/shared/utils/cn";

import { chartTheme, getSeriesColor, rechartsTheme } from "./_chart-theme";
import { ChartEmptyState } from "./chart-empty-state.component";
import { ChartLegend } from "./chart-legend.component";
import { ChartTooltip } from "./chart-tooltip.component";
import type { ChartSeriesConfig } from "./chart.types";

export interface BarChartProps<T extends Record<string, unknown>> {
  data: T[];
  xKey: keyof T & string;
  series: Array<ChartSeriesConfig<T>>;
  variant?: "simple" | "stacked" | "grouped" | "horizontal";
  height?: number;
  showLegend?: boolean;
  showGrid?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function BarChart<T extends Record<string, unknown>>({
  data,
  xKey,
  series,
  variant = "simple",
  height = 300,
  showLegend = false,
  showGrid = true,
  className,
  ariaLabel = "Bar chart",
}: BarChartProps<T>) {
  if (!data.length || !series.length) {
    return <ChartEmptyState />;
  }

  const horizontal = variant === "horizontal";

  return (
    <div className={cn("w-full animate-chartFadeIn", className)} role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsBarChart
          data={data}
          layout={horizontal ? "vertical" : "horizontal"}
          barCategoryGap={`${chartTheme.bar.gap}%`}
        >
          {showGrid ? (
            <CartesianGrid
              {...rechartsTheme.gridProps}
              vertical={horizontal}
              horizontal={!horizontal}
            />
          ) : null}
          <XAxis
            {...rechartsTheme.xAxisProps}
            dataKey={horizontal ? undefined : (xKey as string)}
            type={horizontal ? "number" : "category"}
            dy={horizontal ? undefined : 8}
          />
          <YAxis
            {...rechartsTheme.yAxisProps}
            dataKey={horizontal ? (xKey as string) : undefined}
            type={horizontal ? "category" : "number"}
            width={horizontal ? 84 : undefined}
            dx={horizontal ? undefined : -8}
          />
          <Tooltip
            cursor={rechartsTheme.tooltipCursor}
            content={
              <ChartTooltip
                valueFormatter={(value) =>
                  typeof value === "number" && value >= 1000
                    ? `$${value.toLocaleString()}`
                    : String(value)
                }
              />
            }
          />
          {showLegend ? <Legend content={<ChartLegend />} /> : null}
          {series.map((item, index) => (
            <Bar
              key={item.key}
              dataKey={item.key as string}
              name={item.label}
              fill={getSeriesColor(index, item.color)}
              stackId={variant === "stacked" ? "stack" : undefined}
              radius={
                horizontal
                  ? [0, chartTheme.bar.topRadius, chartTheme.bar.topRadius, 0]
                  : [chartTheme.bar.topRadius, chartTheme.bar.topRadius, 0, 0]
              }
              maxBarSize={chartTheme.bar.maxWidth}
            />
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}
