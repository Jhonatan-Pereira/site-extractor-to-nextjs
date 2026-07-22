"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart as RechartsLineChart,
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

export interface LineChartProps<T extends Record<string, unknown>> {
  data: T[];
  xKey: keyof T & string;
  series: Array<ChartSeriesConfig<T>>;
  variant?: "simple" | "multi-series" | "markers";
  height?: number;
  showLegend?: boolean;
  showGrid?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function LineChart<T extends Record<string, unknown>>({
  data,
  xKey,
  series,
  variant = "simple",
  height = 300,
  showLegend = false,
  showGrid = true,
  className,
  ariaLabel = "Line chart",
}: LineChartProps<T>) {
  if (!data.length || !series.length) {
    return <ChartEmptyState />;
  }

  const showMarkers = variant === "markers" || chartTheme.line.showMarkers;

  return (
    <div className={cn("w-full animate-chartFadeIn", className)} role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsLineChart data={data}>
          {showGrid ? <CartesianGrid {...rechartsTheme.gridProps} vertical={false} /> : null}
          <XAxis {...rechartsTheme.xAxisProps} dataKey={xKey as string} dy={8} />
          <YAxis {...rechartsTheme.yAxisProps} dx={-8} />
          <Tooltip
            content={
              <ChartTooltip
                valueFormatter={(value) =>
                  typeof value === "number" && value >= 1000
                    ? value.toLocaleString()
                    : String(value)
                }
              />
            }
          />
          {showLegend ? <Legend content={<ChartLegend />} /> : null}
          {series.map((item, index) => (
            <Line
              key={item.key}
              type={chartTheme.line.curve}
              dataKey={item.key as string}
              name={item.label}
              stroke={getSeriesColor(index, item.color)}
              strokeWidth={chartTheme.line.strokeWidth}
              dot={
                showMarkers
                  ? {
                      r: chartTheme.line.markerSize,
                      fill: getSeriesColor(index, item.color),
                      stroke: "var(--background)",
                      strokeWidth: 2,
                    }
                  : false
              }
              activeDot={{
                r: chartTheme.line.markerSize + 1,
                strokeWidth: 2,
                fill: "var(--background)",
              }}
            />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}
