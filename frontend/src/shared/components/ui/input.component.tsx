import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/utils/cn";

const inputStyles = cva(
  "w-full min-w-0 border border-ui-input bg-transparent text-ui-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ui-foreground placeholder:text-ui-muted-foreground selection:bg-ui-primary selection:text-ui-primary-foreground shadow-uiXs transition-[color,box-shadow] duration-ui outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-ui-ring focus-visible:ring-[3px] focus-visible:ring-ui-ring/50 aria-invalid:border-ui-destructive aria-invalid:ring-[3px] aria-invalid:ring-ui-destructive/20",
  {
    variants: {
      size: {
        default: "h-9 rounded-uiMd px-3 py-1 text-base md:text-sm",
      },
      withLeftIcon: {
        true: "ps-9",
      },
      withRightIcon: {
        true: "pe-9",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputStyles> {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, leftIcon, rightIcon, ...props }, ref) => {
    const withLeftIcon = Boolean(leftIcon);
    const withRightIcon = Boolean(rightIcon);

    if (!withLeftIcon && !withRightIcon) {
      return (
        <input
          ref={ref}
          className={cn(inputStyles({ size }), className)}
          {...props}
        />
      );
    }

    return (
      <div className={cn("relative", className)}>
        {withLeftIcon ? (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ui-muted-foreground">
            {leftIcon}
          </span>
        ) : null}
        <input
          ref={ref}
          className={inputStyles({ size, withLeftIcon, withRightIcon })}
          {...props}
        />
        {withRightIcon ? (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-ui-muted-foreground">
            {rightIcon}
          </span>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
