import * as React from 'react';
import { cn } from '@/lib/utils';

/** Loading placeholder. */
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('bg-ink-950/10 animate-pulse rounded-xl', className)} {...props} />;
}
