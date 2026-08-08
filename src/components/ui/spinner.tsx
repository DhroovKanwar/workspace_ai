import type { SVGProps } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Inline spinner; inherits `currentColor`. */
export function Spinner({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <Loader2
      className={cn('size-5 animate-spin text-current', className)}
      {...props}
      aria-hidden="true"
    />
  );
}
