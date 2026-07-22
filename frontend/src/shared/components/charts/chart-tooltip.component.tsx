"use client";

import { cn } from "@/shared/utils/cn";

import { tooltipContainerStyle } from "./_chart-theme";

type TooltipPayloadEntry = {
  color?: string;
  name?: string | number;
  value?: string | number;
};

export interface ChartTooltipProps {
  active?: boolean;
  label?: string | number;
  payload?: TooltipPayloadEntry[];
  className?: string;
  valueFormatter?: (value: string | number, entry: TooltipPayloadEntry) => string;
}

export function ChartTooltip({
  active,
  label,
  payload,
  className,
  valueFormatter,
}: ChartTooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className={cn("rounded-lg", className)} style={tooltipContainerStyle()}>
      {label !== undefined ? (
        <p className="mb-1 text-xs font-medium text-charts-tickLabel">{label}</p>
      ) : null}
      <div className="space-y-1">
        {payload.map((entry, index) => {
          const value = entry.value ?? "—";

          return (
            <p
              key={`${String(entry.name)}-${index}`}
              className="text-sm font-semibold"
              style={{ color: entry.color }}
            >
              {entry.name}:{" "}
              {valueFormatter ? valueFormatter(value, entry) : String(value)}
            </p>
          );
        })}
      </div>
    </div>
  );
}
