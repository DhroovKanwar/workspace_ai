import type { ComponentType } from 'react';
import {
  ArrowUpRight,
  Bot,
  CalendarClock,
  Globe,
  MessageSquareText,
  Phone,
  Search,
  Send,
  Star,
} from 'lucide-react';
import { Marquee } from '@/components/shared/marquee';
import { Reveal } from '@/components/shared/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { scrollTo } from '@/components/shared/scroll-to';
import { cn } from '@/lib/utils';
import { PERSONAS } from '../data';
import { useDemo, type DemoView } from '../demo/demo-context';

interface Service {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
  span?: string;
  visual?: 'chat' | 'browser' | 'wave';
  tag?: string;
}

const SERVICES: Service[] = [
  {
    icon: Bot,
    title: 'AI Receptionist',
    description:
      'A trained AI that answers in your voice, on your website, WhatsApp, and Instagram — instantly qualifying and booking leads instead of leaving them on read.',
    span: 'md:row-span-2',
    visual: 'chat',
    tag: 'Always on',
  },
  {
    icon: Globe,
    title: 'AI Website',
    description:
      'A fast, conversion-focused site that turns visits into bookings — designed in your brand, built to rank.',
    visual: 'browser',
  },
  {
    icon: CalendarClock,
    title: 'Smart Booking',
    description: 'Appointments, reservations, and estimates synced straight to your calendar.',
  },
  {
    icon: Send,
    title: 'AI Follow-ups',
    description: 'No-show-cutting reminders and replies that chase every lead until they decide.',
  },
  {
    icon: Star,
    title: 'Review Engine',
    description: 'Happy customers are asked automatically — 5-star reviews pour in on their own.',
  },
  {
    icon: Phone,
    title: 'Voice AI Receptionist',
    description:
      'The phone keeps ringing and someone always picks up — the AI answers, books, and transfers.',
    visual: 'wave',
    span: 'md:col-span-1',
  },
  {
    icon: Search,
    title: 'Local SEO',
    description:
      'Show up when your town searches for what you do. Google Business, maps, and citations handled.',
  },
  {
    icon: MessageSquareText,
    title: 'One Unified Inbox',
    description:
      'Text, WhatsApp, Instagram, voicemail — every conversation in one place, with your whole team.',
  },
];

const VISUAL_VIEW: Record<NonNullable<Service['visual']>, DemoView> = {
  chat: 'chat',
  browser: 'website',
  wave: 'phone',
};

export function Services() {
  const { setView } = useDemo();

  return (
    <Section id="services" ariaLabel="What's included" className="bg-paper-50">
      <SectionHeading
        eyebrow="What's included"
        title="One system. Every customer touchpoint."
        description="Not a plugin or a chatbot template. A complete, done-for-you system that talks, books, follows up, and ranks — so you can go back to running your business."
      />

      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-3">
        {SERVICES.map((service, i) => (
          <Reveal key={service.title} delay={(i % 3) * 0.07} className={cn('h-full', service.span)}>
            <article
              className={cn(
                'group card-spotlight border-ink-900/10 relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_-28px_rgba(192,138,45,0.3)]',
                service.span?.includes('row-span-2') && 'min-h-[420px]',
              )}
              onPointerMove={(e) => {
                const el = e.currentTarget;
                const r = el.getBoundingClientRect();
                el.style.setProperty('--mx', `${e.clientX - r.left}px`);
                el.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
            >
              <div className="flex items-center justify-between">
                <span className="bg-signal-500/10 text-signal-700 flex size-11 items-center justify-center rounded-xl">
                  <service.icon className="size-5" aria-hidden="true" />
                </span>
                {service.tag ? (
                  <span className="bg-success-500/10 text-success-600 rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                    {service.tag}
                  </span>
                ) : (
                  <span className="text-ink-400 font-mono text-xs">0{i + 1}</span>
                )}
              </div>

              <h3 className="font-display text-ink-950 mt-5 text-xl font-semibold tracking-tight">
                {service.title}
              </h3>
              <p className="text-ink-500 mt-2 text-sm leading-relaxed">{service.description}</p>

              {service.visual ? (
                <Visual
                  kind={service.visual}
                  onTry={() => {
                    setView(VISUAL_VIEW[service.visual!]);
                    scrollTo('#home');
                  }}
                />
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>

      {/* industries marquee */}
      <Reveal className="mt-16">
        <p className="text-ink-400 mb-5 text-center text-xs font-semibold tracking-[0.22em] uppercase">
          Built for the businesses that make a town
        </p>
        <Marquee duration={32}>
          {PERSONAS.map((p) => (
            <span
              key={p.slug}
              className="font-display text-ink-950/25 mx-6 text-xl font-semibold tracking-tight whitespace-nowrap"
            >
              {p.label}
            </span>
          ))}
        </Marquee>
      </Reveal>
    </Section>
  );
}

function Visual({ kind, onTry }: { kind: NonNullable<Service['visual']>; onTry?: () => void }) {
  const { config } = useDemo();
  const brand = config.brand;

  let inner: React.ReactNode;
  if (kind === 'chat') {
    inner = (
      <div className="flex flex-1 flex-col justify-end gap-2">
        <div className="bg-ink-950/5 text-ink-700 w-max max-w-[85%] rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs">
          {config.scenario.customer} — {config.scenario.request}?
        </div>
        <div
          className="ml-auto w-max max-w-[85%] rounded-2xl rounded-br-sm border px-3.5 py-2 text-xs"
          style={{
            background: brand.soft,
            color: brand.onPrimary,
            borderColor: brand.primary,
          }}
        >
          Yes — I can hold {config.scenario.slot}. Want me to book it?
        </div>
        <div className="bg-ink-950/5 text-ink-700 w-max max-w-[85%] rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs">
          Perfect — go for it!
        </div>
        <div
          className="mt-1 flex items-center gap-1.5 px-1 text-xs font-semibold"
          style={{ color: brand.primary }}
        >
          <span className="size-1.5 rounded-full" style={{ background: brand.primary }} /> Booked ·{' '}
          {config.bookingLabel} confirmed
        </div>
      </div>
    );
  } else if (kind === 'browser') {
    inner = (
      <div className="flex flex-1 items-end gap-2">
        <div className="flex-1 space-y-1.5">
          <div className="bg-ink-950/10 h-2 w-3/4 rounded-full" />
          <div className="bg-ink-950/10 h-2 w-1/2 rounded-full" />
          <div
            className="h-6 w-24 rounded-full"
            style={{ background: `linear-gradient(135deg, ${brand.primary}, ${brand.gradient})` }}
          />
        </div>
        <div className="bg-ink-950/5 w-10 self-start rounded-md px-1.5 py-1">
          <div
            className="mb-1 h-5 rounded-sm"
            style={{ background: `linear-gradient(135deg, ${brand.primary}, ${brand.gradient})` }}
          />
          <div className="bg-ink-950/10 h-1.5 rounded-full" />
          <div className="bg-ink-950/10 mt-1 h-1.5 rounded-full" />
        </div>
      </div>
    );
  } else {
    inner = (
      <div className="flex flex-1 items-center justify-center gap-1">
        {[40, 70, 55, 90, 65, 100, 80, 95, 60, 85].map((h, i) => (
          <div
            key={i}
            className="w-1.5 rounded-full transition-all duration-300"
            style={{
              height: `${h * 0.5}px`,
              background: brand.primary,
              opacity: 0.45,
            }}
          />
        ))}
      </div>
    );
  }

  if (!onTry) {
    return <div className="mt-6 flex flex-1 flex-col justify-end">{inner}</div>;
  }

  return (
    <button
      type="button"
      onClick={onTry}
      className="group/visual mt-6 flex w-full flex-1 flex-col justify-end text-left outline-none"
    >
      {inner}
      <span className="text-ink-400 mt-2 inline-flex items-center gap-1 text-[11px] font-semibold">
        Try it live in the demo
        <ArrowUpRight className="size-3 transition-transform duration-200 group-hover/visual:translate-x-0.5 group-hover/visual:-translate-y-0.5" />
      </span>
    </button>
  );
}
