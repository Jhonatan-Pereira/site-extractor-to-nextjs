import type { CSSProperties } from "react";

export const chartTheme = {
  activeTheme: "light",
  series: [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
    "var(--success)",
  ],
  semantic: {
    success: "var(--success)",
    danger: "var(--destructive)",
    warning: "var(--warning)",
    info: "var(--chart-2)",
  },
  grid: "var(--border)",
  axisLine: "var(--border)",
  axisLabel: "var(--foreground)",
  tickLabel: "var(--muted-foreground)",
  tooltip: {
    bg: "var(--popover)",
    fg: "var(--popover-foreground)",
    border: "var(--border)",
    radius: 8,
    paddingX: 12,
    paddingY: 8,
    shadow:
      "0 20px 25px -5px rgb(15 23 42 / 0.1), 0 8px 10px -6px rgb(15 23 42 / 0.1)",
  },
  legend: {
    position: "bottom" as const,
    marker: "circle" as const,
    markerSize: 8,
    fg: "var(--muted-foreground)",
    gap: 16,
  },
  typography: {
    fontFamily:
      'jetbrainsMono, ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace',
    axisLabelSize: 12,
    tickLabelSize: 12,
    tooltipSize: 12,
    legendSize: 12,
  },
  animation: {
    duration: 500,
    easing: "ease",
  },
  bar: {
    topRadius: 6,
    gap: 20,
    maxWidth: 28,
  },
  line: {
    strokeWidth: 2,
    curve: "monotone" as const,
    showMarkers: false,
    markerSize: 4,
  },
  area: {
    fillOpacityStart: 0.25,
    fillOpacityEnd: 0,
    gradient: true,
  },
  donut: {
    innerRadius: "58%",
    outerRadius: "88%",
    startAngle: 90,
    endAngle: -270,
  },
} as const;

export const chartTextStyle = {
  fontFamily: chartTheme.typography.fontFamily,
  fontSize: chartTheme.typography.tickLabelSize,
  fill: chartTheme.tickLabel,
} as const;

export const rechartsTheme = {
  gridProps: {
    stroke: chartTheme.grid,
    strokeDasharray: "3 3",
    strokeOpacity: 0.5,
  },
  xAxisProps: {
    axisLine: false,
    tickLine: false,
    tick: chartTextStyle,
  },
  yAxisProps: {
    axisLine: false,
    tickLine: false,
    tick: chartTextStyle,
  },
  tooltipCursor: {
    fill: "var(--muted)",
    opacity: 0.3,
  },
  legendProps: {
    iconType: chartTheme.legend.marker,
    iconSize: chartTheme.legend.markerSize,
    wrapperStyle: {
      color: chartTheme.legend.fg,
      fontSize: chartTheme.typography.legendSize,
      paddingTop: chartTheme.legend.gap,
      fontFamily: chartTheme.typography.fontFamily,
    } satisfies CSSProperties,
  },
};

export function getSeriesColor(index: number, override?: string) {
  return override ?? chartTheme.series[index % chartTheme.series.length];
}

export function getAreaGradientStops(color: string) {
  return [
    {
      offset: "0%",
      stopColor: color,
      stopOpacity: chartTheme.area.fillOpacityStart,
    },
    {
      offset: "100%",
      stopColor: color,
      stopOpacity: chartTheme.area.fillOpacityEnd,
    },
  ] as const;
}

export function tooltipContainerStyle(): CSSProperties {
  return {
    background: chartTheme.tooltip.bg,
    border: `1px solid ${chartTheme.tooltip.border}`,
    borderRadius: chartTheme.tooltip.radius,
    boxShadow: chartTheme.tooltip.shadow,
    color: chartTheme.tooltip.fg,
    fontSize: chartTheme.typography.tooltipSize,
    fontFamily: chartTheme.typography.fontFamily,
    padding: `${chartTheme.tooltip.paddingY}px ${chartTheme.tooltip.paddingX}px`,
  };
}
