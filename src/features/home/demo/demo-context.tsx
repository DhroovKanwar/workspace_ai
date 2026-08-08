import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { PERSONAS } from '@/features/home/data';
import { track } from '@/lib/analytics';
import { getChatReply } from './chat-engine';
import { getIndustryConfig } from './industry-config';
import { unlockAudio } from './audio-engine';
import type { IndustrySlug } from '@/types';

export type DemoView = 'website' | 'chat' | 'phone' | 'dashboard';

export interface ChatMessage {
  id: number;
  role: 'user' | 'ai';
  text: string;
  booking?: boolean;
}

export interface DashboardMetrics {
  bookings: number;
  revenue: number;
  leads: number;
  missedCalls: number;
  messages: number;
}

export interface DemoEvent {
  id: number;
  label: string;
  detail: string;
  amount: string;
  source: 'chat' | 'call' | 'site';
}

export interface DemoApi {
  slug: IndustrySlug;
  index: number;
  config: ReturnType<typeof getIndustryConfig>;
  persona: (typeof PERSONAS)[number];
  view: DemoView;
  setView: (view: DemoView) => void;
  chat: ChatMessage[];
  typing: boolean;
  dashboard: DashboardMetrics;
  events: DemoEvent[];
  selectIndustry: (i: number) => void;
  chatSend: (text: string) => void;
  chatQuickReply: (text: string) => void;
  bookNow: (source: DemoEvent['source']) => void;
  resetChat: () => void;
}

const DemoContext = createContext<DemoApi | null>(null);

export function useDemo(): DemoApi {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within a DemoProvider');
  return ctx;
}

export interface DemoProviderProps {
  children: ReactNode;
}

const CHAT_BEAT = 950;

export function DemoProvider({ children }: DemoProviderProps) {
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<DemoView>('website');
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [dashboard, setDashboard] = useState<DashboardMetrics>(() => metricsFor(0));
  const [events, setEvents] = useState<DemoEvent[]>([]);

  const idRef = useRef(0);
  const genRef = useRef(0);
  const timeouts = useRef<number[]>([]);

  const slug = PERSONAS[index].slug;
  const config = getIndustryConfig(slug);
  const persona = PERSONAS[index];

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timeouts.current.push(id);
  }, []);

  const clearTimers = useCallback(() => {
    timeouts.current.forEach((id) => window.clearTimeout(id));
    timeouts.current = [];
  }, []);

  const bookNow = useCallback(
    (source: DemoEvent['source']) => {
      track('booking_reached', { industry: slug, source });
      setDashboard((d) => ({
        bookings: d.bookings + 1,
        revenue: d.revenue + config.dashboard.avgTicket,
        leads: d.leads + 1,
        missedCalls: Math.max(0, d.missedCalls - 1),
        messages: d.messages + 1,
      }));
      const id = idRef.current++;
      setEvents((prev) =>
        [
          {
            id,
            label: config.bookingLabel,
            detail: config.scenario.customer,
            amount: `$${config.dashboard.avgTicket.toLocaleString('en-US')}`,
            source,
          },
          ...prev,
        ].slice(0, 4),
      );
    },
    [config, slug],
  );

  const appendReply = useCallback(
    (text: string, booking: boolean) => {
      const id = idRef.current++;
      if (booking) {
        setChat((c) => [...c, { id, role: 'ai', text, booking: true }]);
        bookNow('chat');
      } else {
        setChat((c) => [...c, { id, role: 'ai', text }]);
      }
    },
    [bookNow],
  );

  const chatSend = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      track('chat_message_sent', { industry: slug });

      const gen = genRef.current;
      const uid = idRef.current++;
      setChat((c) => [...c, { id: uid, role: 'user', text }]);
      setTyping(true);

      later(() => {
        if (genRef.current !== gen) return;
        const reply = getChatReply(config, text);
        setTyping(false);
        appendReply(reply.text, reply.type === 'booking');
      }, CHAT_BEAT);
    },
    [typing, slug, config, later, appendReply],
  );

  const selectIndustry = useCallback(
    (i: number) => {
      if (i === index) return;
      genRef.current += 1;
      clearTimers();
      setTyping(false);
      setChat([]);
      setIndex(i);
      setDashboard(metricsFor(i));
      setEvents([]);
      track('chat_started', { industry: PERSONAS[i].slug });
    },
    [index, clearTimers],
  );

  const resetChat = useCallback(() => {
    genRef.current += 1;
    clearTimers();
    setTyping(false);
    setChat([]);
  }, [clearTimers]);

  /**
   * Wraps view switching so that entering the Phone demo primes the audio
   * backends inside the click gesture — required by browser autoplay rules.
   */
  const changeView = useCallback((v: DemoView) => {
    if (v === 'phone') unlockAudio();
    setView(v);
  }, []);

  const value = useMemo<DemoApi>(
    () => ({
      slug,
      index,
      config,
      persona,
      view,
      setView: changeView,
      chat,
      typing,
      dashboard,
      events,
      selectIndustry,
      chatSend,
      chatQuickReply: chatSend,
      bookNow,
      resetChat,
    }),
    [
      slug,
      index,
      config,
      persona,
      view,
      chat,
      typing,
      dashboard,
      events,
      selectIndustry,
      chatSend,
      changeView,
      bookNow,
      resetChat,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

function metricsFor(i: number): DashboardMetrics {
  const d = getIndustryConfig(PERSONAS[i].slug).dashboard;
  return {
    bookings: d.bookings,
    revenue: d.revenue,
    leads: d.leads,
    missedCalls: d.missedCalls,
    messages: d.messages,
  };
}
