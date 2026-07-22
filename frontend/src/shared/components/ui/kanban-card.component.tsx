import { CalendarDays } from "lucide-react";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { Avatar } from "@/shared/components/ui/avatar.component";
import { Badge } from "@/shared/components/ui/badge.component";
import { Card } from "@/shared/components/ui/card.component";
import { cn } from "@/shared/utils/cn";

export interface KanbanCardAssignee {
  name: string;
  fallback: string;
}

export interface KanbanCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tag?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  dueDate?: ReactNode;
  assignees?: KanbanCardAssignee[];
}

export const KanbanCard = forwardRef<HTMLDivElement, KanbanCardProps>(
  ({ className, tag, title, description, dueDate, assignees = [], ...props }, ref) => (
    <Card
      ref={ref}
      interactive
      className={cn("cursor-grab border-ui-border bg-ui-card p-4 active:cursor-grabbing", className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        {tag ? (
          <Badge variant="secondary" size="compact" className="rounded px-1.5 py-0.5">
            {tag}
          </Badge>
        ) : null}
      </div>
      <p className="mt-3 pe-6 text-sm font-medium leading-snug">{title}</p>
      {description ? (
        <p className="mt-1 line-clamp-2 text-xs text-ui-muted-foreground">{description}</p>
      ) : null}
      <div className="mt-4 flex items-center justify-between gap-3">
        {dueDate ? (
          <span className="flex items-center gap-1 text-uiXs text-ui-muted-foreground">
            <CalendarDays className="size-3.5" />
            {dueDate}
          </span>
        ) : (
          <span />
        )}
        {assignees.length > 0 ? (
          <div className="flex -space-x-2">
            {assignees.map((assignee) => (
              <Avatar
                key={assignee.name}
                size="sm"
                fallback={assignee.fallback}
                className="border-2 border-ui-card"
              />
            ))}
          </div>
        ) : null}
      </div>
    </Card>
  ),
);

KanbanCard.displayName = "KanbanCard";
