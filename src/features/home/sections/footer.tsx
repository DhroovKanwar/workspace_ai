import { Link } from 'react-router-dom';
import { LogoMark } from '@/components/shared/logo-mark';
import { scrollTo } from '@/components/shared/scroll-to';

const SERVICE_LINKS = [
  { label: 'AI Receptionist', href: '#services' },
  { label: 'AI Website', href: '#services' },
  { label: 'Smart Booking', href: '#services' },
  { label: 'Voice AI', href: '#services' },
];

const COMPANY_LINKS = [
  { label: 'Results', href: '#results' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Footer() {
  return (
    <footer className="bg-ink-950 text-paper-50 border-t border-white/5" aria-label="Footer">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:grid-cols-12 lg:px-10">
        <div className="md:col-span-5">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Main Street AI — home">
            <LogoMark variant="dark" className="size-8" />
            <span className="font-display text-lg font-semibold tracking-tight">
              Main Street AI
            </span>
          </Link>
          <p className="text-paper-50/50 mt-4 max-w-xs text-sm leading-relaxed">
            The tech-giant treatment, for the businesses that make a town. AI done for you — not
            done by you.
          </p>
          <p className="text-paper-50/40 mt-6 text-sm">
            <span className="text-paper-50/70 font-medium">hello@mainstreet.ai</span>
            <br />
            (555) 010-2244
          </p>
        </div>

        <nav className="md:col-span-2" aria-label="Services">
          <p className="text-paper-50/40 mb-4 text-xs font-semibold tracking-[0.2em] uppercase">
            Services
          </p>
          <ul className="space-y-2.5">
            {SERVICE_LINKS.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="text-paper-50/70 hover:text-paper-50 text-sm transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="md:col-span-2" aria-label="Company">
          <p className="text-paper-50/40 mb-4 text-xs font-semibold tracking-[0.2em] uppercase">
            Company
          </p>
          <ul className="space-y-2.5">
            {COMPANY_LINKS.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="text-paper-50/70 hover:text-paper-50 text-sm transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="text-paper-50/40 mb-4 text-xs font-semibold tracking-[0.2em] uppercase">
            The guarantee
          </p>
          <p className="text-paper-50/60 text-sm leading-relaxed">
            If your AI hasn't booked a real paying customer within 30 days of going live, your first
            month is free.
          </p>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="text-paper-50/40 mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs sm:flex-row sm:px-8 lg:px-10">
          <p>© {new Date().getFullYear()} Main Street AI. All rights reserved.</p>
          <p>Built for Main Street. Powered by your business.</p>
        </div>
      </div>
    </footer>
  );
}
