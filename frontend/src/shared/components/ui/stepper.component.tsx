import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/shared/utils/cn";

export interface StepperStep {
  label: string;
  description?: string;
}

export interface StepperProps extends HTMLAttributes<HTMLDivElement> {
  steps: StepperStep[];
  currentStep: number;
}

export const Stepper = forwardRef<HTMLDivElement, StepperProps>(
  ({ className, steps, currentStep, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-start", className)} {...props}>
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isComplete = index < currentStep;

        return (
          <div key={step.label} className="flex min-w-0 flex-1 items-start">
            <div className="flex min-w-[80px] flex-col items-center gap-2">
              <div
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300",
                  isActive || isComplete
                    ? "bg-ui-primary text-ui-primary-foreground ring-4 ring-ui-primary/20"
                    : "border border-ui-border bg-ui-card text-ui-muted-foreground",
                )}
              >
                <span>{index + 1}</span>
              </div>
              <span
                className={cn(
                  "text-center text-xs font-medium transition-colors duration-300",
                  isActive ? "text-ui-primary" : "text-ui-muted-foreground",
                )}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 ? (
              <div
                className={cn(
                  "mx-2 mt-5 h-0.5 flex-1 transition-colors duration-300",
                  isComplete ? "bg-ui-primary" : "bg-ui-border",
                )}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  ),
);

Stepper.displayName = "Stepper";
