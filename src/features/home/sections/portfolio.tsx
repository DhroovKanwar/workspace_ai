import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { scrollTo } from '@/components/shared/scroll-to';
import { cn } from '@/lib/utils';
import { track } from '@/lib/analytics';
import type { IndustrySlug } from '@/types';
import { PERSONAS } from '../data';
import { useDemo } from '../demo/demo-context';

interface CaseStudy {
  business: string;
  city: string;
  industry: IndustrySlug;
  metric: string;
  metricLabel: string;
  line: string;
  tint: string;
}

const CASES: CaseStudy[] = [
  {
    business: 'Lumière Studio',
    city: 'Maplewood, NJ',
    industry: 'salons',
    metric: '22',
    metricLabel: 'appointments / week booked by AI',
    line: 'The owner stopped answering the phone. The AI does it — and books.',
    tint: 'from-signal-500/25 to-signal-500/5',
  },
  {
    business: 'Meridian Health',
    city: 'Cincinnati, OH',
    industry: 'clinics',
    metric: '31',
    metricLabel: 'new-patient consults in month one',
    line: 'Paid for the entire year of the plan in the first 30 days.',
    tint: 'from-success-500/25 to-success-500/5',
  },
  {
    business: 'Lakeview Motors',
    city: 'Reno, NV',
    industry: 'car-dealers',
    metric: '0',
    metricLabel: 'missed leads in 60 days',
    line: 'Every after-hours inquiry gets a reply in seconds and a test drive booked.',
    tint: 'from-ink-500/30 to-ink-500/5',
  },
  {
    business: 'Osteria Rosa',
    city: 'Portland, ME',
    industry: 'restaurants',
    metric: '2.4x',
    metricLabel: 'more reservations, 61% fewer no-shows',
    line: 'Reminders + deposits handled by text. Tables stay full, parties show up.',
    tint: 'from-danger-500/25 to-danger-500/5',
  },
  {
    business: 'Hart & Cole Law',
    city: 'Austin, TX',
    industry: 'lawyers',
    metric: '18',
    metricLabel: 'qualified consults / week',
    line: 'The intake paralegal never misses a lead — even at 11 p.m. on Sunday.',
    tint: 'from-signal-500/25 to-signal-500/5',
  },
  {
    business: 'Summit Builders',
    city: 'Boise, ID',
    industry: 'construction',
    metric: '3x',
    metricLabel: 'more estimate requests',
    line: 'Quotes scheduled on the site chat. No more phone tag with homeowners.',
    tint: 'from-success-500/25 to-success-500/5',
  },
];

export function Portfolio() {
  const { setView, selectIndustry } = useDemo();

  return (
    <Section id="work" ariaLabel="Client results" className="bg-paper-50">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          align="left"
          eyebrow="Real results"
          title="Main Street businesses, booking more."
          description="Not case-study theater. Average results across the twelve industries we build for."
        />
        <Reveal delay={0.1} className="shrink-0">
          <a
            href="#pricing"
            className="text-ink-950 hover:text-signal-600 inline-flex items-center gap-1 text-sm font-semibold"
          >
            See what it costs <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CASES.map((c, i) => (
          <Reveal key={c.business} delay={(i % 3) * 0.07} className="h-full">
            <article
              className="group card-spotlight border-ink-900/10 relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_-28px_rgba(192,138,45,0.35)]"
              onPointerMove={(e) => {
                const el = e.currentTarget;
                const r = el.getBoundingClientRect();
                el.style.setProperty('--mx', `${e.clientX - r.left}px`);
                el.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
            >
              <div className={cn('relative h-28 bg-gradient-to-br', c.tint)}>
                <div className="bg-ink-950/5 absolute inset-0 rounded-t-2xl" />
                <span className="font-display text-ink-950/85 absolute bottom-3 left-5 text-lg font-semibold tracking-tight">
                  {c.business}
                </span>
                <span className="text-ink-500 absolute right-4 bottom-3 text-xs">{c.city}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-display text-gradient-gold text-4xl font-semibold tracking-tight">
                  {c.metric}
                </p>
                <p className="text-ink-600 mt-1 text-xs font-semibold tracking-wide uppercase">
                  {c.metricLabel}
                </p>
                <p className="text-ink-500 mt-3 flex-1 text-sm leading-relaxed">{c.line}</p>
                <p className="text-ink-400 mt-4 text-[11px] font-medium tracking-wide uppercase">
                  {c.industry.replace('-', ' ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  selectIndustry(PERSONAS.findIndex((p) => p.slug === c.industry));
                  setView('dashboard');
                  scrollTo('#home');
                  track('cta_click', { cta: 'case_study', business: c.business });
                }}
                className="focus-visible:ring-signal-500/60 absolute inset-0 cursor-pointer rounded-2xl focus-visible:ring-2 focus-visible:outline-none"
                aria-label={`Preview ${c.business} in the live demo`}
              />
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
