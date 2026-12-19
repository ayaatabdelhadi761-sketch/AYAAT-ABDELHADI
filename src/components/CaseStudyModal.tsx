import { useEffect, useRef } from 'react';
import { Expand, FileText, Image as ImageIcon, Users, X } from 'lucide-react';
import type { CaseStudy, GalleryImage } from '../data/portfolioData';
import type { PortfolioContent } from '../data/portfolioContent';

interface CaseStudyModalProps {
  study: CaseStudy;
  workLabels: PortfolioContent['work'];
  onClose: () => void;
  onOpenLightbox: (images: GalleryImage[], index: number) => void;
  lightboxOpen: boolean;
}

export function CaseStudyModal({
  study,
  workLabels,
  onClose,
  onOpenLightbox,
  lightboxOpen,
}: CaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !lightboxOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`case-title-${study.id}`}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#061124]/75 p-4 backdrop-blur-sm sm:p-6 md:p-10"
      onClick={onClose}
    >
      <div
        className="modal-panel-enter relative my-auto w-full max-w-4xl rounded-2xl border border-navy/12 bg-cream p-6 text-navy shadow-2xl dark:border-sand/20 dark:bg-navy-soft dark:text-cream sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-navy/12 pb-6 dark:border-sand/15">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C4B66] tabular-nums dark:text-[#C2CDDF]">
              {study.index} ·{' '}
              {study.kind === 'group'
                ? workLabels.teamTrainingLabel
                : workLabels.individualLabel}
            </p>
            <h2
              id={`case-title-${study.id}`}
              className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
            >
              {study.title}
            </h2>
            <p className="mt-1 text-base text-[#3C4B66] dark:text-[#C2CDDF]">
              {study.subtitle}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={workLabels.closeCaseStudyAria}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-navy/15 text-navy transition-colors hover:bg-navy hover:text-cream dark:border-sand/25 dark:text-cream dark:hover:bg-cream dark:hover:text-navy cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <dl className="grid grid-cols-1 gap-5 border-b border-navy/12 py-6 dark:border-sand/15 sm:grid-cols-3">
          {study.meta.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-medium uppercase tracking-[0.09em] text-[#3C4B66] dark:text-[#C2CDDF]">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-medium leading-relaxed text-navy dark:text-cream">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {study.groupNote && (
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-sand/45 p-4 text-sm leading-relaxed text-navy dark:bg-navy/70 dark:text-cream/95">
            <Users className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <p>
              <strong className="font-semibold">{workLabels.teamBadge}</strong>{' '}
              {study.groupNote}
            </p>
          </div>
        )}

        <p className="mt-6 max-w-[68ch] text-base leading-[1.78] text-navy/90 dark:text-cream/90">
          {study.summary}
        </p>

        {study.pdfUrl && (
          <div className="mt-5">
            <a
              href={study.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial inline-flex items-center gap-2 text-sm font-medium text-[#3A5E9E] dark:text-periwinkle-light"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {study.pdfLabel ?? workLabels.pdfShort}
            </a>
          </div>
        )}

        <div className="mt-8 border-t border-navy/12 pt-8 dark:border-sand/15">
          <div className="mb-5 flex items-center gap-3">
            <span aria-hidden="true" className="inline-block h-[1.5px] w-6 bg-gold" />
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3A5E9E] dark:text-periwinkle-light">
              {workLabels.uxProcessHeading}
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
            {study.details
              .filter((detail) => detail.phase !== 'ui')
              .map((detail) => (
                <div key={detail.label}>
                  <h4 className="font-serif text-lg font-medium text-navy dark:text-cream">
                    {detail.label}
                  </h4>
                  <p className="mt-2 text-[0.9375rem] leading-[1.72] text-[#3C4B66] dark:text-[#C2CDDF]">
                    {detail.text}
                  </p>
                </div>
              ))}
          </div>
        </div>

        {study.details.some((d) => d.phase === 'ui') && (
          <div className="mt-8 border-t border-navy/12 pt-8 dark:border-sand/15">
            <div className="mb-5 flex items-center gap-3">
              <span aria-hidden="true" className="inline-block h-[1.5px] w-6 bg-gold" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3A5E9E] dark:text-periwinkle-light">
                {workLabels.uiProcessHeading}
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
              {study.details
                .filter((detail) => detail.phase === 'ui')
                .map((detail) => (
                  <div key={detail.label}>
                    <h4 className="font-serif text-lg font-medium text-navy dark:text-cream">
                      {detail.label}
                    </h4>
                    <p className="mt-2 text-[0.9375rem] leading-[1.72] text-[#3C4B66] dark:text-[#C2CDDF]">
                      {detail.text}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        )}

        <div className="mt-10 border-t border-navy/12 pt-8 dark:border-sand/15">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-serif text-xl font-medium">
              {workLabels.screensHeading}
            </h3>
            {study.images.length > 0 && (
              <p className="text-xs text-[#3C4B66] dark:text-[#C2CDDF]">
                {workLabels.slidesHint(study.images.length)}
              </p>
            )}
          </div>

          {study.images.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {study.images.map((image, idx) => {
                const isWide = idx === 0 && study.images.length % 2 === 1;
                return (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => onOpenLightbox(study.images, idx)}
                    className={`group relative overflow-hidden rounded-xl border border-navy/12 bg-cream-soft text-start transition-transform duration-200 hover:-translate-y-0.5 dark:border-sand/18 dark:bg-navy ${
                      isWide ? 'sm:col-span-2' : ''
                    } cursor-pointer`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-sand/30 dark:bg-navy-deep">
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute end-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-navy/80 text-cream opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="px-4 py-3 text-xs leading-relaxed text-[#3C4B66] dark:text-[#C2CDDF]">
                      {image.caption}
                    </p>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-navy/25 bg-sand/30 px-6 py-12 text-center dark:border-sand/25 dark:bg-navy/55">
              <ImageIcon
                className="h-7 w-7 text-gold"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="mt-3 font-serif text-lg font-medium text-navy dark:text-cream">
                {study.comingSoonText ?? 'Full screens coming soon'}
              </p>
              {study.comingSoonSubtext && (
                <p className="mt-1.5 max-w-[42ch] text-xs leading-relaxed text-[#3C4B66] dark:text-[#C2CDDF]">
                  {study.comingSoonSubtext}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
