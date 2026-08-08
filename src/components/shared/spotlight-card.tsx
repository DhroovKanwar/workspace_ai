import { useRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Dark-surface variant uses the warmer glow. */
  dark?: boolean;
  children: ReactNode;
}

/**
 * Card whose soft radial highlight follows the pointer. Driven by CSS custom
 * properties set via ref, so pointer movement never re-renders React.
 */
export function SpotlightCard({ className, dark = false, children, ...props }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={cn('card-spotlight', dark && 'card-spotlight-dark', className)}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
      {...props}
    >
      {children}
    </div>
  );
}
