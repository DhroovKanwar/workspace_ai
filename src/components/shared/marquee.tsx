import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface MarqueeProps {
  children: ReactNode;
  className?: string;
  /** Animation duration in seconds. */
  duration?: number;
  direction?: 'left' | 'right';
  /** Pause on hover. */
  pauseOnHover?: boolean;
}

/**
 * Seamless infinite marquee. Content is rendered twice; the track translates
 * by -50% so the loop is imperceptible. Respects reduced motion via CSS guard.
 */
export function Marquee({
  children,
  className,
  duration = 28,
  direction = 'left',
  pauseOnHover = true,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        'group mask-fade-x flex w-full overflow-hidden',
        pauseOnHover && 'hover:[animation-play-state:paused]',
        className,
      )}
    >
      <div
        className={cn(
          'flex min-w-max shrink-0 items-center',
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
        style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
      >
        <div className="flex min-w-max items-center">{children}</div>
        <div className="flex min-w-max items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
