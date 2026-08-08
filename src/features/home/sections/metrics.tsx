import { CountUp } from '@/components/shared/count-up';
import { Reveal } from '@/components/shared/reveal';
import { Section } from '@/components/shared/section';
import { scrollTo } from '@/components/shared/scroll-to';
import { track } from '@/lib/analytics';
import { METRICS } from '../data';
import { useDemo, type DemoView } from '../demo/demo-context';

/** Where each metric's proof lives on the page. */
const JUMPS: { section: string; view?: DemoView }[] = [
  { section: '#home', view: 'dashboard' },
  { section: '#home', view: 'chat' },
  { section: '#results' },
  { section: '#work' },
];

/** Dark metrics band: animated numbers right under the hero. */
export function Metrics() {
  const { setView } = useDemo();

  return (
    <Section
      as="div"
      className="bg-ink-950 border-t border-white/5 py-16 sm:py-20"
      ariaLabel="Results at a glance"
    >
      <Reveal className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {METRICS.map((metric, i) => {
          const jump = JUMPS[i] ?? JUMPS[0];
          return (
            <button
              key={metric.label}
              type="button"
              onClick={() => {
                if (jump.view) setView(jump.view);
                scrollTo(jump.section);
                track('cta_click', { cta: 'metric_proof', metric: metric.label });
              }}
              className="group focus-visible:ring-signal-500/60 flex cursor-pointer flex-col items-center gap-2 rounded-2xl text-center transition-transform duration-300 focus-visible:ring-2 focus-visible:outline-none active:scale-[0.97]"
              aria-label={`${metric.label} — see the proof`}
            >
              <p className="font-display text-signal-400 group-hover:from-signal-300 group-hover:to-signal-600 flex items-baseline text-5xl font-semibold tracking-tight transition-colors duration-300 group-hover:bg-gradient-to-b group-hover:bg-clip-text group-hover:text-transparent sm:text-6xl">
                <CountUp value={metric.value} decimals={metric.decimals ?? 0} />
                {metric.suffix ? (
                  <span className="text-3xl sm:text-4xl">{metric.suffix}</span>
                ) : null}
              </p>
              <p className="text-paper-50 text-sm font-semibold">{metric.label}</p>
              <p className="text-paper-50/40 text-xs">{metric.sublabel}</p>
            </button>
          );
        })}
      </Reveal>
    </Section>
  );
}
