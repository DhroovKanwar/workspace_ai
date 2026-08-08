import type { ReactNode } from 'react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { LenisProvider } from '@/lib/lenis';

/** Global providers: Radix Tooltip + Lenis smooth scroll. */
export function Providers({ children }: ProvidersProps) {
  return (
    <TooltipProvider delayDuration={200}>
      <LenisProvider>{children}</LenisProvider>
    </TooltipProvider>
  );
}

export interface ProvidersProps {
  children: ReactNode;
}
