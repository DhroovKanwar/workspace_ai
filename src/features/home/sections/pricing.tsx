import type { CSSProperties } from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { scrollTo } from '@/components/shared/scroll-to';
import { Button } from '@/components/ui/button';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { PRICING } from '../data';
export function Pricing() {
  return (
    <Section id="pricing" ariaLabel="Pricing" className="bg-ink-950">
      <SectionHeading
        tone="dark"
        eyebrow="Simple pricing"
        title="A setup fee, then less than one booked customer a month."
        description="One-time build. Month-to-month after that. Cancel anytime — we win by booking you customers, not by locking you in."
      />

      <div className="mt-14 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-0">
        {PRICING.map((tier, i) => (
          <Reveal key={tier.id} delay={i * 0.08} className="h-full">
            <article
              className={cn(
                'flex h-full flex-col rounded-3xl p-7 transition-all duration-300',
                tier.featured
                  ? 'premium-card bg-ink-900 shadow-[0_0_0_1px_rgba(192,138,45,0.35)] hover:shadow-[0_30px_80px_-30px_rgba(192,138,45,0.5)] lg:relative lg:z-10 lg:-my-4 lg:scale-[1.03] lg:p-9'
                  : 'bg-ink-900/60 hover:bg-ink-900/80 border border-white/10 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]',
              )}
              style={
                tier.featured ? ({ '--premium-card-bg': '#16161f' } as CSSProperties) : undefined
              }
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-paper-50 text-xl font-semibold tracking-tight">
                    {tier.name}
                  </h3>
                  <p className="text-paper-50/50 mt-1.5 max-w-[26ch] text-sm leading-relaxed">
                    {tier.tagline}
                  </p>
                </div>
                {tier.featured ? (
                  <span className="bg-signal-500 text-ink-950 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase">
                    Most popular
                  </span>
                ) : null}
              </div>

              <div className="mt-8 flex items-baseline gap-2">
                <span className="font-display text-paper-50 text-5xl font-semibold tracking-tight">
                  {tier.monthly}
                </span>
                <span className="text-paper-50/50 text-sm">/mo</span>
              </div>
              <p className="text-paper-50/50 mt-1 text-sm">
                + <span className="text-paper-50 font-medium">{tier.setup}</span> one-time setup
              </p>
              {tier.monthlyNote ? (
                <p className="text-signal-400 mt-1 text-xs font-semibold">{tier.monthlyNote}</p>
              ) : null}

              <ul className="mt-7 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="text-paper-50/80 flex items-start gap-2.5 text-sm">
                    <Check
                      className={cn(
                        'mt-0.5 size-4 shrink-0',
                        tier.featured ? 'text-signal-400' : 'text-paper-50/40',
                      )}
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={tier.featured ? 'primary' : 'outline'}
                className={cn(
                  'mt-8 w-full',
                  !tier.featured &&
                    'text-paper-50 border-white/20 bg-transparent hover:border-white/40 hover:bg-white/5',
                )}
                onClick={() => {
                  track('cta_click', { cta: 'pricing', tier: tier.id });
                  scrollTo('#cta');
                }}
              >
                {tier.cta}
                {tier.featured ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
              </Button>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal
        delay={0.2}
        className="mt-12 flex flex-col items-center justify-center gap-3 text-center"
      >
        <p className="text-paper-50/60 flex items-center gap-2 text-sm">
          <ShieldCheck className="text-signal-400 size-4 shrink-0" aria-hidden="true" />
          <span>
            <span className="text-paper-50 font-medium">30-day booking guarantee.</span> If your AI
            hasn't booked a real customer in 30 days, your first month is free.
          </span>
        </p>
        <p className="text-paper-50/40 text-xs">No contracts. No setup surprises. Prices in USD.</p>
      </Reveal>
    </Section>
  );
}
