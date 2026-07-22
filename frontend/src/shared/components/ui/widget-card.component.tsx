import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { Card } from "@/shared/components/ui/card.component";
import { cn } from "@/shared/utils/cn";

export interface WidgetCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  headerAction?: ReactNode;
}

export const WidgetCard = forwardRef<HTMLDivElement, WidgetCardProps>(
  ({ className, title, description, headerAction, children, ...props }, ref) => (
    <Card ref={ref} interactive className={className} {...props}>
      {title || description || headerAction ? (
        <Card.Header className="pb-2">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              {title ? <Card.Title>{title}</Card.Title> : null}
              {description ? <Card.Description>{description}</Card.Description> : null}
            </div>
            {headerAction ? <div className="shrink-0">{headerAction}</div> : null}
          </div>
        </Card.Header>
      ) : null}
      <Card.Content className={cn(title || description ? "pt-4" : "p-5")}>
        {children}
      </Card.Content>
    </Card>
  ),
);

WidgetCard.displayName = "WidgetCard";
