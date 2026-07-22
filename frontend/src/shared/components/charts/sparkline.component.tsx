"use client";

import {
  Area,
  AreaChart as RechartsAreaChart,
  Bar,
  BarChart as RechartsBarChart,
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
} from "recharts";

import { cn } from "@/shared/utils/cn";

import { chartTheme, getAreaGradientStops, getSeriesColor } from "./_chart-theme";
import { ChartEmptyState } from "./chart-empty-state.component";
import type { SparklineDatum } from "./chart.types";

export interface SparklineProps {
  data: SparklineDatum[];
  variant?: "line" | "area" | "bar";
  color?: string;
  height?: number;
  className?: string;
  ariaLabel?: string;
}

function normalizeSparklineData(data: SparklineDatum[]) {
  return data.map((entry, index) => {
    if (typeof entry === "number") {
      return { index, value: entry };
    }

    return { index, value: entry.value };
  });
}

export function Sparkline({
  data,
  variant = "line",
  color,
  height = 52,
  className,
  ariaLabel = "Sparkline chart",
}: SparklineProps) {
  if (!data.length) {
    return <ChartEmptyState />;
  }

  const normalizedData = normalizeSparklineData(data);
  const stroke = color ?? getSeriesColor(0);
  const gradientId = "sparkline-gradient";

  return (
    <div className={cn("w-full animate-chartFadeIn", className)} role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height}>
        {variant === "bar" ? (
          <RechartsBarChart
            data={normalizedData}
            margin={{ top: 4, right: 4, bottom: 4, left: 4 }}
          >
            <Bar dataKey="value" fill={stroke} radius={[4, 4, 0, 0]} maxBarSize={10} />
          </RechartsBarChart>
        ) : variant === "area" ? (
          <RechartsAreaChart
            data={normalizedData}
            margin={{ top: 4, right: 4, bottom: 4, left: 4 }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                {getAreaGradientStops(stroke).map((stop) => (
                  <stop
                    key={`${gradientId}-${stop.offset}`}
                    offset={stop.offset}
                    stopColor={stop.stopColor}
                    stopOpacity={stop.stopOpacity}
                  />
                ))}
              </linearGradient>
            </defs>
            <Area
              type={chartTheme.line.curve}
              dataKey="value"
              stroke={stroke}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              dot={false}
              isAnimationActive={false}
            />
          </RechartsAreaChart>
        ) : (
          <RechartsLineChart
            data={normalizedData}
            margin={{ top: 4, right: 4, bottom: 4, left: 4 }}
          >
            <Line
              type={chartTheme.line.curve}
              dataKey="value"
              stroke={stroke}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </RechartsLineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
