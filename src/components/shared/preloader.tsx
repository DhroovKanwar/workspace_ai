import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LogoMark } from './logo-mark';
import { EASE } from '@/lib/motion';

/**
 * Brief brand preloader — monogram, wordmark and a gold sweep, then a soft
 * blur-out. Never blocks interaction longer than a beat and honors reduced
 * motion (renders nothing meaningful, exits instantly).
 */
export function Preloader() {
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), reduce ? 50 : 700);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          key="preloader"
          aria-hidden="true"
          className="bg-ink-950 fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6"
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <LogoMark variant="dark" className="size-12" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 12, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.35em' }}
            transition={{ delay: 0.12, duration: 0.6, ease: EASE }}
            className="font-display text-paper-50/90 text-sm font-semibold uppercase"
          >
            Main Street AI
          </motion.p>
          <div className="h-px w-40 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="from-signal-300 via-signal-500 to-signal-600 h-full w-1/2 bg-gradient-to-r"
              initial={{ x: '-100%' }}
              animate={{ x: '300%' }}
              transition={{ duration: 0.9, ease: EASE }}
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
