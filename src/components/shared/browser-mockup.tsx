import type { ReactNode } from 'react';
import { Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface BrowserMockupProps {
  children: ReactNode;
  className?: string;
  /** URL shown in the address bar. */
  url?: string;
  /** Renders a dark chrome (used on dark surfaces). */
  dark?: boolean;
}

const DOT_CLASSES = {
  red: 'bg-[#ff5f57]',
  yellow: 'bg-[#febc2e]',
  green: 'bg-[#28c840]',
} as const;

/**
 * Browser-chrome frame: traffic lights + address bar, body below.
 * Wraps the live AI demo and product screenshots in a believable product shell.
 */
export function BrowserMockup({
  children,
  className,
  url = 'mainstreet.ai/studio',
  dark = false,
}: BrowserMockupProps) {
  return (
    <div
      className={cn(
        'shadow-ink-950/20 overflow-hidden rounded-2xl border shadow-2xl',
        dark ? 'border-ink-700/60 bg-ink-900' : 'border-ink-900/10 bg-paper-50',
        className,
      )}
      style={{ boxShadow: '0 30px 60px -15px rgb(11 11 15 / 0.35)' }}
    >
      <div
        className={cn(
          'flex items-center gap-3 border-b px-4 py-3',
          dark ? 'border-ink-700/60 bg-ink-800' : 'border-ink-900/10 bg-paper-100',
        )}
      >
        <div className="flex items-center gap-1.5">
          <span className={cn('size-2.5 rounded-full', DOT_CLASSES.red)} />
          <span className={cn('size-2.5 rounded-full', DOT_CLASSES.yellow)} />
          <span className={cn('size-2.5 rounded-full', DOT_CLASSES.green)} />
        </div>
        <div
          className={cn(
            'mx-auto flex h-7 w-full max-w-md items-center gap-2 rounded-full px-3.5 text-xs',
            dark ? 'bg-ink-900 text-ink-400' : 'bg-paper-50 text-ink-500',
          )}
        >
          <Lock className="size-3 shrink-0 opacity-70" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </div>
        <div className="w-10" aria-hidden="true" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
