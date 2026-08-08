import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import { useSyncExternalStore } from 'react';
import Lenis from 'lenis';
import { useMediaQuery } from '@/hooks/use-media-query';

const LenisContext = createContext<Lenis | null>(null);

export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

type Listener = () => void;

/** Module-level store so the instance survives provider re-renders. */
const listeners = new Set<Listener>();
let instance: Lenis | null = null;

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): Lenis | null {
  return instance;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function setInstance(next: Lenis | null) {
  if (instance === next) return;
  if (instance) instance.destroy();
  instance = next;
  (globalThis as { __lenis?: Lenis }).__lenis = next ?? undefined;
  notify();
}

/**
 * Boots Lenis smooth scroll and exposes the instance for scrollTo() and
 * scroll-linked animations. Disabled under reduced-motion.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const lenis = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const frameRef = useRef(0);

  useEffect(() => {
    if (reducedMotion) {
      setInstance(null);
      return;
    }

    const next = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      smoothWheel: true,
    });
    setInstance(next);

    const raf = (time: number) => {
      next.raf(time);
      frameRef.current = requestAnimationFrame(raf);
    };
    frameRef.current = requestAnimationFrame(raf);

    return () => cancelAnimationFrame(frameRef.current);
  }, [reducedMotion]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
