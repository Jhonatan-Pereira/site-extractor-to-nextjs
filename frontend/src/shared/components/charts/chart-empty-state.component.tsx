"use client";

import type { ReactNode } from "react";
import { ChartNoAxesCombined } from "lucide-react";

import { EmptyState } from "@/shared/components/ui";

export interface ChartEmptyStateProps {
  title?: ReactNode;
  message?: ReactNode;
  action?: ReactNode;
}

export function ChartEmptyState({
  title = "No chart data",
  message = "This visualization needs data before it can render.",
  action,
}: ChartEmptyStateProps) {
  return (
    <EmptyState
      icon={<ChartNoAxesCombined className="h-5 w-5" />}
      title={title}
      description={message}
      action={action}
      className="py-10"
    />
  );
}
