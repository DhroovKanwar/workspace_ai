import * as React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cn } from '@/lib/utils';

export const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(function Label({ className, ...props }, ref) {
  return (
    <LabelPrimitive.Root
      ref={ref}
      className={cn(
        'text-ink-900 text-sm leading-none font-medium peer-disabled:cursor-not-allowed',
        className,
      )}
      {...props}
    />
  );
});

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
}

/** Form field wrapper: label + control + hint/error messaging. */
export function Field({
  label,
  htmlFor,
  hint,
  error,
  required,
  children,
  className,
  ...props
}: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)} {...props}>
      {label ? (
        <Label htmlFor={htmlFor}>
          {label}
          {required ? <span className="text-signal-600 ml-0.5">*</span> : null}
        </Label>
      ) : null}
      {children}
      {error ? (
        <p
          id={htmlFor ? `${htmlFor}-error` : undefined}
          role="alert"
          className="text-danger-500 text-sm"
        >
          {error}
        </p>
      ) : hint ? (
        <p className="text-ink-400 text-sm">{hint}</p>
      ) : null}
    </div>
  );
}
