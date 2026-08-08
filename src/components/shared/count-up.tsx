import { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export interface CountUpProps {
  /** Final number. */
  value: number;
  /** Decimals to display (e.g. 1 for "4.9"). */
  decimals?: number;
  /** Thousands separator. */
  format?: boolean;
  className?: string;
}

/**
 * Animates a number from 0 to `value` when scrolled into view.
 * Reduced motion renders the final value directly.
 */
export function CountUp({ value, decimals = 0, format = true, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 70, damping: 24, mass: 1 });
  const [display, setDisplay] = useState(() => formatNumber(value, decimals, format));

  useEffect(() => {
    if (!inView || reduce) return;
    motionValue.set(value);
  }, [inView, reduce, value, motionValue]);

  useEffect(() => {
    if (reduce) return;
    return spring.on('change', (latest) => {
      setDisplay(formatNumber(latest, decimals, format));
    });
  }, [spring, decimals, format, reduce]);

  if (reduce) {
    return (
      <span ref={ref} className={className}>
        {formatNumber(value, decimals, format)}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

function formatNumber(value: number, decimals: number, format: boolean): string {
  const fixed = value.toFixed(decimals);
  if (!format || decimals > 0) return fixed;
  return Number(fixed).toLocaleString('en-US');
}
