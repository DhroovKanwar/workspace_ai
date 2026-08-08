import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, Send } from 'lucide-react';
import { useDemo } from './demo-context';
import { cn } from '@/lib/utils';

const QUICK_REPLIES = ['Book an appointment', 'How much does it cost?', 'What are your hours?'];

/** Fully interactive AI receptionist: type anything, get a realistic reply. */
export function ChatView() {
  const { chat, typing, chatSend, config, persona } = useDemo();
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chat, typing]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    chatSend(draft);
    setDraft('');
  };

  return (
    <div className="bg-ink-950 flex h-full flex-col">
      {/* messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-5">
        {chat.length === 0 ? (
          <>
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-start"
            >
              <div className="bg-ink-700/80 text-paper-50 max-w-[80%] rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm leading-relaxed">
                Hi, I'm {persona.script.persona} with {persona.demoName}. I answer 24/7 and can
                check availability and book you in seconds — ask me about prices, hours, or just say
                &ldquo;book it&rdquo;.
              </div>
            </motion.div>
            <p className="text-paper-50/40 mt-2 text-center text-xs">
              Try a quick reply below, or type anything.
            </p>
          </>
        ) : null}
        <AnimatePresence initial={false}>
          {chat.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className={cn('flex flex-col', m.role === 'ai' ? 'items-start' : 'items-end')}
            >
              <div
                className={cn(
                  'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                  m.role === 'ai'
                    ? 'bg-ink-700/80 text-paper-50 rounded-bl-sm'
                    : 'text-ink-950 bg-paper-50 rounded-br-sm',
                )}
              >
                {m.text}
              </div>
              {m.booking ? <BookingCard /> : null}
            </motion.div>
          ))}
        </AnimatePresence>

        {typing ? (
          <motion.div
            key="typing"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="flex justify-start"
          >
            <div className="bg-ink-700/80 text-paper-50/70 flex items-center gap-1.5 rounded-2xl rounded-bl-sm px-4 py-3">
              <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-current" />
            </div>
          </motion.div>
        ) : null}
      </div>

      {/* quick replies */}
      <div className="flex gap-2 overflow-x-auto px-4 pb-2 sm:px-5">
        {QUICK_REPLIES.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => chatSend(q)}
            className="text-paper-50/70 hover:text-paper-50 shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium transition-colors hover:border-white/30"
          >
            {q}
          </button>
        ))}
      </div>

      {/* input */}
      <form
        onSubmit={submit}
        className="flex items-center gap-2 border-t border-white/10 p-3 sm:px-4"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Message ${persona.script.persona}…`}
          aria-label="Type a message to the AI receptionist"
          className="text-paper-50 placeholder:text-paper-50/30 focus:ring-signal-500/40 h-10 flex-1 rounded-full border border-white/10 bg-white/[0.06] px-4 text-sm focus:ring-2 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim() || typing}
          aria-label="Send message"
          className="flex size-10 shrink-0 items-center justify-center rounded-full transition-colors disabled:opacity-40"
          style={{ backgroundColor: config.brand.primary, color: config.brand.onPrimary }}
        >
          <Send className="size-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

function BookingCard() {
  const { config, persona } = useDemo();
  const brand = config.brand;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="bg-ink-800/90 mt-2 w-full max-w-[85%] rounded-xl border border-white/10 p-3.5"
      role="status"
    >
      <div className="flex items-center gap-2">
        <span
          className="flex size-6 shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: brand.soft, color: brand.primary }}
        >
          <CalendarCheck className="size-3.5" aria-hidden="true" />
        </span>
        <p className="text-paper-50 text-xs font-semibold">
          {config.bookingLabel[0].toUpperCase() + config.bookingLabel.slice(1)} confirmed
        </p>
      </div>
      <p className="text-paper-50/60 mt-1.5 text-[11px] leading-relaxed">
        {persona.demoName} · {config.scenario.customer} · {config.scenario.slot}
      </p>
      <p className="text-success-500 mt-1.5 text-[10px] font-medium">
        Synced to calendar · confirmation text sent
      </p>
    </motion.div>
  );
}
