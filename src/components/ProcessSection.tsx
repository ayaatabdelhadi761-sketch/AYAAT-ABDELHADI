import { useEffect, useRef, useState } from 'react';
import type { PortfolioContent } from '../data/portfolioContent';
import { Reveal } from './Reveal';

interface ProcessSectionProps {
  content: PortfolioContent['process'];
}

export function ProcessSection({ content }: ProcessSectionProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const [lineProgress, setLineProgress] = useState(0);
  const [activeSteps, setActiveSteps] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setLineProgress(1);
      setActiveSteps(new Set(content.steps.map((s) => s.number)));
      return;
    }

    let rafId = 0;

    const updateLine = () => {
      const rect = node.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.72;
      const total = Math.max(rect.height, 1);
      const passed = viewportTrigger - rect.top;
      const clamped = Math.min(Math.max(passed / total, 0), 1);
      setLineProgress(clamped);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateLine);
    };

    updateLine();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [content.steps]);

  const markActive = (stepNumber: string) => {
    setActiveSteps((prev) => {
      if (prev.has(stepNumber)) return prev;
      const next = new Set(prev);
      next.add(stepNumber);
      return next;
    });
  };

  return (
    <section
      id="process"
      className="border-t border-navy/12 bg-cream-soft/60 py-20 dark:border-sand/14 dark:bg-navy-soft/45 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C4B66] dark:text-[#C2CDDF]">
                  {content.kicker}
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.16] tracking-tight">
                  {content.heading}
                </h2>
                <span
                  aria-hidden="true"
                  className="gold-rule mt-5 block h-[2px] w-14 rounded-full"
                />
                <p className="mt-6 max-w-[38ch] text-[0.975rem] leading-[1.78] text-[#3C4B66] dark:text-[#C2CDDF]">
                  {content.intro}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="relative ps-8 sm:ps-10">
              <div
                aria-hidden="true"
                className="absolute bottom-2 start-2.5 top-2 w-[1.5px] bg-navy/12 dark:bg-sand/15 sm:start-3"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-2 start-2.5 top-2 w-[1.5px] origin-top bg-periwinkle transition-transform duration-150 ease-out sm:start-3"
                style={{ transform: `scaleY(${lineProgress})` }}
              />

              <ol
                ref={listRef}
                className="divide-y divide-navy/12 border-y border-navy/12 dark:divide-sand/14 dark:border-sand/14"
              >
                {content.steps.map((step, idx) => {
                  const isHighlighted = activeSteps.has(step.number);
                  return (
                    <Reveal
                      key={step.number}
                      delay={Math.min(idx * 45, 240)}
                      threshold={0.15}
                      onVisible={() => markActive(step.number)}
                    >
                      <li className="group/step relative grid grid-cols-12 items-baseline gap-4 py-6 sm:py-7">
                        <span
                          aria-hidden="true"
                          className={`absolute -start-[27px] top-8 h-2.5 w-2.5 rounded-full border-2 transition-all duration-300 group-hover/step:scale-125 group-hover/step:border-gold group-hover/step:bg-gold sm:-start-[33px] ${
                            isHighlighted
                              ? 'border-periwinkle bg-periwinkle'
                              : 'border-navy/25 bg-cream dark:border-sand/30 dark:bg-navy'
                          }`}
                        />

                        <span
                          className={`col-span-2 font-serif text-2xl font-medium tabular-nums transition-all duration-300 group-hover/step:translate-x-1 rtl:group-hover/step:-translate-x-1 sm:text-3xl ${
                            isHighlighted
                              ? 'text-[#3A5E9E] dark:text-periwinkle-light'
                              : 'text-navy/40 dark:text-cream/40'
                          }`}
                        >
                          {step.number}
                        </span>
                        <div className="col-span-10">
                          <h3 className="font-serif text-xl font-medium text-navy dark:text-cream">
                            {step.title}
                          </h3>
                          <p className="mt-2 max-w-[58ch] text-[0.95rem] leading-[1.72] text-[#3C4B66] dark:text-[#C2CDDF]">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    </Reveal>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
