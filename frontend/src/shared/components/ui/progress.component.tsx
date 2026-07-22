import { forwardRef, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/utils/cn";

const indicatorStyles = cva("h-full rounded-uiFull transition-all", {
  variants: {
    variant: {
      primary: "bg-ui-primary",
      secondary: "bg-ui-secondary",
      success: "bg-ui-success",
      warning: "bg-ui-warning",
      destructive: "bg-ui-destructive",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export interface ProgressProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof indicatorStyles> {
  value: number;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, variant, ...props }, ref) => (
    <div
      ref={ref}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className={cn(
        "h-2 w-full overflow-hidden rounded-uiFull bg-ui-muted",
        className,
      )}
      {...props}
    >
      <div
        className={indicatorStyles({ variant })}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  ),
);

Progress.displayName = "Progress";
