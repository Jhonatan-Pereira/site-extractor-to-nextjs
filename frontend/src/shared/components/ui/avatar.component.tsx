import { forwardRef, type HTMLAttributes, type ImgHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/utils/cn";

const avatarStyles = cva(
  "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-uiFull bg-ui-primary/10 font-semibold text-ui-primary",
  {
    variants: {
      size: {
        sm: "h-8 w-8 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-16 w-16 text-lg",
      },
    },
    defaultVariants: {
      size: "sm",
    },
  },
);

export interface AvatarProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarStyles> {
  src?: string;
  alt?: string;
  fallback?: string;
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, size, src, alt, fallback, children, ...props }, ref) => (
    <div ref={ref} className={cn(avatarStyles({ size }), className)} {...props}>
      {src ? (
        <img
          src={src}
          alt={alt ?? ""}
          className="h-full w-full object-cover"
        />
      ) : fallback ? (
        <span>{fallback}</span>
      ) : (
        children
      )}
    </div>
  ),
);

Avatar.displayName = "Avatar";

export type AvatarImageProps = ImgHTMLAttributes<HTMLImageElement>;
