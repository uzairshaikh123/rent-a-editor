"use client";

import { cn } from "@/lib/utils/cn";
import { forwardRef } from "react";
import styles from "./button.module.scss";

type Variant = "primary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantClass: Record<Variant, string> = {
  primary: styles.primary,
  outline: styles.outline,
  ghost: styles.ghost,
  danger: styles.danger,
};

const sizeClass: Record<Size, string> = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(styles.root, variantClass[variant], sizeClass[size], className)}
      {...props}
    >
      {children}
    </button>
  )
);

Button.displayName = "Button";
