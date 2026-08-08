import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, CalendarCheck, Check } from 'lucide-react';
import { GlassCard } from '@/components/shared/glass-card';
import { Noise, Spotlight } from '@/components/shared/decor';
import { Reveal } from '@/components/shared/reveal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { track } from '@/lib/analytics';
import type { IndustrySlug } from '@/types';
import { PERSONAS } from '../data';
import { useDemo } from '../demo/demo-context';

const NEXT_STEPS = [
  {
    step: '1',
    title: '20-minute demo call',
    body: 'We show you exactly what your AI would say to your customers — using your business.',
  },
  {
    step: '2',
    title: 'We build it for you',
    body: 'Site, AI, booking, follow-ups. You approve the tone before anything goes live.',
  },
  {
    step: '3',
    title: 'You approve, it goes live',
    body: 'About a week from kickoff. If it hasn\u2019t booked a customer in 30 days, month one is free.',
  },
];

export function Cta() {
  const { selectIndustry } = useDemo();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    track('lead_submitted', {
      business: data.get('business'),
      industry: data.get('industry'),
    });
    setSubmitted(true);
  };

  return (
    <section
      id="cta"
      aria-label="Get started"
      className="bg-ink-950 relative overflow-hidden py-20 sm:py-28"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="bg-signal-500/15 animate-aurora absolute top-1/2 left-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]" />
        <Spotlight
          color="#c08a2d"
          size={560}
          className="top-0 left-1/2 -translate-x-1/2 opacity-40"
        />
      </div>
      <Noise />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <span className="text-signal-400 flex items-center gap-3 text-xs font-semibold tracking-[0.24em] uppercase">
            <span
              aria-hidden="true"
              className="from-signal-500 h-px w-8 bg-gradient-to-r to-transparent"
            />
            Ready when you are
          </span>
          <h2 className="font-display text-paper-50 mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Let's build the business that{' '}
            <span className="text-gradient-gold">never misses a customer.</span>
          </h2>
          <p className="text-paper-50/60 mt-4 max-w-lg text-lg leading-relaxed">
            Book a free demo. No decks, no pressure — just your business, answered at 2 a.m.
          </p>

          <ol className="mt-10 space-y-6">
            {NEXT_STEPS.map((s) => (
              <li key={s.step} className="flex gap-4">
                <span className="font-display text-signal-400 border-signal-400/30 flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-bold">
                  {s.step}
                </span>
                <div>
                  <p className="text-paper-50 font-semibold">{s.title}</p>
                  <p className="text-paper-50/50 mt-0.5 text-sm leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.15}>
          <GlassCard dark className="rounded-3xl p-7 sm:p-9">
            {submitted ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <span className="bg-success-500/15 text-success-500 flex size-14 items-center justify-center rounded-full">
                  <Check className="size-7" aria-hidden="true" />
                </span>
                <h3 className="font-display text-paper-50 mt-5 text-2xl font-semibold">
                  You're on the list.
                </h3>
                <p className="text-paper-50/60 mt-2 max-w-sm text-sm leading-relaxed">
                  A real human (not a bot — we promise) will reach out within one business day to
                  schedule your demo.
                </p>
              </div>
            ) : (
              <>
                <p className="font-display text-paper-50 text-xl font-semibold">
                  Book my free demo
                </p>
                <p className="text-paper-50/50 mt-1 text-sm">
                  Takes 30 seconds. Replies within one business day.
                </p>
                <form onSubmit={onSubmit} className="mt-7 space-y-4">
                  <div>
                    <label
                      htmlFor="business"
                      className="text-paper-50/70 mb-1.5 block text-xs font-medium"
                    >
                      Business name
                    </label>
                    <Input
                      id="business"
                      name="business"
                      required
                      autoComplete="organization"
                      placeholder="Lumière Studio"
                      className="text-paper-50 placeholder:text-paper-50/30 border-white/10 bg-white/[0.06]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="text-paper-50/70 mb-1.5 block text-xs font-medium"
                    >
                      Work email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@yourbusiness.com"
                      className="text-paper-50 placeholder:text-paper-50/30 border-white/10 bg-white/[0.06]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="industry"
                      className="text-paper-50/70 mb-1.5 block text-xs font-medium"
                    >
                      Your industry
                    </label>
                    <Select
                      name="industry"
                      required
                      onValueChange={(v) =>
                        selectIndustry(PERSONAS.findIndex((p) => p.slug === (v as IndustrySlug)))
                      }
                    >
                      <SelectTrigger
                        id="industry"
                        className="text-paper-50 data-[placeholder]:text-paper-50/30 border-white/10 bg-white/[0.06]"
                      >
                        <SelectValue placeholder="Select an industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {PERSONAS.map((p) => (
                          <SelectItem key={p.slug} value={p.slug}>
                            {p.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" size="lg" className="w-full">
                    Book my free demo <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                  <p className="text-paper-50/40 flex items-center justify-center gap-1.5 text-center text-xs">
                    <CalendarCheck className="size-3.5" aria-hidden="true" />
                    No contracts. No spam. Cancel anytime.
                  </p>
                </form>
              </>
            )}
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
