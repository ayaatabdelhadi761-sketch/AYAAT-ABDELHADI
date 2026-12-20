import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Expand,
  FileText,
  GraduationCap,
  Mail,
  MessageCircle,
  Users,
} from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Reveal } from './components/Reveal';
import { ScrollProgress } from './components/ScrollProgress';
import { AmbientCursor } from './components/AmbientCursor';
import { TiltFrame } from './components/TiltFrame';
import { DesignRibbon } from './components/DesignRibbon';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CVModal } from './components/CVModal';
import { Lightbox } from './components/Lightbox';
import { ASSETS, type GalleryImage } from './data/portfolioData';
import { getPortfolioContent, type Lang } from './data/portfolioContent';

interface LightboxState {
  source: 'eduvia' | 'mandely' | 'creativa';
  index: number;
}

const THEME_STORAGE_KEY = 'ayaat-portfolio-theme';
const LANG_STORAGE_KEY = 'ayaat-portfolio-lang';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      return window.localStorage.getItem(LANG_STORAGE_KEY) === 'ar'
        ? 'ar'
        : 'en';
    } catch {
      return 'en';
    }
  });

  const [activeStudyId, setActiveStudyId] = useState<string | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const content = getPortfolioContent(lang);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = content.dir;
    document.title =
      lang === 'ar'
        ? 'آيات عبد الهادي — مصممة UI/UX'
        : 'Ayaat Abdelhadi — Junior UI/UX Designer';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [content.dir, lang]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.identity.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const eduvia = content.work.caseStudies[0];
  const mandely = content.work.caseStudies[1];
  const activeStudy = activeStudyId
    ? content.work.caseStudies.find((s) => s.id === activeStudyId) ?? null
    : null;

  const creativaPhoto: GalleryImage = {
    src: ASSETS.creativa,
    alt: content.education.creativaAlt,
    caption: content.education.creativaCaption,
  };

  const eduviaPreviewIndices = [9, 10, 11, 3];

  const lightboxImages: GalleryImage[] = lightbox
    ? lightbox.source === 'eduvia'
      ? eduvia.images
      : lightbox.source === 'mandely'
        ? mandely.images
        : [creativaPhoto]
    : [];

  return (
    <div className="min-h-screen bg-cream text-navy dark:bg-navy dark:text-cream">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-cream dark:focus:bg-cream dark:focus:text-navy"
      >
        {content.skipToContent}
      </a>

      <AmbientCursor />
      <ScrollProgress />
      <Header
        content={content}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
      />

      <main id="main-content" key={lang} className="lang-switch-fade relative z-20">
        <Hero content={content} onOpenCV={() => setCvOpen(true)} />
        <DesignRibbon
          items={content.ribbonItems}
          ariaLabel={
            lang === 'ar' ? 'تخصصات التصميم الأساسية' : 'Core design disciplines'
          }
        />

        {/* About */}
        <section
          id="about"
          className="border-t border-navy/12 bg-cream-soft/60 py-20 dark:border-sand/14 dark:bg-navy-soft/45 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <Reveal>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C4B66] dark:text-[#C2CDDF]">
                    {content.about.kicker}
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.15] tracking-tight">
                    {content.about.heading}
                  </h2>
                  <span
                    aria-hidden="true"
                    className="gold-rule mt-5 block h-[2px] w-14 rounded-full"
                  />

                  <figure className="mt-8 max-w-[280px]">
                    <div className="aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#E1D3B8] ring-1 ring-navy/10 dark:ring-sand/20">
                      <img
                        src={ASSETS.portrait}
                        alt={content.about.portraitAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-3 text-xs leading-relaxed text-[#3C4B66] dark:text-[#C2CDDF]">
                      {content.identity.name} · {content.identity.locationShort}
                    </figcaption>
                  </figure>
                </Reveal>
              </div>

              <div className="lg:col-span-8 lg:pt-8">
                <div className="max-w-[64ch] space-y-6 text-[1.03rem] leading-[1.82] text-navy/90 dark:text-cream/90">
                  {content.about.paragraphs.map((paragraph, idx) => (
                    <Reveal key={idx} delay={idx * 55}>
                      <p>{paragraph}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Tools */}
        <section
          id="skills"
          className="border-t border-navy/12 py-20 dark:border-sand/14 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 border-b border-navy/12 pb-10 dark:border-sand/14 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C4B66] dark:text-[#C2CDDF]">
                    {content.skills.kicker}
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.15] tracking-tight">
                    {content.skills.heading}
                  </h2>
                </div>
                <p className="max-w-[42ch] text-[0.95rem] leading-relaxed text-[#3C4B66] dark:text-[#C2CDDF]">
                  {content.skills.note}
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
              {content.skills.groups.map((group, idx) => (
                <Reveal key={group.id} delay={idx * 60}>
                  <div className="border-t border-gold/60 pt-5">
                    <h3 className="font-serif text-xl font-medium text-navy dark:text-cream">
                      {group.title}
                    </h3>
                    <ul className="mt-5 space-y-2.5 text-[0.925rem] leading-[1.64] text-[#3C4B66] dark:text-[#C2CDDF]">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="transition-all duration-200 ease-out hover:-translate-y-0.5 hover:text-[#3A5E9E] dark:hover:text-periwinkle-light"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-14 divide-y divide-navy/12 border-y border-navy/12 dark:divide-sand/14 dark:border-sand/14">
              {content.skills.toolsAndMeta.map((group, idx) => (
                <Reveal key={group.id} delay={idx * 45}>
                  <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline">
                    <h3 className="font-serif text-lg font-medium text-navy dark:text-cream sm:col-span-3">
                      {group.title}
                    </h3>
                    <p className="text-[0.95rem] leading-[1.72] text-[#3C4B66] dark:text-[#C2CDDF] sm:col-span-9">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Design Process */}
        <ProcessSection content={content.process} />

        {/* Selected Work */}
        <section
          id="work"
          className="border-t border-navy/12 py-20 dark:border-sand/14 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 border-b border-navy/12 pb-10 dark:border-sand/14 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C4B66] dark:text-[#C2CDDF]">
                    {content.work.kicker}
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.15] tracking-tight">
                    {content.work.heading}
                  </h2>
                </div>
                <p className="max-w-[40ch] text-[0.95rem] leading-relaxed text-[#3C4B66] dark:text-[#C2CDDF]">
                  {content.work.note}
                </p>
              </div>
            </Reveal>

            {/* Case Study 1: Eduvia */}
            <Reveal className="mt-14">
              <article className="group/work border-b border-navy/12 pb-16 dark:border-sand/14">
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-5">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C4B66] tabular-nums dark:text-[#C2CDDF]">
                      {eduvia.index} · {content.work.individualLabel}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-[2.25rem]">
                      <span className="work-title-underline">{eduvia.title}</span>
                    </h3>
                    <p className="mt-2 text-base text-[#3A5E9E] dark:text-periwinkle-light">
                      {eduvia.subtitle}
                    </p>

                    <p className="mt-5 text-[0.965rem] leading-[1.78] text-[#3C4B66] dark:text-[#C2CDDF]">
                      {eduvia.summary}
                    </p>

                    <div className="mt-6 border-t border-gold/55 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#3A5E9E] dark:text-periwinkle-light">
                        {content.work.uxWorkLabel}
                      </p>
                      <ul className="mt-2.5 space-y-1.5 text-[0.9rem] leading-[1.65] text-navy/90 dark:text-cream/90">
                        {eduvia.uxHighlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <dl className="mt-6 divide-y divide-navy/10 border-y border-navy/10 dark:divide-sand/14 dark:border-sand/14">
                      {eduvia.meta.map((item) => (
                        <div
                          key={item.label}
                          className="grid grid-cols-12 gap-3 py-3 text-sm"
                        >
                          <dt className="col-span-4 font-medium text-navy dark:text-cream">
                            {item.label}
                          </dt>
                          <dd className="col-span-8 text-[#3C4B66] dark:text-[#C2CDDF]">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setActiveStudyId(eduvia.id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-periwinkle px-5 py-2.5 text-sm font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8EAAE0] cursor-pointer"
                      >
                        {content.work.readCaseStudy}
                        <ArrowUpRight
                          className="h-4 w-4 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightbox({ source: 'eduvia', index: 0 })}
                        className="link-editorial text-sm font-medium text-[#3A5E9E] dark:text-periwinkle-light cursor-pointer"
                      >
                        {content.work.viewAllSlides(eduvia.images.length)}
                      </button>
                      {eduvia.pdfUrl && (
                        <a
                          href={eduvia.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-editorial inline-flex items-center gap-1.5 text-sm font-medium text-[#3C4B66] hover:text-navy dark:text-[#C2CDDF] dark:hover:text-cream"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          {content.work.pdfShort}
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    {eduvia.cover && (
                      <TiltFrame>
                        <button
                          type="button"
                          onClick={() => setLightbox({ source: 'eduvia', index: 0 })}
                          className="group relative block w-full overflow-hidden rounded-2xl border border-navy/12 bg-cream-soft shadow-[0_18px_45px_-28px_rgba(11,29,58,0.28)] dark:border-sand/18 dark:bg-navy-soft cursor-pointer"
                        >
                          <div className="relative aspect-[16/9] w-full overflow-hidden">
                            <img
                              src={eduvia.cover.src}
                              alt={eduvia.cover.alt}
                              loading="lazy"
                              className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/work:scale-[1.04]"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute end-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md bg-navy/85 text-cream opacity-0 transition-all duration-200 ease-out group-hover/work:opacity-100 group-focus-visible:opacity-100"
                            >
                              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                            </span>
                          </div>
                        </button>
                      </TiltFrame>
                    )}

                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {eduviaPreviewIndices.map((imgIndex, pos) => {
                        const img = eduvia.images[imgIndex];
                        if (!img) return null;
                        return (
                          <button
                            key={img.src}
                            type="button"
                            onClick={() =>
                              setLightbox({ source: 'eduvia', index: imgIndex })
                            }
                            aria-label={img.alt}
                            className="group overflow-hidden rounded-xl border border-navy/12 bg-cream-soft text-start transition-transform duration-200 ease-out hover:-translate-y-0.5 dark:border-sand/18 dark:bg-navy-soft cursor-pointer"
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden">
                              <img
                                src={img.src}
                                alt={img.alt}
                                loading="lazy"
                                className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                              />
                            </div>
                            <p className="px-2.5 py-1.5 text-[0.72rem] font-medium text-[#3C4B66] dark:text-[#C2CDDF]">
                              {content.work.eduviaPreviewLabels[pos]}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Case Study 2: Mandely Toys */}
            <Reveal className="mt-16">
              <article className="group/work">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="order-2 lg:order-1 lg:col-span-7">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                      <TiltFrame className="sm:col-span-8">
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({ source: 'mandely', index: 0 })
                          }
                          className="group relative block w-full overflow-hidden rounded-2xl border border-navy/12 bg-[#FAF6EE] shadow-[0_18px_45px_-28px_rgba(11,29,58,0.22)] dark:border-sand/18 cursor-pointer"
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden">
                            <img
                              src={mandely.images[0].src}
                              alt={mandely.images[0].alt}
                              loading="lazy"
                              className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/work:scale-[1.04]"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute end-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-navy/85 text-cream opacity-0 transition-all duration-200 ease-out group-hover/work:opacity-100 group-focus-visible:opacity-100"
                            >
                              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                            </span>
                          </div>
                          <p className="border-t border-navy/10 px-4 py-2.5 text-start text-xs text-[#3C4B66]">
                            {content.work.mandelyThumbLabels.shop}
                          </p>
                        </button>
                      </TiltFrame>

                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({ source: 'mandely', index: 1 })
                        }
                        className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/12 bg-[#F8F5EE] shadow-[0_18px_45px_-28px_rgba(11,29,58,0.22)] dark:border-sand/18 sm:col-span-4 cursor-pointer"
                      >
                        <div className="relative flex flex-1 items-center justify-center overflow-hidden p-3 aspect-[3/4] sm:aspect-auto">
                          <img
                            src={mandely.images[1].src}
                            alt={mandely.images[1].alt}
                            loading="lazy"
                            className="h-full max-h-[340px] w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute end-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-navy/85 text-cream opacity-0 transition-all duration-200 ease-out group-hover/work:opacity-100 group-focus-visible:opacity-100"
                          >
                            <Expand className="h-4 w-4" />
                          </span>
                        </div>
                        <p className="border-t border-navy/10 px-4 py-2.5 text-start text-xs text-[#3C4B66]">
                          {content.work.mandelyThumbLabels.flow}
                        </p>
                      </button>
                    </div>
                  </div>

                  <div className="order-1 lg:order-2 lg:col-span-5">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C4B66] tabular-nums dark:text-[#C2CDDF]">
                      {mandely.index} · {content.work.teamTrainingLabel}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-[2.25rem]">
                      <span className="work-title-underline">{mandely.title}</span>
                    </h3>
                    <p className="mt-2 text-base text-[#3A5E9E] dark:text-periwinkle-light">
                      {mandely.subtitle}
                    </p>

                    <p className="mt-5 text-[0.965rem] leading-[1.78] text-[#3C4B66] dark:text-[#C2CDDF]">
                      {mandely.summary}
                    </p>

                    <div className="mt-6 border-t border-gold/55 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#3A5E9E] dark:text-periwinkle-light">
                        {content.work.uxWorkLabel}
                      </p>
                      <ul className="mt-2.5 space-y-1.5 text-[0.9rem] leading-[1.65] text-navy/90 dark:text-cream/90">
                        {mandely.uxHighlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-sand/45 p-3.5 text-[0.875rem] leading-relaxed text-navy dark:bg-navy-soft dark:text-cream/90">
                      <Users
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <p>
                        <strong className="font-semibold">
                          {content.work.teamBadge}
                        </strong>{' '}
                        {mandely.groupNote}
                      </p>
                    </div>

                    <dl className="mt-6 divide-y divide-navy/10 border-y border-navy/10 dark:divide-sand/14 dark:border-sand/14">
                      {mandely.meta.map((item) => (
                        <div
                          key={item.label}
                          className="grid grid-cols-12 gap-3 py-3 text-sm"
                        >
                          <dt className="col-span-4 font-medium text-navy dark:text-cream">
                            {item.label}
                          </dt>
                          <dd className="col-span-8 text-[#3C4B66] dark:text-[#C2CDDF]">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setActiveStudyId(mandely.id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-periwinkle px-5 py-2.5 text-sm font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8EAAE0] cursor-pointer"
                      >
                        {content.work.readCaseStudy}
                        <ArrowUpRight
                          className="h-4 w-4 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({ source: 'mandely', index: 0 })
                        }
                        className="link-editorial text-sm font-medium text-[#3A5E9E] dark:text-periwinkle-light cursor-pointer"
                      >
                        {content.work.inspectScreens}
                      </button>
                      {mandely.pdfUrl && (
                        <a
                          href={mandely.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-editorial inline-flex items-center gap-1.5 text-sm font-medium text-[#3C4B66] hover:text-navy dark:text-[#C2CDDF] dark:hover:text-cream"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          {content.work.pdfShort}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* Services & Packages */}
        <ServicesSection
          services={content.services}
          packages={content.packages}
          whatsappUrl={content.identity.whatsappUrl}
          kafiilUrl={content.identity.kafiil}
        />

        {/* Education & Learning */}
        <section
          id="education"
          className="border-t border-navy/12 bg-cream-soft/60 py-20 dark:border-sand/14 dark:bg-navy-soft/45 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 border-b border-navy/12 pb-10 dark:border-sand/14 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C4B66] dark:text-[#C2CDDF]">
                    {content.education.kicker}
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.15] tracking-tight">
                    {content.education.heading}
                  </h2>
                </div>
                <GraduationCap
                  className="hidden h-7 w-7 text-gold md:block"
                  aria-hidden="true"
                />
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
                {content.education.items.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 55}>
                    <div className="border-t border-navy/18 pt-5 dark:border-sand/20">
                      <p className="text-xs font-medium uppercase tracking-[0.09em] text-[#3A5E9E] tabular-nums dark:text-periwinkle-light">
                        {item.status}
                      </p>
                      <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-navy dark:text-cream">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[0.94rem] leading-[1.72] text-[#3C4B66] dark:text-[#C2CDDF]">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="lg:col-span-5">
                <Reveal delay={120}>
                  <figure>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({ source: 'creativa', index: 0 })
                      }
                      aria-label={content.education.viewFullPhotoAria}
                      className="group relative block w-full overflow-hidden rounded-2xl border border-navy/12 bg-sand/30 shadow-[0_18px_45px_-28px_rgba(11,29,58,0.28)] dark:border-sand/20 cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={ASSETS.creativa}
                          alt={creativaPhoto.alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-[50%_50%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute end-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-navy/85 text-cream opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                        >
                          <Expand className="h-4 w-4" />
                        </span>
                      </div>
                    </button>
                    <figcaption className="mt-3 text-sm text-[#3C4B66] dark:text-[#C2CDDF]">
                      {content.education.creativaCaption}
                    </figcaption>
                  </figure>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="bg-navy py-20 text-cream dark:bg-navy-deep sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-block h-[1.5px] w-7 bg-gold"
                    />
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-cream/75">
                      {content.contact.kicker}
                    </p>
                  </div>
                  <h2 className="mt-4 font-serif text-[clamp(2.25rem,4.4vw,3.5rem)] font-medium leading-[1.12] tracking-tight text-cream">
                    {content.contact.heading}
                  </h2>
                  <p className="mt-5 max-w-[54ch] text-base leading-[1.78] text-cream/85">
                    {content.contact.locationLine}
                  </p>
                  <p className="mt-3 text-base font-medium text-cream">
                    {content.contact.availabilityLine}
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${content.identity.email}`}
                      className="btn-primary-sheen inline-flex min-h-12 items-center gap-2 rounded-lg bg-periwinkle px-6 py-3 text-[0.9375rem] font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8EAAE0]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {content.contact.emailCta}
                    </a>
                    <a
                      href={content.identity.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-sand/35 px-5 py-3 text-[0.9375rem] font-medium text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-periwinkle hover:bg-periwinkle/12"
                    >
                      <MessageCircle className="h-4 w-4 text-periwinkle-light" aria-hidden="true" />
                      {content.contact.whatsappCta}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-sand/30 px-5 py-3 text-[0.9375rem] font-medium text-cream transition-colors hover:border-cream hover:bg-cream/10 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-4 w-4 text-gold" aria-hidden="true" />
                          {content.contact.emailCopied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          {content.contact.copyEmail}
                        </>
                      )}
                    </button>
                    <span className="sr-only" aria-live="polite">
                      {copiedEmail ? content.contact.emailCopiedAria : ''}
                    </span>
                  </div>
                </div>

                <div className="border-t border-sand/18 pt-8 lg:col-span-4 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-0">
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.1em] text-cream/65">
                        {content.contact.emailLabel}
                      </p>
                      <a
                        href={`mailto:${content.identity.email}`}
                        dir="ltr"
                        className="mt-1 inline-block break-all text-[0.95rem] font-medium text-periwinkle-light transition-colors hover:text-cream"
                      >
                        {content.identity.email}
                      </a>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.1em] text-cream/65">
                        {content.contact.whatsappLabel}
                      </p>
                      <a
                        href={content.identity.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="mt-1 inline-block text-[0.95rem] font-medium tabular-nums text-periwinkle-light transition-colors hover:text-cream"
                      >
                        {content.identity.whatsappDisplay}
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                      <a
                        href={content.identity.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial text-[0.95rem] font-medium text-cream transition-colors hover:text-periwinkle-light"
                      >
                        {content.contact.linkedinLabel}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </a>
                      <a
                        href={content.identity.behance}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial text-[0.95rem] font-medium text-cream transition-colors hover:text-periwinkle-light"
                      >
                        {content.contact.behanceLabel}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </a>
                      <a
                        href={content.identity.kafiil}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial text-[0.95rem] font-medium text-cream transition-colors hover:text-periwinkle-light"
                      >
                        {content.contact.kafiilLabel}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-sand/18 pt-8 text-sm text-cream/70 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <img
                  src={ASSETS.logo}
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-7 rounded-sm object-cover ring-1 ring-sand/25"
                />
                <span>© {content.identity.name}, 2026</span>
              </div>
              <p className="text-xs text-cream/60">
                {content.identity.title} · {content.identity.locationCompact}
              </p>
            </footer>
          </div>
        </section>
      </main>

      {activeStudy && (
        <CaseStudyModal
          study={activeStudy}
          workLabels={content.work}
          onClose={() => setActiveStudyId(null)}
          onOpenLightbox={(imgs, idx) => {
            const source = imgs === eduvia.images ? 'eduvia' : 'mandely';
            setLightbox({ source, index: idx });
          }}
          lightboxOpen={lightbox !== null}
        />
      )}

      {cvOpen && (
        <CVModal content={content} onClose={() => setCvOpen(false)} />
      )}

      {lightbox && (
        <Lightbox
          images={lightboxImages}
          currentIndex={lightbox.index}
          labels={content.lightbox}
          onClose={() => setLightbox(null)}
          onChangeIndex={(nextIndex) =>
            setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
        />
      )}
    </div>
  );
}
