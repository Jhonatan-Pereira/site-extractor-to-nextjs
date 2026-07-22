"use client";

import {
  Area,
  AreaChart as RechartsAreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { cn } from "@/shared/utils/cn";

import {
  chartTheme,
  getAreaGradientStops,
  getSeriesColor,
  rechartsTheme,
} from "./_chart-theme";
import { ChartEmptyState } from "./chart-empty-state.component";
import { ChartLegend } from "./chart-legend.component";
import { ChartTooltip } from "./chart-tooltip.component";
import type { ChartSeriesConfig } from "./chart.types";

export interface AreaChartProps<T extends Record<string, unknown>> {
  data: T[];
  xKey: keyof T & string;
  series: Array<ChartSeriesConfig<T>>;
  variant?: "simple" | "stacked";
  height?: number;
  showLegend?: boolean;
  showGrid?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function AreaChart<T extends Record<string, unknown>>({
  data,
  xKey,
  series,
  variant = "simple",
  height = 320,
  showLegend = false,
  showGrid = true,
  className,
  ariaLabel = "Area chart",
}: AreaChartProps<T>) {
  if (!data.length || !series.length) {
    return <ChartEmptyState />;
  }

  return (
    <div className={cn("w-full animate-chartFadeIn", className)} role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsAreaChart data={data}>
          <defs>
            {series.map((item, index) => {
              const color = getSeriesColor(index, item.color);
              const gradientId = `area-gradient-${item.key}`;

              return (
                <linearGradient
                  key={gradientId}
                  id={gradientId}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  {getAreaGradientStops(color).map((stop) => (
                    <stop
                      key={`${gradientId}-${stop.offset}`}
                      offset={stop.offset}
                      stopColor={stop.stopColor}
                      stopOpacity={stop.stopOpacity}
                    />
                  ))}
                </linearGradient>
              );
            })}
          </defs>
          {showGrid ? <CartesianGrid {...rechartsTheme.gridProps} vertical={false} /> : null}
          <XAxis {...rechartsTheme.xAxisProps} dataKey={xKey as string} dy={8} />
          <YAxis {...rechartsTheme.yAxisProps} dx={-8} />
          <Tooltip content={<ChartTooltip />} />
          {showLegend ? <Legend content={<ChartLegend />} /> : null}
          {series.map((item, index) => {
            const color = getSeriesColor(index, item.color);
            const gradientId = `area-gradient-${item.key}`;

            return (
              <Area
                key={item.key}
                type={chartTheme.line.curve}
                dataKey={item.key as string}
                name={item.label}
                stroke={color}
                fill={`url(#${gradientId})`}
                strokeWidth={chartTheme.line.strokeWidth}
                stackId={variant === "stacked" ? "stack" : undefined}
                dot={false}
                activeDot={{
                  r: chartTheme.line.markerSize + 1,
                  strokeWidth: 2,
                  fill: "var(--background)",
                }}
              />
            );
          })}
        </RechartsAreaChart>
      </ResponsiveContainer>
    </div>
  );
}
