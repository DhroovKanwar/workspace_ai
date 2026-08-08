import * as React from 'react';
import { cn } from '@/lib/utils';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  src?: string;
}

/** Initials avatar with optional image. */
export function Avatar({ name, src, className, ...props }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <span
      className={cn(
        'bg-ink-950/10 font-display text-ink-700 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold',
        className,
      )}
      {...props}
    >
      {src ? (
        <img src={src} alt={name} className="size-full rounded-full object-cover" />
      ) : (
        initials
      )}
    </span>
  );
}
