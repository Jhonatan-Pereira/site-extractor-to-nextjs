import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/shared/utils/cn";

export const FormTwoColumn = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2", className)}
      {...props}
    />
  ),
);

FormTwoColumn.displayName = "FormTwoColumn";
