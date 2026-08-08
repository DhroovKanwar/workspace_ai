import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/** Film-grain overlay. Rendered inline as an SVG data-URI to avoid extra requests. */
const NOISE_URI =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>`,
  );

export function Noise({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 z-10 opacity-[0.04]', className)}
      style={{ backgroundImage: `url("${NOISE_URI}")`, backgroundRepeat: 'repeat' }}
      {...props}
    />
  );
}

export interface SpotlightProps extends HTMLAttributes<HTMLDivElement> {
  /** Radial glow color. */
  color?: string;
  /** Glow size in px. */
  size?: number;
}

/** Soft radial glow that follows a fixed position inside a relatively positioned parent. */
export function Spotlight({
  className,
  color = '#c08a2d',
  size = 480,
  style,
  ...props
}: SpotlightProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute rounded-full blur-3xl', className)}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        ...style,
      }}
      {...props}
    />
  );
}
