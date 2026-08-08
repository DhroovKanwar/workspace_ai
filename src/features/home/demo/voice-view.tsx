import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Mic, Pause, Phone, PhoneCall, Play, RotateCcw } from 'lucide-react';
import { useDemo } from './demo-context';
import { cn } from '@/lib/utils';
import {
  audioMode,
  pauseAudio,
  playAiLine,
  playDemoMp3,
  playRing,
  resumeAudio,
  stopAudio,
} from './audio-engine';

type CallPhase = 'ringing' | 'connected' | 'done';

const RING = 1600;
const CALLER_BEAT = 1100;

/**
 * AI voice receptionist demo: an incoming call rings, the AI answers, and the
 * transcript plays live, locked to the AI's spoken lines. Completing the call
 * books the customer on the dashboard. Audio is started from a user gesture
 * (the Phone tab click) to respect the browser autoplay policy.
 */
export function VoiceView() {
  const { config, persona, bookNow } = useDemo();
  const [phase, setPhase] = useState<CallPhase>('ringing');
  const [visibleLines, setVisibleLines] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [paused, setPaused] = useState(false);
  const timeouts = useRef<number[]>([]);
  const interval = useRef<number | undefined>(undefined);
  const gen = useRef(0);
  const doneRef = useRef(false);
  const pausedRef = useRef(false);

  const later = (fn: () => void, ms: number) => {
    timeouts.current.push(window.setTimeout(fn, ms));
  };

  const cancel = (id: number) => gen.current !== id;

  const startTimer = () => {
    stopTimer();
    interval.current = window.setInterval(() => {
      if (!pausedRef.current) setSeconds((s) => s + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (interval.current !== undefined) {
      window.clearInterval(interval.current);
      interval.current = undefined;
    }
  };

  const finish = (id: number) => {
    if (cancel(id)) return;
    stopTimer();
    setPhase('done');
    setSeconds((s) => Math.max(s, Math.round(1 + config.voice.lines.length)));
    if (!doneRef.current) {
      doneRef.current = true;
      bookNow('call');
    }
  };

  const runCall = async (id: number) => {
    const lines = config.voice.lines;
    const mode = audioMode();
    let mp3: Promise<void> | null = null;

    if (mode === 'mp3') mp3 = playDemoMp3();
    startTimer();

    for (let i = 0; i < lines.length; i++) {
      if (cancel(id)) return;
      setVisibleLines(i + 1);
      if (mode === 'mp3') {
        await delay(lines[i].speaker === 'ai' ? 1500 : CALLER_BEAT);
      } else if (lines[i].speaker === 'ai') {
        await playAiLine(lines[i].text);
      } else {
        await delay(CALLER_BEAT);
      }
    }

    if (mode === 'mp3' && mp3) {
      try {
        await mp3;
      } catch {
        /* file failed — finish anyway */
      }
    }
    finish(id);
  };

  const togglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    if (next) pauseAudio();
    else resumeAudio();
  };

  const replay = () => {
    stopAudio();
    stopTimer();
    doneRef.current = false;
    gen.current += 1;
    const id = gen.current;
    timeouts.current.forEach((t) => window.clearTimeout(t));
    timeouts.current = [];
    pausedRef.current = false;
    setPaused(false);
    setPhase('ringing');
    setVisibleLines(0);
    setSeconds(0);
    playRing();
    later(() => setPhase('connected'), RING);
    later(() => {
      if (gen.current === id) void runCall(id);
    }, RING + 400);
  };

  useEffect(() => {
    const id = gen.current;
    playRing();
    later(() => setPhase('connected'), RING);
    later(() => {
      if (gen.current === id) void runCall(id);
    }, RING + 400);
    return () => {
      gen.current += 1;
      stopTimer();
      timeouts.current.forEach((t) => window.clearTimeout(t));
      timeouts.current = [];
      stopAudio();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ringing = phase === 'ringing';
  const brand = config.brand;

  return (
    <div className="bg-ink-950 flex h-full flex-col px-4 py-4 sm:px-6">
      {/* phone header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <span
              className="flex size-11 items-center justify-center rounded-full"
              style={{ backgroundColor: brand.soft, color: brand.primary }}
            >
              <Mic className="size-5" aria-hidden="true" />
            </span>
            {ringing ? (
              <span
                className="absolute inset-0 animate-ping rounded-full opacity-40"
                style={{ backgroundColor: brand.primary }}
              />
            ) : null}
          </div>
          <div>
            <p className="text-paper-50 text-sm font-semibold">{config.voice.caller}</p>
            <p className="text-paper-50/50 text-xs">{config.voice.number}</p>
          </div>
        </div>
        <span
          className={cn(
            'rounded-full px-3 py-1 text-[10px] font-bold tracking-wide uppercase',
            phase === 'done'
              ? 'text-success-500 bg-success-500/10'
              : phase === 'ringing'
                ? 'text-signal-400 bg-signal-400/10'
                : 'text-paper-50/80 bg-white/5',
          )}
        >
          {phase === 'done' ? 'Call complete' : ringing ? 'Incoming call' : 'AI answering'}
        </span>
      </div>

      {/* live transcript */}
      <div className="mt-4 flex-1 space-y-2.5 overflow-y-auto">
        <AnimatePresence initial={false}>
          {config.voice.lines.slice(0, visibleLines).map((line, i) => (
            <motion.div
              key={`${line.text}-${i}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'flex items-end gap-2',
                line.speaker === 'ai' ? 'justify-start' : 'justify-end',
              )}
            >
              {line.speaker === 'ai' ? (
                <span className="mb-1 text-[10px] font-bold" style={{ color: brand.primary }}>
                  AI
                </span>
              ) : null}
              <div
                className={cn(
                  'max-w-[75%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed',
                  line.speaker === 'ai'
                    ? 'bg-ink-700/80 text-paper-50 rounded-bl-sm'
                    : 'text-ink-950 bg-paper-50 rounded-br-sm',
                )}
              >
                {line.text}
              </div>
              {line.speaker === 'ai' ? (
                <Wave active={i === visibleLines - 1 && !ringing && !paused} />
              ) : null}
            </motion.div>
          ))}
        </AnimatePresence>

        {visibleLines === 0 && ringing ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-paper-50/40 mt-2 text-center text-xs"
          >
            Ringing the AI receptionist…
          </motion.p>
        ) : null}
      </div>

      {/* status bar */}
      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
        <div className="text-paper-50/50 flex items-center gap-2 text-[11px]">
          <span
            className="flex size-2 rounded-full"
            style={{ backgroundColor: phase === 'done' ? '#1f7a4d' : brand.primary }}
          />
          {phase === 'done'
            ? 'Booking confirmed · dashboard updated'
            : paused
              ? 'Paused — tap resume'
              : 'AI is handling this call'}
          {!ringing && phase !== 'done' ? (
            <span className="font-mono">0:{String(seconds).padStart(2, '0')}</span>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          {phase === 'connected' ? (
            <button
              type="button"
              onClick={togglePause}
              aria-label={paused ? 'Resume call audio' : 'Pause call audio'}
              className="text-paper-50/70 hover:text-paper-50 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium transition-colors"
            >
              {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
              {paused ? 'Resume' : 'Pause'}
            </button>
          ) : null}
          {phase === 'done' ? (
            <button
              type="button"
              onClick={replay}
              className="text-paper-50/70 hover:text-paper-50 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium transition-colors"
            >
              <RotateCcw className="size-3" aria-hidden="true" /> Replay call
            </button>
          ) : null}
          <span
            className={cn(
              'flex size-7 items-center justify-center rounded-full',
              phase === 'done'
                ? 'text-success-500 bg-success-500/15'
                : 'text-paper-50/50 bg-white/5',
            )}
          >
            {phase === 'done' ? (
              <Check className="size-3.5" aria-hidden="true" />
            ) : ringing ? (
              <Phone className="size-3.5 animate-pulse" aria-hidden="true" />
            ) : (
              <PhoneCall className="size-3.5" aria-hidden="true" />
            )}
          </span>
        </div>
      </div>

      {/* mobile hint */}
      <p className="text-paper-50/30 mt-2 hidden text-center text-[10px] sm:block">
        Simulated incoming call · {persona.demoName} Voice AI
      </p>
    </div>
  );
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function Wave({ active }: { active: boolean }) {
  return (
    <span className="mb-1 flex h-4 items-end gap-0.5" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn('w-0.5 rounded-full', active ? 'animate-pulse' : '')}
          style={{
            height: active ? '100%' : '40%',
            backgroundColor: active ? '#c08a2d' : 'rgba(255,255,255,0.2)',
            animationDelay: `${i * 0.15}s`,
          }}
        />
      ))}
    </span>
  );
}
