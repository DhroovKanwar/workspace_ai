import * as React from 'react';
import { cn } from '@/lib/utils';

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: React.ReactNode;
  delta?: string;
  hint?: string;
  tone?: 'default' | 'gold';
}

/** Outcome metric block used in pricing, proof and dashboard cards. */
export function Stat({
  label,
  value,
  delta,
  hint,
  tone = 'default',
  className,
  ...props
}: StatProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)} {...props}>
      <span className="text-ink-500 text-sm">{label}</span>
      <span
        className={cn(
          'font-display text-4xl font-semibold tracking-tight',
          tone === 'gold' ? 'text-signal-600' : 'text-ink-950',
        )}
      >
        {value}
      </span>
      {delta ? <span className="text-success-600 text-sm font-medium">{delta}</span> : null}
      {hint ? <span className="text-ink-400 text-sm">{hint}</span> : null}
    </div>
  );
}
