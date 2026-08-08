import { Star } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { scrollTo } from '@/components/shared/scroll-to';
import { cn } from '@/lib/utils';
import { track } from '@/lib/analytics';
import { PERSONAS, TESTIMONIALS } from '../data';
import { useDemo } from '../demo/demo-context';

export function Testimonials() {
  const { setView, selectIndustry } = useDemo();

  return (
    <Section id="testimonials" ariaLabel="Testimonials" className="bg-paper-50">
      <SectionHeading
        eyebrow="Owners, not actors"
        title="They answer their own phones. They know the difference."
        description="Every system is built for a real business owner. Here's what happens when the AI goes live."
      />

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08} className="h-full">
            <figure
              className="group card-spotlight border-ink-900/10 relative flex h-full cursor-pointer flex-col rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_-28px_rgba(192,138,45,0.3)]"
              onPointerMove={(e) => {
                const el = e.currentTarget;
                const r = el.getBoundingClientRect();
                el.style.setProperty('--mx', `${e.clientX - r.left}px`);
                el.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
            >
              <div
                className="text-signal-500 flex items-center gap-0.5"
                aria-label="Rated 5 out of 5"
              >
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="text-ink-900 mt-4 flex-1 text-[15px] leading-relaxed">
                “{t.quote}”
              </blockquote>
              <figcaption className="border-ink-900/5 mt-6 flex items-center gap-3 border-t pt-5">
                <span
                  className={cn(
                    'font-display text-ink-950 flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                    'bg-signal-500/15',
                  )}
                >
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <div className="min-w-0">
                  <p className="text-ink-950 text-sm font-semibold">{t.name}</p>
                  <p className="text-ink-500 truncate text-xs">
                    {t.role} · {t.business}
                  </p>
                </div>
                <span className="bg-success-500/10 text-success-600 ml-auto shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap">
                  {t.result}
                </span>
              </figcaption>
              <button
                type="button"
                onClick={() => {
                  selectIndustry(PERSONAS.findIndex((p) => p.slug === t.industry));
                  setView(t.view);
                  scrollTo('#home');
                  track('cta_click', { cta: 'testimonial', business: t.business });
                }}
                className="focus-visible:ring-signal-500/60 absolute inset-0 cursor-pointer rounded-2xl focus-visible:ring-2 focus-visible:outline-none"
                aria-label={`See ${t.business}'s AI demo`}
              />
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
