import { AlertTriangle } from "lucide-react";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export interface ErrorStateProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}

export const ErrorState = forwardRef<HTMLDivElement, ErrorStateProps>(
  ({ className, title, description, action, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-ui-destructive/20 bg-ui-destructive/5 px-6 py-12 text-center",
        className,
      )}
      {...props}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-ui-destructive/10 text-ui-destructive">
        <AlertTriangle className="size-5" />
      </div>
      <h3 className="text-base font-semibold text-ui-foreground">{title}</h3>
      {description ? (
        <p className="mt-1 max-w-md text-sm text-ui-muted-foreground">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  ),
);

ErrorState.displayName = "ErrorState";
