import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/utils/cn";

const textareaStyles = cva(
  "flex w-full rounded-uiMd border border-ui-input bg-transparent px-3 py-2 text-base text-ui-foreground placeholder:text-ui-muted-foreground shadow-uiXs transition-[color,box-shadow] duration-ui outline-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-ui-ring focus-visible:ring-[3px] focus-visible:ring-ui-ring/50 aria-invalid:border-ui-destructive aria-invalid:ring-[3px] aria-invalid:ring-ui-destructive/20 md:text-sm",
  {
    variants: {
      size: {
        default: "min-h-[100px]",
        lg: "min-h-[120px]",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaStyles> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, size, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(textareaStyles({ size }), className)}
      {...props}
    />
  ),
);

Textarea.displayName = "Textarea";
