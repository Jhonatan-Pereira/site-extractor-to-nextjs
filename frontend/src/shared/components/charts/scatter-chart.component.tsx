"use client";

import {
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Scatter,
  ScatterChart as RechartsScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";

import { cn } from "@/shared/utils/cn";

import { getSeriesColor, rechartsTheme } from "./_chart-theme";
import { ChartEmptyState } from "./chart-empty-state.component";
import { ChartLegend } from "./chart-legend.component";
import { ChartTooltip } from "./chart-tooltip.component";

export type ScatterPoint = {
  x: number;
  y: number;
  z?: number;
  label?: string;
};

export type ScatterSeries = {
  label: string;
  data: ScatterPoint[];
  color?: string;
};

export interface ScatterChartProps {
  series: ScatterSeries[];
  height?: number;
  className?: string;
  showLegend?: boolean;
  ariaLabel?: string;
}

export function ScatterChart({
  series,
  height = 320,
  className,
  showLegend = true,
  ariaLabel = "Scatter chart",
}: ScatterChartProps) {
  if (!series.length) {
    return <ChartEmptyState />;
  }

  return (
    <div className={cn("w-full animate-chartFadeIn", className)} role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
          <CartesianGrid {...rechartsTheme.gridProps} />
          <XAxis {...rechartsTheme.xAxisProps} type="number" dataKey="x" name="X" />
          <YAxis {...rechartsTheme.yAxisProps} type="number" dataKey="y" name="Y" />
          <ZAxis type="number" dataKey="z" range={[60, 400]} />
          <Tooltip content={<ChartTooltip />} />
          {showLegend ? <Legend content={<ChartLegend />} /> : null}
          {series.map((item, index) => (
            <Scatter
              key={item.label}
              name={item.label}
              data={item.data}
              fill={getSeriesColor(index, item.color)}
              opacity={0.7}
            />
          ))}
        </RechartsScatterChart>
      </ResponsiveContainer>
    </div>
  );
}

