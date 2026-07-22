import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { Badge } from "@/shared/components/ui/badge.component";
import { Card } from "@/shared/components/ui/card.component";
import { cn } from "@/shared/utils/cn";

const statCardStyles = cva("", {
  variants: {
    tone: {
      default: "",
      success: "",
      warning: "",
      destructive: "",
    },
  },
  defaultVariants: {
    tone: "default",
  },
});

export interface StatCardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statCardStyles> {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  meta?: ReactNode;
  delta?: {
    value: string;
    direction: "up" | "down";
  };
}

export const StatCard = forwardRef<HTMLDivElement, StatCardProps>(
  ({ className, tone, label, value, icon, meta, delta, ...props }, ref) => (
    <Card
      ref={ref}
      interactive
      className={cn("p-5", statCardStyles({ tone }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">{label}</span>
        {icon ? (
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ui-accent text-ui-muted-foreground">
            {icon}
          </span>
        ) : null}
      </div>
      <div className="mt-3 text-3xl font-semibold tracking-tight">{value}</div>
      <div className="mt-2 flex items-center gap-2 text-xs">
        {delta ? (
          <Badge
            variant={delta.direction === "up" ? "success" : "destructive"}
            size="compact"
            className="gap-1 rounded-md px-1.5 py-0.5"
          >
            {delta.direction === "up" ? (
              <ArrowUpRight className="size-3" />
            ) : (
              <ArrowDownRight className="size-3" />
            )}
            {delta.value}
          </Badge>
        ) : null}
        {meta ? <span className="text-ui-muted-foreground">{meta}</span> : null}
      </div>
    </Card>
  ),
);

StatCard.displayName = "StatCard";
