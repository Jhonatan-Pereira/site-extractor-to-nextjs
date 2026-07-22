"use client";

import { chartTheme } from "./_chart-theme";

type LegendPayloadEntry = {
  color?: string;
  value?: string | number;
};

export interface ChartLegendProps {
  payload?: LegendPayloadEntry[];
}

export function ChartLegend({ payload }: ChartLegendProps) {
  if (!payload?.length) {
    return null;
  }

  return (
    <ul className="flex flex-wrap items-center justify-center gap-4 pt-4">
      {payload.map((entry, index) => (
        <li
          key={`${String(entry.value)}-${index}`}
          className="flex items-center gap-2 text-charts-legendFg"
          style={{
            fontSize: chartTheme.typography.legendSize,
            fontFamily: chartTheme.typography.fontFamily,
          }}
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span>{entry.value}</span>
        </li>
      ))}
    </ul>
  );
}
