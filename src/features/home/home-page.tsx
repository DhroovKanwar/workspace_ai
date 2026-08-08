import { lazy, Suspense } from 'react';
import { DemoProvider } from './demo/demo-context';
import { Navbar } from './sections/navbar';
import { Hero } from './sections/hero';
import { Metrics } from './sections/metrics';
import { Services } from './sections/services';

// Below-fold sections are code-split: their chunks load in parallel right
// after the hero paints, so first render stays fast without a visible gap.
const BeforeAfter = lazy(() =>
  import('./sections/before-after').then((m) => ({ default: m.BeforeAfter })),
);
const Portfolio = lazy(() =>
  import('./sections/portfolio').then((m) => ({ default: m.Portfolio })),
);
const Pricing = lazy(() => import('./sections/pricing').then((m) => ({ default: m.Pricing })));
const Testimonials = lazy(() =>
  import('./sections/testimonials').then((m) => ({ default: m.Testimonials })),
);
const Faq = lazy(() => import('./sections/faq').then((m) => ({ default: m.Faq })));
const Cta = lazy(() => import('./sections/cta').then((m) => ({ default: m.Cta })));
const Footer = lazy(() => import('./sections/footer').then((m) => ({ default: m.Footer })));

/**
 * The Main Street AI landing page — a single conversion narrative:
 * hero demo → proof → what's included → cost of missing → results →
 * pricing → trust → objections → close. Wrapped in DemoProvider so every
 * live widget shares the same industry + dashboard state.
 */
export function HomePage() {
  return (
    <DemoProvider>
      <Navbar />
      <div>
        <Hero />
        <Metrics />
        <Services />
        <Suspense fallback={null}>
          <BeforeAfter />
          <Portfolio />
          <Pricing />
          <Testimonials />
          <Faq />
          <Cta />
          <Footer />
        </Suspense>
      </div>
    </DemoProvider>
  );
}
