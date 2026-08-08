import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
}

/**
 * The canonical section heading: eyebrow → display headline → description.
 * Enforces the visual hierarchy used across every page section.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  as: Comp = 'h2',
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <p className="text-signal-600 text-xs font-semibold tracking-[0.2em] uppercase">
          {eyebrow}
        </p>
      ) : null}
      <Comp className="font-display text-ink-950 text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </Comp>
      {description ? (
        <p className="text-ink-500 max-w-2xl text-base leading-relaxed sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
