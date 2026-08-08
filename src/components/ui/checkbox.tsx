import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

/** Native checkbox with a label; uses the accent color for the check. */
export function Checkbox({ label, id, className, ...props }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        'text-ink-700 inline-flex cursor-pointer items-center gap-2.5 text-sm',
        className,
      )}
    >
      <input
        id={id}
        type="checkbox"
        className="border-ink-900/25 accent-signal-600 focus:ring-signal-500/40 size-4 shrink-0 rounded focus:ring-2"
        {...props}
      />
      {label}
    </label>
  );
}
