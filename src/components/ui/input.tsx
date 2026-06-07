import { cn } from "@/lib/utils/cn";
import { forwardRef } from "react";
import styles from "./input.module.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, id, error, ...props }, ref) => (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={cn(styles.input, error && styles.inputError, className)}
        aria-invalid={error ? true : undefined}
        {...props}
      />
      {error && <p className={styles.error}>{error}</p>}
    </div>
  )
);

Input.displayName = "Input";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
    error?: string;
  }
>(({ className, label, id, error, ...props }, ref) => (
  <div className={styles.wrapper}>
    {label && (
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
    )}
    <textarea
      ref={ref}
      id={id}
      className={cn(styles.textarea, error && styles.inputError, className)}
      aria-invalid={error ? true : undefined}
      {...props}
    />
    {error && <p className={styles.error}>{error}</p>}
  </div>
));

Textarea.displayName = "Textarea";
