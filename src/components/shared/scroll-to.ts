import type Lenis from 'lenis';

/**
 * Smoothly scrolls to a selector. Prefers the active Lenis instance so the
 * scroll joins the eased drift; falls back to native scrollIntoView.
 */
export function scrollTo(target: string | HTMLElement, options?: { offset?: number }) {
  const lenis = (globalThis as { __lenis?: Lenis }).__lenis;
  const offset = options?.offset ?? 0;

  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.4 });
    return;
  }

  if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (!el) return;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth',
    });
    return;
  }

  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - offset,
    behavior: 'smooth',
  });
}
