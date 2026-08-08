import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, Globe, MessageCircle, Phone } from 'lucide-react';
import { useDemo, type DemoView } from './demo-context';
import { WebsiteView } from './website-view';
import { ChatView } from './chat-view';
import { VoiceView } from './voice-view';
import { DashboardView } from './dashboard-view';
import { cn } from '@/lib/utils';

const TABS: { id: DemoView; label: string; icon: typeof Globe }[] = [
  { id: 'website', label: 'Website', icon: Globe },
  { id: 'chat', label: 'Chat', icon: MessageCircle },
  { id: 'phone', label: 'Phone', icon: Phone },
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
];

const HEADER: Record<DemoView, { title: string; sub: string }> = {
  website: { title: 'AI Starter Pack website', sub: 'Open 24/7 · answering now' },
  chat: { title: 'AI Receptionist', sub: 'Replies in seconds' },
  phone: { title: 'Voice AI', sub: 'Answers every call' },
  dashboard: { title: 'Performance', sub: 'Live metrics' },
};

/** Tabbed interactive product demo: Website / Chat / Phone / Dashboard. */
export function DemoBrowser() {
  const { view, setView, persona, config } = useDemo();
  const header = HEADER[view];

  return (
    <div className="flex flex-col overflow-hidden rounded-b-2xl">
      {/* business header */}
      <div className="flex items-center gap-3 border-b border-white/5 bg-white/[0.03] px-4 py-3 sm:px-6">
        <span
          className="font-display flex size-8 items-center justify-center rounded-full text-xs font-bold transition-colors duration-500"
          style={{ backgroundColor: config.brand.primary, color: config.brand.onPrimary }}
        >
          {persona.demoName.charAt(0)}
        </span>
        <div className="min-w-0">
          <p className="text-paper-50 truncate text-sm font-semibold">
            {persona.demoName} — {header.title}
          </p>
          <p className="text-paper-50/50 flex items-center gap-1.5 text-xs">
            <span className="bg-success-500 size-1.5 rounded-full" />
            Online · {header.sub}
          </p>
        </div>
      </div>

      {/* tab bar */}
      <div className="flex gap-1 border-b border-white/5 bg-white/[0.02] px-3 py-2">
        {TABS.map((tab) => {
          const active = tab.id === view;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              aria-label={tab.label}
              onClick={() => setView(tab.id)}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors duration-200',
                active ? 'text-paper-50 bg-white/10' : 'text-paper-50/50 hover:text-paper-50/80',
              )}
            >
              <tab.icon className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* view content */}
      <div className="h-[400px] sm:h-[420px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            {view === 'website' ? <WebsiteView /> : null}
            {view === 'chat' ? <ChatView /> : null}
            {view === 'phone' ? <VoiceView /> : null}
            {view === 'dashboard' ? <DashboardView /> : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
