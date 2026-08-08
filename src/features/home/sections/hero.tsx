import { useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CalendarCheck, Check, Star, TrendingUp } from 'lucide-react';
import { BrowserMockup } from '@/components/shared/browser-mockup';
import { GlassCard } from '@/components/shared/glass-card';
import { Noise, Spotlight } from '@/components/shared/decor';
import { scrollTo } from '@/components/shared/scroll-to';
import { SpotlightCard } from '@/components/shared/spotlight-card';
import { Button } from '@/components/ui/button';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { DemoBrowser } from '../demo/demo-browser';
import { useDemo } from '../demo/demo-context';
import { PERSONAS } from '../data';

export function Hero() {
  const reduce = useReducedMotion();
  const { persona, config, index: selectedIndex, selectIndustry } = useDemo();

  const browserRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: browserRef,
    offset: ['start end', 'end start'],
  });
  const browserY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="home"
      aria-label="Hero"
      className="bg-ink-950 text-paper-50 relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* ambient background */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="bg-signal-500/15 animate-aurora absolute -top-48 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full blur-[130px]" />
        <div className="bg-ink-600/50 animate-aurora-slow absolute top-1/3 -right-40 h-[420px] w-[420px] rounded-full blur-[110px]" />
        <div className="bg-signal-700/10 animate-aurora-slower absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full blur-[110px]" />
        <Spotlight color="#c08a2d" size={520} className="-top-10 right-1/4 opacity-40" />
      </div>
      <Noise />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* eyebrow */}
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-paper-50/80 mx-auto flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium backdrop-blur"
        >
          <span className="bg-signal-500 relative flex size-2">
            <span className="bg-signal-500 absolute inline-flex size-full animate-ping rounded-full opacity-60" />
            <span className="bg-signal-500 relative inline-flex size-2 rounded-full" />
          </span>
          Live demo — pick your industry, watch it book a customer
        </motion.p>

        {/* headline */}
        <h1 className="font-display mx-auto mt-8 max-w-4xl text-center text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          <MaskedLine delay={0.05}>Every customer, answered</MaskedLine>
          <MaskedLine delay={0.15}>
            <span className="text-gradient-gold">even at 2 a.m.</span>
          </MaskedLine>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-paper-50/60 mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed sm:text-xl"
        >
          Main Street AI builds your business a 24/7 AI receptionist that books appointments,
          answers texts, and follows up on every lead. Done for you in about a week.
        </motion.p>

        {/* live industry line */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mt-3 flex min-h-6 items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={persona.slug}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-paper-50/50 text-center text-sm"
            >
              Now demoing{' '}
              <span className="font-semibold" style={{ color: config.brand.primary }}>
                {persona.demoName}
              </span>{' '}
              · {persona.label}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button
            size="lg"
            onClick={() => {
              track('cta_click', { cta: 'hero_primary' });
              scrollTo('#cta');
            }}
          >
            Book a free demo <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-paper-50 border-white/20 bg-transparent hover:border-white/40 hover:bg-white/5"
            onClick={() => {
              track('cta_click', { cta: 'hero_pricing' });
              scrollTo('#pricing');
            }}
          >
            See pricing
          </Button>
        </motion.div>

        {/* trust row */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <div className="flex -space-x-2.5">
            {['BM', 'MW', 'SC', 'JT'].map((ini, i) => (
              <span
                key={ini}
                className={cn(
                  'font-display border-ink-950 flex size-8 items-center justify-center rounded-full border-2 text-[10px] font-semibold',
                  [
                    'bg-signal-400 text-ink-950',
                    'bg-paper-100 text-ink-700',
                    'bg-ink-700 text-paper-50',
                    'bg-success-500 text-ink-950',
                  ][i % 4],
                )}
              >
                {ini}
              </span>
            ))}
          </div>
          <p className="text-paper-50/60 text-sm">
            <span className="text-paper-50 font-semibold">320 local businesses</span> across 12
            industries already book with us
          </p>
          <span
            className="text-signal-400 flex items-center gap-1 text-sm"
            aria-label="Rated 4.9 out of 5"
          >
            <Star className="size-4 fill-current" aria-hidden="true" /> 4.9
          </span>
        </motion.div>

        {/* niche selector */}
        <NicheSelector selected={selectedIndex} onSelect={selectIndustry} />

        {/* interactive demo browser */}
        <motion.div ref={browserRef} style={reduce ? undefined : { y: browserY }}>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto mt-12 max-w-4xl"
          >
            <FloatingChips />
            <SpotlightCard dark className="rounded-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={persona.slug}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <BrowserMockup
                    dark
                    url={`mainstreet.ai/${persona.demoName.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <span className="sr-only">
                      Interactive demo of the AI Starter Pack for {persona.demoName} — browse the
                      website, chat with the AI, watch it answer a call, and see the dashboard
                      update.
                    </span>
                    <DemoBrowser />
                  </BrowserMockup>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>

            <p className="text-paper-50/40 mt-4 text-center text-xs">
              This is a live simulation of the AI Starter Pack that answers for{' '}
              <span className="text-paper-50/70">{persona.demoName}</span> — browse the site, chat,
              take a call, and watch the dashboard update.
            </p>
          </motion.div>
        </motion.div>

        {/* guarantee */}
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="text-paper-50/50 mt-8 flex items-center justify-center gap-2 text-center text-sm"
        >
          <Check
            className="bg-signal-500 text-ink-950 size-4 shrink-0 rounded-full p-0.5"
            aria-hidden="true"
          />
          <span>
            The <span className="text-paper-50 font-medium">30-day booking guarantee</span> — first
            month free if it hasn't booked a real customer.
          </span>
        </motion.p>
      </div>
    </section>
  );
}

function MaskedLine({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className="block"
        initial={reduce ? false : { y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function NicheSelector({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
      role="group"
      aria-label="Choose your industry to preview the demo"
    >
      {PERSONAS.map((p, i) => {
        const active = i === selected;
        return (
          <button
            key={p.slug}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(i)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200',
              active
                ? 'border-signal-400 bg-signal-400 text-ink-950'
                : 'text-paper-50/70 hover:text-paper-50 border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10',
            )}
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
}

function FloatingChips() {
  const { config } = useDemo();
  const brand = config.brand;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
      <GlassCard
        dark
        className="absolute -top-8 -left-10 flex items-center gap-2.5 rounded-2xl px-4 py-3"
      >
        <span
          className="flex size-8 items-center justify-center rounded-full"
          style={{ backgroundColor: brand.soft, color: brand.primary }}
        >
          <CalendarCheck className="size-4" />
        </span>
        <div>
          <p className="text-paper-50 text-xs font-semibold">New booking</p>
          <p className="text-paper-50/50 text-[11px]">
            {config.scenario.customer} · {config.scenario.slot}
          </p>
        </div>
      </GlassCard>
      <GlassCard
        dark
        className="animate-float absolute top-1/2 -right-14 flex items-center gap-2.5 rounded-2xl px-4 py-3"
      >
        <span className="bg-signal-500/20 text-signal-400 flex size-8 items-center justify-center rounded-full">
          <TrendingUp className="size-4" />
        </span>
        <div>
          <p className="text-paper-50 text-xs font-semibold">No-shows down 38%</p>
          <p className="text-paper-50/50 text-[11px]">auto-reminders on</p>
        </div>
      </GlassCard>
      <GlassCard
        dark
        className="animate-float-slow absolute -bottom-8 -left-8 flex items-center gap-2.5 rounded-2xl px-4 py-3"
      >
        <span className="bg-signal-500/20 text-signal-400 flex size-8 items-center justify-center rounded-full">
          <Star className="size-4" />
        </span>
        <div>
          <p className="text-paper-50 text-xs font-semibold">5.0 Google rating</p>
          <p className="text-paper-50/50 text-[11px]">review engine live</p>
        </div>
      </GlassCard>
    </div>
  );
}
