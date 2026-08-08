import { Outlet } from 'react-router-dom';
import { CursorGlow } from '@/components/shared/cursor-glow';
import { Preloader } from '@/components/shared/preloader';

/** Base marketing-site shell. Owned by the app-shell team; sections compose inside the outlet. */
export function AppLayout() {
  return (
    <div className="bg-paper-50 flex min-h-svh flex-col">
      <a
        href="#main"
        className="bg-ink-950 text-paper-50 focus:ring-signal-500 sr-only z-50 rounded-full px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:ring-2"
      >
        Skip to content
      </a>
      <Preloader />
      <CursorGlow />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
