import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/shared/utils/cn";

export const FormFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex justify-end border-t border-ui-border pt-4", className)}
      {...props}
    />
  ),
);

FormFooter.displayName = "FormFooter";
