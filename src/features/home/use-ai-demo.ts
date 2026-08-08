import { useEffect, useRef, useState } from 'react';
import { PERSONAS } from './data';

export interface DemoMessage {
  id: number;
  role: 'customer' | 'ai';
  text: string;
}

/** Beat timing for the hero conversation, tuned to feel human. */
export const DEMO_TIMING = {
  customerThink: 950,
  typingIndicator: 700,
  aiReveal: 650,
  betweenTurns: 1400,
  loopPause: 2600,
} as const;

/**
 * Drives the scripted hero conversation: an ordered cascade of timeouts that
 * reveals customer question → typing indicator → AI answer for every turn,
 * then loops. Cleanup cancels all pending timers.
 */
export function useAiDemo() {
  const [index, setIndex] = useState(0);
  const [messages, setMessages] = useState<DemoMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [runId, setRunId] = useState(0);
  const idRef = useRef(0);

  const persona = PERSONAS[index];

  useEffect(() => {
    let cancelled = false;
    const timeouts: number[] = [];
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timeouts.push(id);
    };

    const turns = persona.script.turns;

    const run = (startMs: number) => {
      let t = startMs;
      turns.forEach((turn) => {
        later(() => {
          setMessages((m) => [
            ...m,
            { id: idRef.current++, role: 'customer', text: turn.question },
          ]);
        }, t);
        t += DEMO_TIMING.customerThink;

        later(() => setTyping(true), t);
        t += DEMO_TIMING.typingIndicator;

        later(() => {
          setTyping(false);
          setMessages((m) => [...m, { id: idRef.current++, role: 'ai', text: turn.answer }]);
        }, t);
        t += DEMO_TIMING.betweenTurns;
      });

      later(() => run(t), DEMO_TIMING.loopPause);
    };

    run(0);

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [index, runId, persona]);

  return {
    persona,
    messages,
    typing,
    selectedIndex: index,
    selectIndustry: (i: number) => {
      idRef.current = 0;
      setMessages([]);
      setTyping(false);
      setIndex(i);
    },
    replay: () => {
      idRef.current = 0;
      setMessages([]);
      setTyping(false);
      setRunId((r) => r + 1);
    },
  };
}
