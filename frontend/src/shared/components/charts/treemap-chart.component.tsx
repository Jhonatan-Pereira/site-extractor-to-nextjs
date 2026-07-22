"use client";

import { ResponsiveContainer, Tooltip, Treemap } from "recharts";

import { cn } from "@/shared/utils/cn";

import { getSeriesColor } from "./_chart-theme";
import { ChartEmptyState } from "./chart-empty-state.component";
import { ChartTooltip } from "./chart-tooltip.component";

export type TreemapDatum = {
  name: string;
  size: number;
  fill?: string;
};

type TreemapShapeProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  name?: string;
  size?: number;
  fill?: string;
  depth?: number;
};

function TreemapTile({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  name,
  size,
  fill = getSeriesColor(0),
  depth,
}: TreemapShapeProps) {
  if (depth !== 1) {
    return null;
  }

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={fill}
        stroke="var(--background)"
        strokeWidth={2}
        rx={4}
        opacity={0.85}
      />
      {width > 50 && height > 30 ? (
        <>
          <text
            x={x + width / 2}
            y={y + height / 2 - 6}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-white text-xs font-medium"
          >
            {name}
          </text>
          <text
            x={x + width / 2}
            y={y + height / 2 + 10}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-white/70 text-[10px]"
          >
            ${Math.round((size ?? 0) / 1000)}k
          </text>
        </>
      ) : null}
    </g>
  );
}

export interface TreemapChartProps {
  data: TreemapDatum[];
  height?: number;
  className?: string;
  ariaLabel?: string;
}

export function TreemapChart({
  data,
  height = 320,
  className,
  ariaLabel = "Treemap chart",
}: TreemapChartProps) {
  if (!data.length) {
    return <ChartEmptyState />;
  }

  const normalizedData = data.map((item, index) => ({
    ...item,
    fill: item.fill ?? getSeriesColor(index),
  }));

  return (
    <div className={cn("w-full animate-chartFadeIn", className)} role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height}>
        <Treemap
          data={normalizedData}
          dataKey="size"
          nameKey="name"
          content={<TreemapTile />}
        >
          <Tooltip content={<ChartTooltip />} />
        </Treemap>
      </ResponsiveContainer>
    </div>
  );
}

