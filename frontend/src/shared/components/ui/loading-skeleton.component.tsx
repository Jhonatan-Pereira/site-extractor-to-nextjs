import { forwardRef, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/utils/cn";

const skeletonStyles = cva("bg-ui-accent animate-pulse rounded-md", {
  variants: {
    variant: {
      line: "h-4 w-full",
      title: "h-8 w-48",
      icon: "h-8 w-8 rounded-lg",
      avatar: "h-10 w-10 rounded-full",
      panel: "w-full rounded-lg",
      tableRow: "h-4 w-full rounded-md",
    },
  },
  defaultVariants: {
    variant: "line",
  },
});

export interface LoadingSkeletonProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonStyles> {}

export const LoadingSkeleton = forwardRef<HTMLDivElement, LoadingSkeletonProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="skeleton"
      className={cn(skeletonStyles({ variant }), className)}
      {...props}
    />
  ),
);

LoadingSkeleton.displayName = "LoadingSkeleton";
