import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle, Star } from 'lucide-react';
import { useDemo } from './demo-context';

/**
 * The interactive "AI Starter Pack" website. Brand colors, tagline, services
 * and CTA all swap with the selected industry; "Book" updates the dashboard.
 */
export function WebsiteView() {
  const { config, persona, bookNow, setView } = useDemo();
  const brand = config.brand;
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const book = useCallback(() => {
    bookNow('site');
    setToast(`${persona.demoName} — ${config.scenario.slot}`);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, [bookNow, config.scenario.slot, persona.demoName]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  return (
    <div className="bg-ink-950 text-paper-50 relative flex h-full flex-col overflow-hidden">
      {/* site nav */}
      <div className="flex items-center justify-between px-5 py-3">
        <p className="font-display text-sm font-semibold tracking-tight">{persona.demoName}</p>
        <div className="flex items-center gap-3">
          <span className="text-paper-50/50 text-[11px]">Home · Services · About</span>
          <button
            type="button"
            onClick={book}
            className="rounded-full px-3 py-1 text-[11px] font-bold transition-colors duration-500"
            style={{ backgroundColor: brand.primary, color: brand.onPrimary }}
          >
            Book now
          </button>
        </div>
      </div>

      {/* site hero — the "image" per industry */}
      <div
        className="relative mx-3 flex flex-1 flex-col justify-end overflow-hidden rounded-xl p-5"
        style={{
          background: `linear-gradient(135deg, ${brand.gradient[0]}, ${brand.gradient[1]})`,
        }}
      >
        <brand.icon className="absolute -top-4 -right-4 size-28 opacity-20" aria-hidden="true" />
        <span
          className="mb-2 w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase transition-colors duration-500"
          style={{ backgroundColor: brand.soft, color: brand.primary }}
        >
          Open 24/7 · answering now
        </span>
        <p className="font-display text-2xl font-semibold tracking-tight text-balance">
          {config.site.tagline}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {config.site.services.map((s) => (
            <span
              key={s}
              className="text-paper-50/80 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={book}
            className="h-9 rounded-full px-5 text-xs font-bold transition-transform duration-200 hover:scale-[1.03] active:scale-95"
            style={{ backgroundColor: brand.primary, color: brand.onPrimary }}
          >
            {config.site.cta}
          </button>
          <span className="text-paper-50/70 flex items-center gap-1 text-[11px]">
            <Star
              className="size-3.5 fill-current"
              style={{ color: brand.primary }}
              aria-hidden="true"
            />
            Rated 4.9 by your neighbors
          </span>
        </div>
      </div>

      {/* floating chat bubble */}
      <button
        type="button"
        onClick={() => setView('chat')}
        aria-label="Chat with the AI receptionist"
        className="absolute right-4 bottom-4 flex size-11 items-center justify-center rounded-full shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
        style={{ backgroundColor: brand.primary, color: brand.onPrimary }}
      >
        <MessageCircle className="size-5" aria-hidden="true" />
      </button>

      {/* booking toast */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="bg-ink-800/95 absolute inset-x-4 bottom-20 flex items-center gap-2.5 rounded-xl border border-white/10 px-4 py-3 shadow-2xl backdrop-blur"
            role="status"
          >
            <span
              className="flex size-6 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: brand.soft, color: brand.primary }}
            >
              <Check className="size-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-paper-50 text-xs font-semibold">
                {config.bookingLabel[0].toUpperCase() + config.bookingLabel.slice(1)} confirmed
              </p>
              <p className="text-paper-50/60 truncate text-[11px]">
                {config.scenario.customer} · {toast}
              </p>
            </div>
            <span className="text-paper-50/40 ml-auto text-[10px]">Synced to calendar</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
