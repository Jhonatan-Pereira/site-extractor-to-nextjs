import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/utils/cn";

const iconButtonStyles = cva(
  "inline-flex items-center justify-center rounded-uiMd text-sm font-medium transition-all duration-ui outline-none focus-visible:ring-[3px] focus-visible:ring-ui-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        ghost: "hover:bg-ui-accent hover:text-ui-accent-foreground",
        outline:
          "border border-ui-border bg-ui-background shadow-uiXs hover:bg-ui-accent hover:text-ui-accent-foreground",
      },
      tone: {
        default: "",
        destructive: "text-ui-destructive hover:text-ui-destructive",
      },
      size: {
        sm: "h-8 w-8",
        default: "size-9",
      },
    },
    defaultVariants: {
      variant: "ghost",
      tone: "default",
      size: "sm",
    },
  },
);

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonStyles> {
  "aria-label": string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, tone, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(iconButtonStyles({ variant, tone, size }), className)}
      {...props}
    />
  ),
);

IconButton.displayName = "IconButton";
