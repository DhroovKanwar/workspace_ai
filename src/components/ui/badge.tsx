import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide',
  {
    variants: {
      variant: {
        default: 'border-ink-900/10 bg-ink-950 text-paper-50',
        outline: 'border-ink-900/15 bg-transparent text-ink-950',
        gold: 'border-signal-500/40 bg-signal-500/10 text-signal-700',
        muted: 'border-ink-900/10 bg-ink-950/5 text-ink-600',
        success: 'border-success-500/30 bg-success-500/10 text-success-600',
        danger: 'border-danger-500/30 bg-danger-500/10 text-danger-600',
      },
    },
    defaultVariants: {
      variant: 'outline',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
