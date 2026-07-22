import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/utils/cn";

const buttonStyles = cva(
  "inline-flex items-center justify-center whitespace-nowrap font-medium transition-all duration-ui disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ui-ring/50 aria-invalid:border-ui-destructive aria-invalid:ring-ui-destructive/20",
  {
    variants: {
      variant: {
        default: "bg-ui-primary text-ui-primary-foreground hover:bg-ui-primary/90",
        outline:
          "border border-ui-border bg-ui-background text-ui-foreground shadow-uiXs hover:bg-ui-accent hover:text-ui-accent-foreground",
        ghost: "hover:bg-ui-accent hover:text-ui-accent-foreground",
      },
      size: {
        default: "h-9 gap-2 rounded-uiMd px-4 py-2 text-sm has-[>svg]:px-3",
        sm: "h-8 gap-1.5 rounded-uiMd px-3 text-sm has-[>svg]:px-2.5",
        icon: "size-9 rounded-uiMd",
      },
      tone: {
        default: "",
        destructive: "text-ui-destructive hover:text-ui-destructive",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    compoundVariants: [
      {
        variant: "ghost",
        size: "icon",
        className: "h-8 w-8 gap-2",
      },
      {
        variant: "outline",
        size: "icon",
        className:
          "h-8 w-8 gap-2 border border-ui-border bg-ui-background shadow-uiXs hover:bg-ui-accent hover:text-ui-accent-foreground",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      tone: "default",
    },
  },
);

function LoadingGlyph() {
  return (
    <span
      aria-hidden="true"
      className="size-4 animate-spin rounded-uiFull border-2 border-current border-t-transparent"
    />
  );
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      tone,
      fullWidth,
      leftIcon,
      rightIcon,
      loading,
      disabled,
      children,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        buttonStyles({ variant, size, tone, fullWidth }),
        className,
      )}
      {...props}
    >
      {loading ? <LoadingGlyph /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  ),
);

Button.displayName = "Button";
