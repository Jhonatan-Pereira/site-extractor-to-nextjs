"use client";

import type { HTMLAttributes, ReactNode } from "react";

import { Card } from "@/shared/components/ui";
import { cn } from "@/shared/utils/cn";

export interface ChartContainerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
}

export function ChartContainer({
  className,
  title,
  description,
  actions,
  footer,
  children,
  ...props
}: ChartContainerProps) {
  return (
    <Card className={cn("animate-chartFadeIn", className)} {...props}>
      {title || description || actions ? (
        <Card.Header className="pb-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              {title ? (
                <Card.Title className="text-base font-semibold">{title}</Card.Title>
              ) : null}
              {description ? (
                <Card.Description className="mt-0.5 text-xs">
                  {description}
                </Card.Description>
              ) : null}
            </div>
            {actions}
          </div>
        </Card.Header>
      ) : null}
      <Card.Content className={cn(title || description || actions ? "pt-4" : "p-6")}>
        {children}
      </Card.Content>
      {footer ? <Card.Footer>{footer}</Card.Footer> : null}
    </Card>
  );
}
