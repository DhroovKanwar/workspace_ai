import { useEffect, useRef, useState } from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  /** Format with thousands separators / decimals. */
  format?: boolean;
  decimals?: number;
  className?: string;
}

/**
 * Smoothly animates toward `value` whenever it changes (bookings, revenue…).
 * Reduced motion renders the final value directly.
 */
export function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  format = true,
  decimals = 0,
  className,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 110, damping: 26, mass: 1 });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!reduce) motionValue.set(value);
  }, [value, reduce, motionValue]);

  useEffect(() => {
    if (reduce) return;
    return spring.on('change', (latest) => setDisplay(formatNumber(latest, decimals, format)));
  }, [spring, decimals, format, reduce]);

  if (reduce) {
    return (
      <span ref={ref} className={className}>
        {prefix}
        {formatNumber(value, decimals, format)}
        {suffix}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

function formatNumber(value: number, decimals: number, format: boolean): string {
  if (!format) return value.toFixed(decimals);
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
