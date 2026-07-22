import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export interface FormSectionProps
  extends Omit<HTMLAttributes<HTMLFieldSetElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
}

export const FormSection = forwardRef<HTMLFieldSetElement, FormSectionProps>(
  ({ className, title, description, children, ...props }, ref) => (
    <fieldset
      ref={ref}
      className={cn("space-y-4 rounded-xl border border-ui-border bg-ui-card p-5", className)}
      {...props}
    >
      <div className="space-y-1">
        <legend className="text-base font-semibold">{title}</legend>
        {description ? (
          <p className="text-sm text-ui-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </fieldset>
  ),
);

FormSection.displayName = "FormSection";
