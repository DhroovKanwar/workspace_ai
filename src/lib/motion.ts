import type { Transition, Variants } from 'framer-motion';

/** Signature easing curve — linear-ish glide, tuned to match Lenis drift. */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Slightly slower entrance curve for large surfaces (hero, browser, panels). */
export const EASE_SOFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const spring: Transition = { type: 'spring', stiffness: 260, damping: 26, mass: 1 };

export const fadeIn: Transition = { duration: 0.7, ease: EASE };

/** Fade + rise used by the Reveal primitive. */
export const fadeUp = (offset = 24): Variants => ({
  hidden: { opacity: 0, y: offset },
  visible: { opacity: 1, y: 0, transition: fadeIn },
});

/** Parent orchestrator for staggered children (aim for 0.06–0.1 step). */
export const staggerParent = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

/** Child of a stagger container. */
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: fadeIn },
};

/** Masked line reveal — text rises inside an overflow clip. */
export const lineMask: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: fadeIn },
};

/** Scale-in used for floating objects and small chips. */
export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: spring },
};

/** Shared viewport config for whileInView animations. */
export const VIEWPORT = { once: true, margin: '-80px' } as const;
