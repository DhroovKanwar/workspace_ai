import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { LogoMark } from '@/components/shared/logo-mark';
import { scrollTo } from '@/components/shared/scroll-to';
import { Button } from '@/components/ui/button';
import { useScrolled } from '@/hooks/use-scrolled';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'Results', href: '#results' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

/** Fixed navbar: transparent over the dark hero, frosted ink once scrolled. */
export function Navbar() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'bg-ink-950/80 border-b border-white/10 backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        <Link
          to="/"
          className="text-paper-50 flex items-center gap-2.5"
          aria-label="Main Street AI — home"
          onClick={() => window.scrollTo({ top: 0 })}
        >
          <LogoMark variant="dark" className="size-8" />
          <span className="font-display text-lg font-semibold tracking-tight">Main Street AI</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => go(item.href)}
              className="text-paper-50/70 hover:text-paper-50 after:from-signal-400 after:to-signal-600 relative rounded-full px-4 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-4 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-gradient-to-r after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <span className="text-paper-50/60 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
            <span className="bg-success-500 relative flex size-2">
              <span className="bg-success-500 absolute inline-flex size-full animate-ping rounded-full opacity-60" />
              <span className="bg-success-500 relative inline-flex size-2 rounded-full" />
            </span>
            Now booking local businesses
          </span>
          <Button
            size="sm"
            onClick={() => {
              track('cta_click', { cta: 'nav' });
              go('#cta');
            }}
          >
            Get my AI system <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          className="text-paper-50 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="bg-ink-950/95 overflow-hidden border-t border-white/10 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => go(item.href)}
                  className="text-paper-50/80 hover:text-paper-50 rounded-xl px-3 py-3 text-left text-base font-medium"
                >
                  {item.label}
                </button>
              ))}
              <Button
                className="mt-3 w-full"
                onClick={() => {
                  track('cta_click', { cta: 'nav_mobile' });
                  go('#cta');
                }}
              >
                Get my AI system <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
