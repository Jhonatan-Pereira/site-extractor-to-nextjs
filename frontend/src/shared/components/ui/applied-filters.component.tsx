import { X } from "lucide-react";
import { forwardRef, type HTMLAttributes } from "react";

import { Badge } from "@/shared/components/ui/badge.component";
import { Button } from "@/shared/components/ui/button.component";
import { cn } from "@/shared/utils/cn";

export interface AppliedFilterItem {
  id: string;
  label: string;
}

export interface AppliedFiltersProps extends HTMLAttributes<HTMLDivElement> {
  filters: AppliedFilterItem[];
  onRemove?: (id: string) => void;
  onClear?: () => void;
}

export const AppliedFilters = forwardRef<HTMLDivElement, AppliedFiltersProps>(
  ({ className, filters, onRemove, onClear, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    >
      {filters.map((filter) => (
        <Badge
          key={filter.id}
          variant="secondary"
          size="compact"
          className="gap-1 rounded-md px-2 py-1"
        >
          {filter.label}
          {onRemove ? (
            <button
              type="button"
              aria-label={`Remove ${filter.label}`}
              className="text-ui-muted-foreground hover:text-ui-foreground transition-colors"
              onClick={() => onRemove(filter.id)}
            >
              <X className="size-3" />
            </button>
          ) : null}
        </Badge>
      ))}
      {filters.length > 0 && onClear ? (
        <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={onClear}>
          Clear all
        </Button>
      ) : null}
    </div>
  ),
);

AppliedFilters.displayName = "AppliedFilters";
