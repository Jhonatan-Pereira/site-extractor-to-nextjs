"use client";

import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { cn } from "@/shared/utils/cn";

import { getAreaGradientStops, getSeriesColor, rechartsTheme } from "./_chart-theme";
import { ChartEmptyState } from "./chart-empty-state.component";
import { ChartLegend } from "./chart-legend.component";
import { ChartTooltip } from "./chart-tooltip.component";

export interface MixedChartProps<T extends Record<string, unknown>> {
  data: T[];
  xKey: keyof T & string;
  areaKey: keyof T & string;
  barKey: keyof T & string;
  lineKey: keyof T & string;
  areaLabel?: string;
  barLabel?: string;
  lineLabel?: string;
  height?: number;
  className?: string;
  ariaLabel?: string;
}

export function MixedChart<T extends Record<string, unknown>>({
  data,
  xKey,
  areaKey,
  barKey,
  lineKey,
  areaLabel = "Area",
  barLabel = "Bar",
  lineLabel = "Line",
  height = 360,
  className,
  ariaLabel = "Mixed chart",
}: MixedChartProps<T>) {
  if (!data.length) {
    return <ChartEmptyState />;
  }

  const areaColor = getSeriesColor(0);
  const barColor = getSeriesColor(2);
  const lineColor = getSeriesColor(4);
  const gradientId = "mixed-area-gradient";

  return (
    <div className={cn("w-full animate-chartFadeIn", className)} role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={data}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              {getAreaGradientStops(areaColor).map((stop) => (
                <stop
                  key={`${gradientId}-${stop.offset}`}
                  offset={stop.offset}
                  stopColor={stop.stopColor}
                  stopOpacity={stop.stopOpacity}
                />
              ))}
            </linearGradient>
          </defs>
          <CartesianGrid {...rechartsTheme.gridProps} vertical={false} />
          <XAxis {...rechartsTheme.xAxisProps} dataKey={xKey as string} dy={8} />
          <YAxis {...rechartsTheme.yAxisProps} yAxisId="left" dx={-8} />
          <YAxis
            {...rechartsTheme.yAxisProps}
            yAxisId="right"
            orientation="right"
            dx={8}
          />
          <Tooltip content={<ChartTooltip />} />
          <Legend content={<ChartLegend />} />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey={areaKey as string}
            name={areaLabel}
            stroke={areaColor}
            fill={`url(#${gradientId})`}
            strokeWidth={2}
            dot={false}
          />
          <Bar
            yAxisId="right"
            dataKey={barKey as string}
            name={barLabel}
            fill={barColor}
            radius={[4, 4, 0, 0]}
            maxBarSize={28}
            opacity={0.8}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey={lineKey as string}
            name={lineLabel}
            stroke={lineColor}
            strokeWidth={2}
            dot={false}
            strokeDasharray="5 5"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
