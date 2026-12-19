import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImage } from '../data/portfolioData';
import type { PortfolioContent } from '../data/portfolioContent';

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number;
  labels: PortfolioContent['lightbox'];
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  images,
  currentIndex,
  labels,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const current = images[currentIndex];
  const hasMultiple = images.length > 1;

  const triggerClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    setIsOpen(false);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(onClose, prefersReduced ? 80 : 240);
  }, [isClosing, onClose]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setIsOpen(true));
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        triggerClose();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        onChangeIndex((currentIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [currentIndex, hasMultiple, images.length, onChangeIndex, triggerClose]);

  useEffect(() => {
    if (!hasMultiple) return;
    const nextIdx = (currentIndex + 1) % images.length;
    const prevIdx = (currentIndex - 1 + images.length) % images.length;
    const nextImg = new Image();
    nextImg.src = images[nextIdx].src;
    if (prevIdx !== nextIdx) {
      const prevImg = new Image();
      prevImg.src = images[prevIdx].src;
    }
  }, [currentIndex, hasMultiple, images]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${labels.previewPrefix}: ${current.alt}`}
      className={`lightbox-backdrop fixed inset-0 z-[70] flex flex-col bg-[#061124]/95 p-4 text-cream backdrop-blur-sm sm:p-8 ${
        isOpen ? 'is-open' : ''
      }`}
      onClick={triggerClose}
    >
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p dir="ltr" className="text-sm font-medium tabular-nums text-cream/80">
          {String(currentIndex + 1).padStart(2, '0')} /{' '}
          {String(images.length).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={triggerClose}
          aria-label={labels.closeAria}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sand/25 bg-navy/80 text-cream transition-colors duration-200 hover:bg-cream hover:text-navy cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        dir="ltr"
        className="relative mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() =>
              onChangeIndex((currentIndex - 1 + images.length) % images.length)
            }
            aria-label={labels.prevAria}
            className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-sand/25 bg-navy/85 text-cream transition-colors duration-200 hover:bg-cream hover:text-navy sm:left-2 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          className={`lightbox-image max-h-full max-w-full rounded-xl object-contain shadow-2xl ${
            isOpen ? 'is-open' : ''
          }`}
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
            aria-label={labels.nextAria}
            className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-sand/25 bg-navy/85 text-cream transition-colors duration-200 hover:bg-cream hover:text-navy sm:right-2 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      <div
        className="mx-auto w-full max-w-3xl pt-4 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm leading-relaxed text-cream/90">
          {current.caption}
        </p>
      </div>
    </div>
  );
}
