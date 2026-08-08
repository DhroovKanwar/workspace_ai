import { useRef, useState } from 'react';
import { animate } from 'framer-motion';
import { ChevronsLeftRight, Check, Pause, Play, X } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { useDemo } from '../demo/demo-context';
import { cn } from '@/lib/utils';

/** Before vs After comparison slider — the cost of a missed call, visualized. */
export function BeforeAfter() {
  const { config } = useDemo();
  const [pos, setPos] = useState(55);
  const [dragging, setDragging] = useState(false);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);

  const before = [
    {
      time: '2:41 a.m.',
      text: `${config.scenario.customer} reaches out about ${config.scenario.request}. It goes unanswered.`,
    },
    { time: '2:42 a.m.', text: 'Voicemail: "Please call back during business hours."' },
    { time: '8:00 a.m.', text: 'Owner sees the missed message and replies.' },
    { time: '1:20 p.m.', text: `${config.scenario.customer} already booked with a competitor.` },
  ];

  const after = [
    {
      time: '2:41 a.m.',
      text: `${config.scenario.customer} asks the AI about ${config.scenario.request}.`,
    },
    { time: '2:41 a.m.', text: 'It replies in 3 seconds and checks the calendar.' },
    { time: '2:42 a.m.', text: `Books ${config.scenario.slot}. Confirmation text sent.` },
    { time: 'Next day', text: 'Auto follow-up, reminder, and a review request.' },
  ];

  const stop = () => {
    animRef.current?.stop();
    animRef.current = null;
    setPlaying(false);
  };

  const play = () => {
    stop();
    setPos(0);
    setPlaying(true);
    animRef.current = animate(0, 100, {
      duration: 3.6,
      ease: 'easeInOut',
      onUpdate: (v) => setPos(v),
      onComplete: () => setPlaying(false),
    });
  };

  const update = (clientX: number) => {
    stop();
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  };

  return (
    <Section id="results" ariaLabel="The cost of a missed call" className="bg-ink-950">
      <SectionHeading
        tone="dark"
        eyebrow="2:41 a.m. — the same customer, two outcomes"
        title="One missed call can cost more than a month of your plan."
        description="Drag the divider — or press play. Same customer, same hour, same money on the line."
      />

      <Reveal className="mt-14">
        <div
          ref={ref}
          className="relative mx-auto h-[520px] max-w-5xl cursor-ew-resize touch-none overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_100px_-40px_rgba(192,138,45,0.35)] select-none sm:h-[440px]"
          onPointerDown={(e) => {
            setDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            update(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging) update(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          role="slider"
          aria-label="Compare the old way with the Main Street AI way"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 4));
            if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 4));
          }}
        >
          {/* BEFORE — base layer */}
          <div className="absolute inset-0 bg-[#14100f]">
            <Panel
              side="before"
              title="The old way"
              result={`One ${config.bookingLabel} lost to a voicemail`}
              items={before}
            />
          </div>

          {/* AFTER — clipped overlay */}
          <div
            className="bg-ink-900 absolute inset-0"
            style={{
              clipPath: `inset(0 0 0 ${pos}%)`,
              transition: dragging || playing ? 'none' : 'clip-path 0.3s ease',
            }}
          >
            <Panel
              side="after"
              title="With Main Street AI"
              result={`$${config.dashboard.avgTicket.toLocaleString('en-US')} booked before the doors opened`}
              items={after}
            />
          </div>

          {/* divider */}
          <div
            className="bg-paper-50/80 absolute inset-y-0 z-10 w-0.5"
            style={{ left: `${pos}%`, transition: dragging || playing ? 'none' : 'left 0.3s ease' }}
            aria-hidden="true"
          >
            <div className="bg-signal-500 border-ink-950/20 absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border shadow-lg">
              <span className="text-ink-950 flex gap-1 text-xs font-bold">
                <ChevronsLeftRight className="size-4" />
              </span>
            </div>
          </div>
        </div>

        <div className="text-paper-50/50 mt-4 flex items-center justify-between text-xs font-medium">
          <span className="flex items-center gap-1.5">
            <X className="text-danger-500 size-3.5" aria-hidden="true" /> The old way
          </span>
          <button
            type="button"
            onClick={playing ? stop : play}
            className="bg-signal-500 text-ink-950 hover:bg-signal-400 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold shadow-[0_8px_24px_-8px_rgba(192,138,45,0.7)] transition-colors"
          >
            {playing ? (
              <Pause className="size-3.5" aria-hidden="true" />
            ) : (
              <Play className="size-3.5" aria-hidden="true" />
            )}
            {playing ? 'Pause demo' : 'Watch it happen'}
          </button>
          <span className="flex items-center gap-1.5">
            With Main Street AI <Check className="text-success-500 size-3.5" aria-hidden="true" />
          </span>
        </div>
      </Reveal>
    </Section>
  );
}

function Panel({
  side,
  title,
  result,
  items,
}: {
  side: 'before' | 'after';
  title: string;
  result: string;
  items: { time: string; text: string }[];
}) {
  return (
    <div className="flex h-full flex-col justify-center px-6 py-10 sm:px-12">
      <p
        className={cn(
          'text-xs font-semibold tracking-[0.2em] uppercase',
          side === 'before' ? 'text-danger-500' : 'text-signal-400',
        )}
      >
        {title}
      </p>
      <h3 className="font-display text-paper-50 mt-2 max-w-sm text-2xl font-semibold tracking-tight">
        {side === 'before' ? 'The phone rang. Nobody picked up.' : 'The AI answered. They booked.'}
      </h3>

      <ol className="mt-8 space-y-4">
        {items.map((item) => (
          <li key={item.time} className="flex gap-3">
            <span className="text-paper-50/40 w-16 shrink-0 pt-0.5 font-mono text-[11px]">
              {item.time}
            </span>
            <span className="text-paper-50/80 flex-1 border-b border-white/5 pb-3 text-sm">
              {item.text}
            </span>
          </li>
        ))}
      </ol>

      <div
        className={cn(
          'mt-8 flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold',
          side === 'before'
            ? 'border-danger-500/30 bg-danger-500/10 text-danger-500'
            : 'border-success-500/30 bg-success-500/10 text-success-500',
        )}
      >
        {side === 'before' ? (
          <X className="size-4" aria-hidden="true" />
        ) : (
          <Check className="size-4" aria-hidden="true" />
        )}
        {result}
      </div>
    </div>
  );
}
