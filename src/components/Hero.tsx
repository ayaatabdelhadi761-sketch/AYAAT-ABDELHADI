import { useState, type MouseEvent } from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import { ASSETS } from '../data/portfolioData';
import type { PortfolioContent } from '../data/portfolioContent';

interface HeroProps {
  content: PortfolioContent;
  onOpenCV: () => void;
}

export function Hero({ content, onOpenCV }: HeroProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto max-w-6xl overflow-x-clip px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div
            className="hero-stagger mb-5 flex items-center gap-3"
            style={{ animationDelay: '90ms' }}
          >
            <span
              aria-hidden="true"
              className="gold-rule inline-block h-[2px] w-8 rounded-full"
            />
            <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-[#3C4B66] dark:text-[#C2CDDF]">
              {content.hero.badge}
            </p>
          </div>

          <div
            className="hero-stagger mb-5"
            style={{ animationDelay: '180ms' }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#3A5E9E] dark:text-periwinkle-light">
              {content.hero.greeting}
            </p>
            <p className="mt-1 font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] font-medium tracking-tight text-navy dark:text-cream">
              {content.identity.name}
            </p>
          </div>

          <h1
            key={content.lang}
            className="font-serif text-[clamp(2.2rem,4.7vw,3.85rem)] font-medium leading-[1.08] tracking-[-0.025em] text-navy dark:text-cream"
          >
            {content.hero.headlineLines.map((line, index) => (
              <span key={line} className="hero-line-mask">
                <span
                  className="hero-line-inner"
                  style={{ animationDelay: `${270 + index * 90}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div
            className="hero-stagger"
            style={{ animationDelay: '540ms' }}
          >
            <p className="mt-6 max-w-[54ch] text-[1.125rem] leading-[1.68] text-navy/90 dark:text-cream/90">
              {content.hero.subheadline}
            </p>
            <p className="mt-4 max-w-[56ch] text-[0.975rem] leading-[1.78] text-[#3C4B66] dark:text-[#C2CDDF]">
              {content.hero.intro}
            </p>
          </div>

          <div
            className="hero-stagger mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: '630ms' }}
          >
            <button
              type="button"
              onClick={onOpenCV}
              className="btn-primary-sheen group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-periwinkle px-7 py-3 text-[0.95rem] font-semibold text-navy shadow-[0_8px_22px_-12px_rgba(11,29,58,0.45)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#8EAAE0] hover:shadow-[0_14px_28px_-12px_rgba(11,29,58,0.5)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-navy dark:focus-visible:outline-cream cursor-pointer"
            >
              <FileText
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              {content.hero.primaryCta}
            </button>
            <a
              href="#work"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-navy/35 px-6 py-3 text-[0.95rem] font-medium text-navy transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-navy hover:bg-navy/5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-periwinkle dark:border-sand/35 dark:text-cream dark:hover:border-cream dark:hover:bg-cream/5"
            >
              {content.hero.secondaryCta}
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <dl
            className="hero-stagger mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-navy/14 pt-6 dark:border-sand/18"
            style={{ animationDelay: '720ms' }}
          >
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.09em] text-[#3C4B66] dark:text-[#C2CDDF]">
                {content.hero.roleLabel}
              </dt>
              <dd className="mt-1.5 text-[0.9375rem] font-medium text-navy dark:text-cream">
                {content.identity.title}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.09em] text-[#3C4B66] dark:text-[#C2CDDF]">
                {content.hero.locationLabel}
              </dt>
              <dd className="mt-1.5 text-[0.9375rem] font-medium text-navy dark:text-cream">
                {content.identity.locationCompact}
              </dd>
            </div>
          </dl>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[350px] sm:max-w-[390px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 top-12 transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(${pointer.x * -18}px, ${pointer.y * -14}px, 0)`,
              }}
            >
              <div className="shape-float-a h-24 w-24 rounded-full bg-periwinkle/30 blur-xl dark:bg-periwinkle/24" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-7 bottom-16 transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(${pointer.x * 16}px, ${pointer.y * 12}px, 0)`,
              }}
            >
              <div className="shape-float-b h-28 w-28 rounded-full bg-sand/75 blur-xl dark:bg-sand/18" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 left-10 transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(${pointer.x * -10}px, ${pointer.y * 10}px, 0)`,
              }}
            >
              <div className="shape-float-c h-12 w-12 rounded-full bg-periwinkle/38 blur-md dark:bg-periwinkle/30" />
            </div>

            {/* Crisp orbiting dots inspired by Ayaat's compass logo */}
            <span
              aria-hidden="true"
              className="logo-dot-a pointer-events-none absolute -top-2 end-10 z-20 h-3 w-3 rounded-full bg-periwinkle shadow-[0_0_12px_rgba(123,155,214,0.65)]"
            />
            <span
              aria-hidden="true"
              className="logo-dot-b pointer-events-none absolute -start-4 top-1/3 z-20 h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_10px_rgba(201,162,75,0.6)]"
            />
            <span
              aria-hidden="true"
              className="logo-dot-c pointer-events-none absolute -end-3 bottom-12 z-20 h-2 w-2 rounded-full bg-periwinkle/90"
            />

            <div
              aria-hidden="true"
              className="hero-portrait-reveal pointer-events-none absolute -bottom-3 -end-3 start-4 top-4 rounded-t-[999px] rounded-b-2xl border border-gold/55 transition-transform duration-500 ease-out dark:border-gold/45"
              style={{
                animationDelay: '720ms',
                transform: `translate3d(${pointer.x * 8}px, ${pointer.y * 6}px, 0)`,
              }}
            />
            <div
              className="hero-portrait-reveal relative aspect-[4/4.8] w-full overflow-hidden rounded-t-[999px] rounded-b-2xl bg-[#E1D3B8] shadow-[0_24px_60px_-28px_rgba(11,29,58,0.28)] ring-1 ring-navy/10 transition-transform duration-500 ease-out dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] dark:ring-sand/20"
              style={{
                animationDelay: '630ms',
                transform: `translate3d(${pointer.x * -4}px, ${pointer.y * -4}px, 0)`,
              }}
            >
              <img
                src={ASSETS.portrait}
                alt={content.hero.portraitAlt}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
