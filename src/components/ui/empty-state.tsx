import * as React from 'react';
import { cn } from '@/lib/utils';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

/** Friendly placeholder for lists/views with no data yet. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'border-ink-900/15 flex flex-col items-center gap-3 rounded-2xl border border-dashed px-6 py-12 text-center',
        className,
      )}
      {...props}
    >
      {icon ? (
        <div className="bg-ink-950/5 text-ink-500 flex size-12 items-center justify-center rounded-full">
          {icon}
        </div>
      ) : null}
      <h3 className="font-display text-ink-950 text-lg font-semibold">{title}</h3>
      {description ? <p className="text-ink-500 max-w-sm text-sm">{description}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
