import { cn } from '@/lib/utils';

export interface LogoMarkProps {
  className?: string;
  /** Variant for dark or light backgrounds. */
  variant?: 'dark' | 'light';
}

/**
 * Main Street AI logomark — a storefront awning rendered as a clean monogram.
 * The "M" doubles as an awning with a gold stripe, echoing the Main Street brand.
 */
export function LogoMark({ className, variant = 'dark' }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={cn('size-8', className)}>
      <rect
        width="40"
        height="40"
        rx="10"
        className={variant === 'dark' ? 'fill-ink-950' : 'fill-paper-50'}
      />
      {/* awning stripe */}
      <rect
        x="9"
        y="12"
        width="22"
        height="3.5"
        rx="1.75"
        className={variant === 'dark' ? 'fill-signal-500' : 'fill-signal-600'}
      />
      {/* M monogram */}
      <path
        d="M11 27V18.5h3l3 5 3-5h3V27h-2.8v-5.2L17.5 27h-1l-2.7-5.2V27H11Z"
        className={variant === 'dark' ? 'fill-paper-50' : 'fill-ink-950'}
      />
    </svg>
  );
}
