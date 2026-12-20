import { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Printer,
  X,
} from 'lucide-react';
import type { PortfolioContent } from '../data/portfolioContent';

interface CVModalProps {
  content: PortfolioContent;
  onClose: () => void;
}

export function CVModal({ content, onClose }: CVModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('cv-modal-open');
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove('cv-modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handlePrint = () => {
    window.print();
  };

  const labels = content.cv;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="cv-print-root fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel-enter cv-print-panel relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-navy/15 bg-cream text-navy shadow-[0_30px_80px_-24px_rgba(11,29,58,0.55)] dark:border-sand/20 dark:bg-navy dark:text-cream">
        {/* Top toolbar (hidden on print) */}
        <div className="cv-no-print flex items-center justify-between gap-4 border-b border-navy/12 bg-cream-soft px-5 py-3.5 dark:border-sand/14 dark:bg-navy-soft sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3A5E9E] dark:text-periwinkle-light">
            {labels.modalKicker}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-periwinkle px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:bg-[#8EAAE0] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{labels.printCta}</span>
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={labels.closeAria}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-navy transition-colors hover:bg-navy/8 dark:text-cream dark:hover:bg-cream/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Sheet */}
        <div className="cv-print-sheet overflow-y-auto px-6 py-8 sm:px-10 sm:py-9">
          {/* Header */}
          <header className="border-b border-navy/15 pb-6 dark:border-sand/18">
            <h2
              id="cv-modal-title"
              className="font-serif text-[clamp(1.85rem,3.4vw,2.5rem)] font-medium leading-tight tracking-tight text-navy dark:text-cream"
            >
              {content.identity.name}
            </h2>
            <p className="mt-1.5 text-base font-medium text-[#3A5E9E] dark:text-periwinkle-light">
              {content.identity.title}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.875rem] text-[#3C4B66] dark:text-[#C2CDDF]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {content.identity.locationCompact}
              </span>
              <a
                href={`mailto:${content.identity.email}`}
                dir="ltr"
                className="inline-flex items-center gap-1.5 hover:text-navy dark:hover:text-cream"
              >
                <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {content.identity.email}
              </a>
              <a
                href={content.identity.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="inline-flex items-center gap-1.5 tabular-nums hover:text-navy dark:hover:text-cream"
              >
                <MessageCircle className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {content.identity.whatsappDisplay}
              </a>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-[#3A5E9E] dark:text-periwinkle-light">
              <a
                href={content.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                {content.contact.linkedinLabel}
                <ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" aria-hidden="true" />
              </a>
              <a
                href={content.identity.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                {content.contact.behanceLabel}
                <ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" aria-hidden="true" />
              </a>
              <a
                href={content.identity.kafiil}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                {content.contact.kafiilLabel}
                <ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-6 border-b border-navy/12 pb-6 dark:border-sand/14">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3A5E9E] dark:text-periwinkle-light">
              {labels.summaryHeading}
            </h3>
            <p className="mt-2.5 text-[0.94rem] leading-[1.78] text-navy/90 dark:text-cream/90">
              {content.hero.intro}
            </p>
          </section>

          {/* Projects */}
          <section className="mt-6 border-b border-navy/12 pb-6 dark:border-sand/14">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3A5E9E] dark:text-periwinkle-light">
              {labels.projectsHeading}
            </h3>
            <div className="mt-4 space-y-5">
              {content.work.caseStudies.map((study) => (
                <div key={study.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-serif text-lg font-medium text-navy dark:text-cream">
                      {study.title}{' '}
                      <span className="font-sans text-sm font-normal text-[#3C4B66] dark:text-[#C2CDDF]">
                        — {study.subtitle}
                      </span>
                    </h4>
                    <span className="text-xs font-medium text-[#3A5E9E] dark:text-periwinkle-light">
                      {study.kind === 'individual'
                        ? content.work.individualLabel
                        : content.work.teamTrainingLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.9rem] leading-[1.68] text-[#3C4B66] dark:text-[#C2CDDF]">
                    {study.summary}
                  </p>
                  <ul className="mt-2 space-y-1 text-[0.875rem] leading-[1.6] text-navy/90 dark:text-cream/90">
                    {study.uxHighlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Skills & Tools */}
          <section className="mt-6 border-b border-navy/12 pb-6 dark:border-sand/14">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3A5E9E] dark:text-periwinkle-light">
              {labels.skillsHeading}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {content.skills.groups.map((group) => (
                <div key={group.id}>
                  <h4 className="text-sm font-semibold text-navy dark:text-cream">
                    {group.title}
                  </h4>
                  <p className="mt-1.5 text-[0.875rem] leading-[1.65] text-[#3C4B66] dark:text-[#C2CDDF]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-navy/10 pt-4 dark:border-sand/12 sm:grid-cols-3">
              {content.skills.toolsAndMeta.map((meta) => (
                <div key={meta.id}>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-navy dark:text-cream">
                    {meta.title}
                  </h4>
                  <p className="mt-1 text-[0.85rem] leading-relaxed text-[#3C4B66] dark:text-[#C2CDDF]">
                    {meta.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3A5E9E] dark:text-periwinkle-light">
              {labels.educationHeading}
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {content.education.items.map((item) => (
                <div key={item.title} className="border-t border-navy/12 pt-3 dark:border-sand/14">
                  <p className="text-xs font-medium text-[#3A5E9E] tabular-nums dark:text-periwinkle-light">
                    {item.status}
                  </p>
                  <h4 className="mt-1 text-sm font-semibold text-navy dark:text-cream">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-[0.85rem] leading-relaxed text-[#3C4B66] dark:text-[#C2CDDF]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
