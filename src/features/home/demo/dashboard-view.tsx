import { motion } from 'framer-motion';
import { CalendarCheck, DollarSign, MessageSquareText, PhoneMissed, Users } from 'lucide-react';
import { AnimatedNumber } from './animated-number';
import { useDemo } from './demo-context';
import { cn } from '@/lib/utils';

/** Live performance dashboard — every booking/call updates these numbers. */
export function DashboardView() {
  const { config, dashboard, events, persona } = useDemo();
  const brand = config.brand;
  const maxWeek = Math.max(...config.dashboard.week);

  const cards = [
    {
      label: 'Bookings',
      value: dashboard.bookings,
      icon: CalendarCheck,
      accent: brand.primary,
      delta: '+2 today',
    },
    {
      label: 'Revenue',
      value: dashboard.revenue,
      icon: DollarSign,
      accent: brand.primary,
      delta: 'this week',
      prefix: '$',
    },
    {
      label: 'Leads',
      value: dashboard.leads,
      icon: Users,
      accent: brand.primary,
      delta: '+3 today',
    },
    {
      label: 'Missed calls',
      value: dashboard.missedCalls,
      icon: PhoneMissed,
      accent: dashboard.missedCalls === 0 ? '#1f7a4d' : brand.primary,
      delta: dashboard.missedCalls === 0 ? 'none — AI answered' : 'answered by AI',
    },
    {
      label: 'Messages',
      value: dashboard.messages,
      icon: MessageSquareText,
      accent: brand.primary,
      delta: '24/7 inbox',
    },
  ];

  return (
    <div className="bg-ink-950 flex h-full flex-col px-4 py-4 sm:px-5">
      <div className="flex items-center justify-between">
        <p className="text-paper-50 text-sm font-semibold">{persona.demoName} — performance</p>
        <span className="text-paper-50/50 flex items-center gap-1.5 text-[10px] font-medium">
          <span className="bg-success-500 size-1.5 rounded-full" />
          Live · updates as you demo
        </span>
      </div>

      {/* metric grid */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
          >
            <div className="flex items-center justify-between">
              <span
                className="flex size-6 items-center justify-center rounded-md"
                style={{ backgroundColor: brand.soft, color: brand.primary }}
              >
                <card.icon className="size-3.5" aria-hidden="true" />
              </span>
              <span className="text-paper-50/40 text-[10px]">{card.delta}</span>
            </div>
            <p className="font-display text-paper-50 mt-2 text-xl font-semibold tracking-tight">
              <AnimatedNumber value={card.value} prefix={card.prefix ?? ''} />
            </p>
            <p className="text-paper-50/50 text-[10px] font-medium tracking-wide uppercase">
              {card.label}
            </p>
          </motion.div>
        ))}
        {/* answered pill spans the 5th grid gap */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="flex flex-col justify-center rounded-xl border border-white/10 bg-white/[0.03] p-3"
        >
          <p className="font-display text-success-500 text-xl font-semibold tracking-tight">24/7</p>
          <p className="text-paper-50/50 text-[10px] font-medium tracking-wide uppercase">
            Answered in 3s
          </p>
        </motion.div>
      </div>

      {/* week chart + activity */}
      <div className="mt-3 grid flex-1 grid-cols-1 gap-2 overflow-hidden sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <p className="text-paper-50/50 text-[10px] font-medium tracking-wide uppercase">
            Bookings this week
          </p>
          <div className="mt-3 flex h-20 items-end gap-1.5">
            {config.dashboard.week.map((v, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${(v / maxWeek) * 100}%` }}
                transition={{ delay: 0.15 + i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={cn('flex-1 rounded-t-sm')}
                style={{
                  backgroundColor:
                    i === config.dashboard.week.length - 1
                      ? brand.primary
                      : 'rgba(255,255,255,0.14)',
                }}
              />
            ))}
          </div>
          <div className="text-paper-50/30 mt-1.5 flex justify-between text-[9px]">
            <span>Mon</span>
            <span>Sun</span>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <p className="text-paper-50/50 text-[10px] font-medium tracking-wide uppercase">
            Latest activity
          </p>
          <div className="mt-2 flex flex-col gap-1.5 overflow-y-auto">
            {events.length === 0 ? (
              <p className="text-paper-50/30 mt-2 text-[11px]">
                No activity yet — try booking one, or watch a call.
              </p>
            ) : (
              events.map((ev) => (
                <div key={ev.id} className="flex items-center gap-2 text-[11px]">
                  <span
                    className="flex size-5 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: brand.soft, color: brand.primary }}
                  >
                    <CalendarCheck className="size-3" aria-hidden="true" />
                  </span>
                  <span className="text-paper-50/70 min-w-0 flex-1 truncate">
                    {ev.label[0].toUpperCase() + ev.label.slice(1)} · {ev.detail}
                  </span>
                  <span className="text-success-500 shrink-0 font-medium">{ev.amount}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
