import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full whitespace-nowrap font-medium transition-all duration-300 ease-out focus-visible:ring-signal-500/60 focus-visible:ring-offset-2 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-offset-paper-50 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-b from-signal-400 to-signal-600 text-ink-950 shadow-[0_10px_30px_-10px_rgba(192,138,45,0.55)] hover:shadow-[0_16px_44px_-12px_rgba(192,138,45,0.75)] hover:brightness-[1.06]',
        secondary:
          'bg-ink-950 text-paper-50 shadow-[0_10px_30px_-12px_rgba(11,11,15,0.5)] hover:bg-ink-800 hover:shadow-[0_16px_40px_-14px_rgba(11,11,15,0.6)]',
        outline:
          'border border-ink-900/20 bg-transparent text-ink-950 hover:border-ink-900/50 hover:bg-ink-950/[0.04]',
        ghost: 'text-ink-950 hover:bg-ink-950/5',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-sm',
        lg: 'h-12 px-8 text-base',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant,
    size,
    asChild = false,
    loading = false,
    children,
    disabled,
    type,
    ...props
  },
  ref,
) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      ref={ref}
      type={asChild ? undefined : (type ?? 'button')}
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
      {children}
      {variant === 'primary' || variant === 'secondary' ? (
        <span className="shine-overlay" aria-hidden="true" />
      ) : null}
    </Comp>
  );
});
