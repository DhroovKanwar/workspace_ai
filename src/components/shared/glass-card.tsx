import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Glass panel for dark surfaces. */
  dark?: boolean;
}

/**
 * Frosted-glass surface used on the hero demo panel, floating chips, and the
 * overlaid CTA cards. The blur lives behind a translucent ink/paper tint.
 */
export function GlassCard({ className, dark = false, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        'border backdrop-blur-xl',
        dark
          ? 'border-white/10 bg-white/[0.06] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]'
          : 'border-ink-950/10 bg-paper-50/70 shadow-[0_20px_50px_-20px_rgba(11,11,15,0.15)]',
        className,
      )}
      {...props}
    />
  );
}
