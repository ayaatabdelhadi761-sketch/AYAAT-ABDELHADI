import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Clock,
  GitBranch,
  Layout,
  MessageCircle,
  RefreshCw,
  Search,
} from 'lucide-react';
import type { PortfolioContent } from '../data/portfolioContent';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  services: PortfolioContent['services'];
  packages: PortfolioContent['packages'];
  whatsappUrl: string;
  kafiilUrl: string;
}

const SERVICE_ICONS = {
  research: Search,
  structure: GitBranch,
  ui: Layout,
} as const;

function buildWhatsappLink(baseUrl: string, message: string): string {
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}text=${encodeURIComponent(message)}`;
}

export function ServicesSection({
  services,
  packages,
  whatsappUrl,
  kafiilUrl,
}: ServicesSectionProps) {
  return (
    <>
      {/* Services */}
      <section
        id="services"
        className="border-t border-navy/12 bg-cream-soft/60 py-20 dark:border-sand/14 dark:bg-navy-soft/45 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 border-b border-navy/12 pb-10 dark:border-sand/14 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[60ch]">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C4B66] dark:text-[#C2CDDF]">
                  {services.kicker}
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.15] tracking-tight">
                  {services.heading}
                </h2>
                <span
                  aria-hidden="true"
                  className="gold-rule mt-5 block h-[2px] w-14 rounded-full"
                />
                <p className="mt-5 text-[0.985rem] leading-[1.8] text-[#3C4B66] dark:text-[#C2CDDF]">
                  {services.intro}
                </p>
              </div>

              <a
                href="#packages"
                className="link-editorial shrink-0 self-start text-sm font-semibold text-[#3A5E9E] dark:text-periwinkle-light lg:self-end"
              >
                {services.jumpToPackages}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
            {services.items.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <Reveal key={service.number} delay={idx * 65}>
                  <article className="group flex h-full flex-col border-t border-gold/65 pt-6">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-serif text-2xl font-medium tabular-nums text-[#3A5E9E] dark:text-periwinkle-light">
                        {service.number}
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy/6 text-navy transition-colors duration-200 group-hover:bg-periwinkle/25 dark:bg-cream/8 dark:text-cream">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-[1.45rem] font-medium leading-snug text-navy dark:text-cream">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-[1.76] text-[#3C4B66] dark:text-[#C2CDDF]">
                      {service.summary}
                    </p>

                    <div className="mt-auto pt-6">
                      <p className="border-t border-navy/10 pt-4 text-[0.875rem] leading-relaxed text-[#3C4B66] dark:border-sand/14 dark:text-[#C2CDDF]">
                        <strong className="font-semibold text-navy dark:text-cream">
                          {service.idealForLabel}:
                        </strong>{' '}
                        {service.idealFor}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={180}>
            <p className="mt-12 border-t border-navy/12 pt-6 text-[0.92rem] leading-relaxed text-[#3C4B66] dark:border-sand/14 dark:text-[#C2CDDF]">
              {services.proofNote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Packages */}
      <section
        id="packages"
        className="border-t border-navy/12 py-20 dark:border-sand/14 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 border-b border-navy/12 pb-10 dark:border-sand/14 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C4B66] dark:text-[#C2CDDF]">
                  {packages.kicker}
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.15] tracking-tight">
                  {packages.heading}
                </h2>
              </div>
              <p className="max-w-[42ch] text-[0.95rem] leading-relaxed text-[#3C4B66] dark:text-[#C2CDDF]">
                {packages.note}
              </p>
            </div>
          </Reveal>

          {/* 3 Core Packages */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {packages.items.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 65} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-navy/12 bg-cream-soft p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_20px_44px_-28px_rgba(11,29,58,0.28)] dark:border-sand/18 dark:bg-navy-soft sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] tabular-nums text-[#3A5E9E] dark:text-periwinkle-light">
                      {pkg.number}
                    </span>
                    <div className="text-end">
                      <p className="text-[0.72rem] font-medium uppercase tracking-[0.08em] text-[#3C4B66] dark:text-[#C2CDDF]">
                        {packages.startingFromLabel}
                      </p>
                      <p className="font-serif text-3xl font-medium tabular-nums text-navy dark:text-cream">
                        {pkg.price}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-4 font-serif text-[1.45rem] font-medium leading-snug text-navy dark:text-cream">
                    {pkg.title}
                  </h3>
                  <p className="mt-2.5 text-[0.935rem] leading-[1.72] text-[#3C4B66] dark:text-[#C2CDDF]">
                    {pkg.description}
                  </p>

                  <div className="mt-5 rounded-xl bg-sand/40 px-4 py-3 text-[0.87rem] leading-relaxed text-navy/90 dark:bg-navy/55 dark:text-cream/90">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[#3A5E9E] dark:text-periwinkle-light">
                      {packages.whoForLabel}
                    </p>
                    <p className="mt-1">{pkg.whoFor}</p>
                  </div>

                  <div className="mt-6 flex-1">
                    <p className="text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-navy dark:text-cream">
                      {packages.deliverablesLabel}
                    </p>
                    <ul className="mt-3 space-y-2.5 text-[0.9rem] leading-[1.6] text-[#3C4B66] dark:text-[#C2CDDF]">
                      {pkg.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-gold"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-navy/12 py-4 text-[0.85rem] dark:border-sand/14">
                    <div>
                      <dt className="flex items-center gap-1.5 text-[0.74rem] font-medium uppercase tracking-[0.06em] text-[#3C4B66] dark:text-[#C2CDDF]">
                        <Clock className="h-3.5 w-3.5 text-[#3A5E9E] dark:text-periwinkle-light" aria-hidden="true" />
                        {packages.deliveryLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-navy dark:text-cream">
                        {pkg.deliveryTime}
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 text-[0.74rem] font-medium uppercase tracking-[0.06em] text-[#3C4B66] dark:text-[#C2CDDF]">
                        <RefreshCw className="h-3.5 w-3.5 text-[#3A5E9E] dark:text-periwinkle-light" aria-hidden="true" />
                        {packages.revisionsLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-navy dark:text-cream">
                        {pkg.revisions}
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={buildWhatsappLink(whatsappUrl, pkg.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-navy/18 bg-transparent px-4 py-2.5 text-sm font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-periwinkle hover:bg-periwinkle hover:text-navy dark:border-sand/25 dark:text-cream dark:hover:border-periwinkle dark:hover:bg-periwinkle dark:hover:text-navy"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {packages.inquireCta}
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Optional Full UX/UI Package */}
          <Reveal delay={120} className="mt-8">
            <article className="overflow-hidden rounded-2xl bg-navy p-7 text-cream shadow-[0_24px_55px_-30px_rgba(11,29,58,0.5)] ring-1 ring-gold/40 dark:bg-navy-deep sm:p-9 lg:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-block h-[1.5px] w-7 bg-gold"
                    />
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-gold">
                      {packages.optionalBadge}
                    </p>
                  </div>

                  <h3 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-medium leading-tight text-cream">
                    {packages.fullPackage.title}
                  </h3>
                  <p className="mt-3 max-w-[54ch] text-[0.98rem] leading-[1.78] text-cream/85">
                    {packages.fullPackage.description}
                  </p>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-cream/75">
                    <strong className="font-semibold text-cream">
                      {packages.whoForLabel}:
                    </strong>{' '}
                    {packages.fullPackage.whoFor}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 text-[0.92rem] leading-relaxed text-cream/90 sm:grid-cols-2">
                    {packages.fullPackage.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-sand/20 pt-7 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-0">
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-cream/70">
                    {packages.startingFromLabel}
                  </p>
                  <p className="mt-1 font-serif text-[clamp(2.5rem,4vw,3.25rem)] font-medium leading-none tabular-nums text-cream">
                    {packages.fullPackage.price}
                  </p>

                  <dl className="mt-6 divide-y divide-sand/18 border-y border-sand/18 text-sm">
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="flex items-center gap-2 text-cream/75">
                        <Clock className="h-4 w-4 text-periwinkle-light" aria-hidden="true" />
                        {packages.deliveryLabel}
                      </dt>
                      <dd className="font-medium text-cream">
                        {packages.fullPackage.deliveryTime}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="flex items-center gap-2 text-cream/75">
                        <RefreshCw className="h-4 w-4 text-periwinkle-light" aria-hidden="true" />
                        {packages.revisionsLabel}
                      </dt>
                      <dd className="font-medium text-end text-cream">
                        {packages.fullPackage.revisions}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                    <a
                      href={buildWhatsappLink(
                        whatsappUrl,
                        packages.fullPackage.whatsappMessage
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-sheen inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-periwinkle px-6 py-3 text-sm font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8EAAE0]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {packages.inquireCta}
                    </a>
                    <a
                      href={kafiilUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-sand/30 px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:border-periwinkle hover:bg-periwinkle/12"
                    >
                      {packages.kafiilCta}
                      <ArrowUpRight
                        className="h-4 w-4 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Disclaimer + CTA */}
          <Reveal delay={160}>
            <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-navy/12 pt-6 dark:border-sand/14 md:flex-row md:items-center">
              <div className="max-w-[66ch] space-y-1.5">
                <p className="text-xs leading-relaxed text-[#3C4B66] dark:text-[#C2CDDF]">
                  {packages.disclaimer}
                </p>
                <p className="text-[0.95rem] font-medium text-navy dark:text-cream">
                  {packages.ctaLine}
                </p>
              </div>
              <a
                href={kafiilUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial shrink-0 text-sm font-semibold text-[#3A5E9E] dark:text-periwinkle-light"
              >
                {packages.kafiilCta}
                <ArrowUpRight
                  className="h-4 w-4 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
