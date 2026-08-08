import type { ElementType, ReactNode } from 'react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/shared/reveal';
import { cn } from '@/lib/utils';

export interface SectionProps {
  children: ReactNode;
  className?: string;
  /** Semantic element rendered (section/header/footer). */
  as?: ElementType;
  /** Page-region landmark id for nav anchor + skip link. */
  id?: string;
  /** Screen-reader-only name for the landmark. */
  ariaLabel?: string;
}

/** Shared landing-section shell: optional landmark semantics + consistent rhythm. */
export function Section({
  children,
  className,
  as: Comp = 'section',
  id,
  ariaLabel,
}: SectionProps) {
  return (
    <Comp id={id} aria-label={ariaLabel} className={cn('relative py-20 sm:py-28', className)}>
      <Container>{children}</Container>
    </Comp>
  );
}

/** Eyebrow + headline + description inside a Section, wrapped in Reveal. */
export interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  /** `dark` for ink backgrounds, `light` (default) for paper. */
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  const dark = tone === 'dark';
  return (
    <Reveal
      className={cn(
        'flex max-w-3xl flex-col gap-5',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            'flex items-center gap-3 text-xs font-semibold tracking-[0.24em] uppercase',
            dark ? 'text-signal-300' : 'text-signal-600',
          )}
        >
          <span
            aria-hidden="true"
            className="from-signal-500 h-px w-8 bg-gradient-to-r to-transparent"
          />
          {eyebrow}
          {align === 'center' ? (
            <span
              aria-hidden="true"
              className="from-signal-500 h-px w-8 bg-gradient-to-l to-transparent"
            />
          ) : null}
        </span>
      ) : null}
      <h2
        className={cn(
          'font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]',
          dark ? 'text-paper-50' : 'text-ink-950',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'max-w-2xl text-base leading-relaxed sm:text-lg',
            dark ? 'text-paper-50/60' : 'text-ink-500',
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
