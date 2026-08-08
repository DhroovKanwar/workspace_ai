import type { IndustryConfig } from './industry-config';

export type ChatReply = { type: 'text'; text: string } | { type: 'booking'; text: string };

const IN = {
  price: 'price|cost|how much|rate|fee|pricing|expensive',
  hours: 'hour|open|close|when|time|what time',
  services: 'service|offer|do you|what can|available|menu|list|options',
  greeting: 'hi|hello|hey|good morning|good afternoon|good evening',
  thanks: 'thank|thanks|appreciate',
  book: 'book|yes|please|confirm|perfect|great|sounds good|that works|go ahead|sure|okay|ok',
};

const word = (list: string) => new RegExp(`\\b(${list})\\b`, 'i');

/**
 * Rule-based reply engine — no backend. Matches the visitor's message against
 * per-industry intents and returns either a plain reply or a booking signal.
 */
export function getChatReply(cfg: IndustryConfig, raw: string): ChatReply {
  const text = raw.toLowerCase().trim();
  if (!text) return { type: 'text', text: cfg.intents.fallback };

  if (word(IN.price).test(text)) return { type: 'text', text: cfg.intents.price };
  if (word(IN.hours).test(text)) return { type: 'text', text: cfg.intents.hours };
  if (word(IN.services).test(text)) return { type: 'text', text: cfg.intents.services };
  if (word(IN.greeting).test(text)) return { type: 'text', text: cfg.intents.greeting };
  if (word(IN.thanks).test(text)) return { type: 'text', text: cfg.intents.thanks };
  if (word(IN.book).test(text)) return { type: 'booking', text: cfg.bookingConfirm };

  return { type: 'text', text: cfg.intents.fallback };
}
