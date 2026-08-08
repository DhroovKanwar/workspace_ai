import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE } from '@/lib/motion';

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Rise distance in px. */
  y?: number;
  /** Delay in seconds before the reveal starts. */
  delay?: number;
  as?: 'div' | 'section' | 'header' | 'figure' | 'li' | 'span';
}

/**
 * Scroll-triggered fade-up primitive. Every landing section wraps content
 * in Reveal so motion stays consistent and respects reduced motion.
 */
export function Reveal({ children, className, y = 24, delay = 0, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      initial={reduce ? false : { opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.75, ease: EASE, delay }}
      className={className}
    >
      {children}
    </Comp>
  );
}
