"use client";

import { LoadingSkeleton } from "@/shared/components/ui";
import { cn } from "@/shared/utils/cn";

export interface ChartLoadingProps {
  height?: number;
  className?: string;
}

export function ChartLoading({
  height = 300,
  className,
}: ChartLoadingProps) {
  return (
    <div className={cn("w-full animate-chartFadeIn", className)}>
      <LoadingSkeleton
        variant="panel"
        className="w-full rounded-lg"
        style={{ height }}
      />
    </div>
  );
}
