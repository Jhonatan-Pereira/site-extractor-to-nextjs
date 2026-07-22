import { forwardRef, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/utils/cn";

const badgeStyles = cva(
  "inline-flex items-center rounded-uiMd border px-2 py-0.5 font-medium transition-colors outline-none focus:ring-[3px] focus:ring-ui-ring/50 focus:ring-offset-2",
  {
    variants: {
      variant: {
        primary: "border-transparent bg-ui-primary text-ui-primary-foreground shadow-uiSm",
        secondary:
          "border-transparent bg-ui-secondary text-ui-secondary-foreground",
        success: "border-transparent bg-ui-success text-ui-success-foreground shadow-uiSm",
        warning: "border-transparent bg-ui-warning text-ui-warning-foreground shadow-uiSm",
        destructive:
          "border-transparent bg-ui-destructive text-ui-destructive-foreground shadow-uiSm",
        outline: "text-ui-foreground",
      },
      size: {
        default: "text-[11px]",
        compact: "text-uiXs shrink-0",
        tiny: "text-ui2xs",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeStyles> {}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeStyles({ variant, size }), className)}
      {...props}
    />
  ),
);

Badge.displayName = "Badge";
