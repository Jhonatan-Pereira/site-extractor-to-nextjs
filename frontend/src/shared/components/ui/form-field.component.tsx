"use client";
// useId vincula label, helper e erro sem exigir ids manuais

import { useId, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

import { Label } from "./label.component";

export interface FormFieldRenderProps {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
}

export interface FormFieldProps {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: (props: FormFieldRenderProps) => ReactNode;
}

export function FormField({
  label,
  helperText,
  error,
  required,
  className,
  children,
}: FormFieldProps) {
  const id = useId();
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const describedBy = error ? errorId : helperText ? helperId : undefined;

  return (
    <div className={cn("space-y-2", className)}>
      {label ? (
        <Label htmlFor={id} required={required}>
          {label}
        </Label>
      ) : null}
      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
      })}
      {error ? (
        <p id={errorId} className="text-xs text-ui-destructive">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-ui-muted-foreground">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
