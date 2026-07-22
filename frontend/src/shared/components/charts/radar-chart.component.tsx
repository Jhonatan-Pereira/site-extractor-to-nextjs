"use client";

import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart as RechartsRadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { cn } from "@/shared/utils/cn";

import { chartTheme, getSeriesColor } from "./_chart-theme";
import { ChartEmptyState } from "./chart-empty-state.component";
import { ChartLegend } from "./chart-legend.component";
import { ChartTooltip } from "./chart-tooltip.component";
import type { ChartSeriesConfig } from "./chart.types";

export interface RadarChartProps<T extends Record<string, unknown>> {
  data: T[];
  angleKey: keyof T & string;
  series: Array<ChartSeriesConfig<T>>;
  height?: number;
  className?: string;
  showLegend?: boolean;
  ariaLabel?: string;
}

export function RadarChart<T extends Record<string, unknown>>({
  data,
  angleKey,
  series,
  height = 320,
  className,
  showLegend = true,
  ariaLabel = "Radar chart",
}: RadarChartProps<T>) {
  if (!data.length || !series.length) {
    return <ChartEmptyState />;
  }

  return (
    <div className={cn("w-full animate-chartFadeIn", className)} role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsRadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="var(--border)" strokeOpacity={0.5} />
          <PolarAngleAxis
            dataKey={angleKey as string}
            tick={{
              fill: "var(--muted-foreground)",
              fontSize: chartTheme.typography.tickLabelSize,
              fontFamily: chartTheme.typography.fontFamily,
            }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "var(--muted-foreground)",
              fontSize: 10,
              fontFamily: chartTheme.typography.fontFamily,
            }}
          />
          <Tooltip content={<ChartTooltip />} />
          {showLegend ? <Legend content={<ChartLegend />} /> : null}
          {series.map((item, index) => {
            const color = getSeriesColor(index, item.color);

            return (
              <Radar
                key={item.key}
                name={item.label}
                dataKey={item.key as string}
                stroke={color}
                fill={color}
                fillOpacity={index === 0 ? 0.25 : 0.1}
                strokeWidth={2}
                strokeDasharray={index === 0 ? undefined : "5 5"}
              />
            );
          })}
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
}
