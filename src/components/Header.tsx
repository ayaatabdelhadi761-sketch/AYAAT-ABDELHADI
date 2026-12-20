import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { ASSETS } from '../data/portfolioData';
import type { PortfolioContent } from '../data/portfolioContent';

interface HeaderProps {
  content: PortfolioContent;
  isDark: boolean;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

interface IndicatorStyle {
  left: number;
  width: number;
  opacity: number;
}

const TRACKED_SECTION_MAP: Record<string, string> = {
  packages: '#services',
};

export function Header({
  content,
  isDark,
  onToggleTheme,
  onToggleLang,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('#top');
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState<IndicatorStyle>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const clickLockRef = useRef<number>(0);

  const updateIndicator = useCallback(() => {
    const navEl = navRef.current;
    const activeEl = linkRefs.current.get(activeId);

    if (!navEl || !activeEl || activeId === '#contact') {
      setIndicator((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }

    const navRect = navEl.getBoundingClientRect();
    const linkRect = activeEl.getBoundingClientRect();

    setIndicator({
      left: linkRect.left - navRect.left,
      width: linkRect.width,
      opacity: 1,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator, content.lang]);

  useEffect(() => {
    const navEl = navRef.current;
    const handleResize = () => updateIndicator();
    window.addEventListener('resize', handleResize, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (navEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(navEl);
    }

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => updateIndicator());
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
    };
  }, [updateIndicator]);

  useEffect(() => {
    let rafId = 0;
    const orderedIds = [
      'top',
      ...content.navLinks
        .map((l) => l.href.replace('#', ''))
        .filter((id) => id !== 'top'),
      'packages',
      'contact',
    ];

    const resolveActiveSection = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 20);

      // Avoid flickering through intermediate links during smooth-scroll clicks
      if (Date.now() < clickLockRef.current) {
        return;
      }

      if (y < 140) {
        setActiveId('#top');
        return;
      }

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && y >= maxScroll - 48) {
        setActiveId('#contact');
        return;
      }

      const probeY = y + Math.min(window.innerHeight * 0.3, 240);
      let current = '#top';

      for (const id of orderedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (probeY >= top) {
          current = TRACKED_SECTION_MAP[id] ?? `#${id}`;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(resolveActiveSection);
      }
    };

    resolveActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [content.navLinks]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveId(href);
    setMenuOpen(false);
    clickLockRef.current = Date.now() + 750;
  };

  return (
    <header
      className={`nav-enter sticky top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? 'border-b border-navy/12 bg-cream/92 shadow-[0_10px_30px_-22px_rgba(11,29,58,0.35)] backdrop-blur-md dark:border-sand/18 dark:bg-navy/92 dark:shadow-[0_10px_30px_-20px_rgba(0,0,0,0.55)]'
          : 'border-b border-transparent bg-cream/65 backdrop-blur-sm dark:bg-navy/65'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a
          href="#top"
          onClick={() => handleNavClick('#top')}
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap text-navy transition-opacity duration-200 hover:opacity-90 dark:text-cream"
          aria-label={content.backToTopAria}
        >
          <img
            src={ASSETS.logo}
            alt="Ayaat Abdelhadi logo"
            className="h-9 w-9 rounded-md object-cover ring-1 ring-navy/10 transition-transform duration-300 ease-out group-hover:scale-105 dark:ring-sand/25"
          />
          <span className="font-serif text-[1.02rem] font-medium tracking-tight">
            {content.identity.name}
          </span>
        </a>

        <nav
          ref={navRef}
          aria-label={content.lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="relative hidden items-center gap-1 lg:flex"
        >
          {content.navLinks.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                ref={(el) => {
                  if (el) linkRefs.current.set(link.href, el);
                  else linkRefs.current.delete(link.href);
                }}
                onClick={() => handleNavClick(link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-[0.875rem] transition-all duration-200 ease-out ${
                  isActive
                    ? 'font-semibold text-navy dark:text-cream'
                    : 'text-[#3C4B66] hover:bg-navy/6 hover:text-navy dark:text-[#C2CDDF] dark:hover:bg-cream/8 dark:hover:text-cream'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Smooth sliding gold active indicator (LTR & RTL safe) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-gold transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              transform: `translate3d(${indicator.left + 12}px, 0, 0)`,
              width: `${Math.max(indicator.width - 24, 0)}px`,
              opacity: indicator.opacity,
            }}
          />
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={content.switchLangAria}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 text-xs font-semibold text-navy transition-colors duration-200 hover:bg-navy/8 dark:text-cream dark:hover:bg-cream/10 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-[#3A5E9E] dark:text-periwinkle-light" aria-hidden="true" />
            <span>{content.switchLangLabel}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? content.themeToLightAria : content.themeToDarkAria}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-navy transition-colors duration-200 hover:bg-navy/8 dark:text-cream dark:hover:bg-cream/10 cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </button>

          <a
            href="#contact"
            onClick={() => handleNavClick('#contact')}
            className={`group hidden min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold text-navy shadow-[0_4px_14px_-8px_rgba(11,29,58,0.45)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#8EAAE0] hover:shadow-[0_8px_18px_-8px_rgba(11,29,58,0.5)] sm:inline-flex ${
              activeId === '#contact'
                ? 'bg-[#8EAAE0] ring-2 ring-gold/70 ring-offset-2 ring-offset-cream dark:ring-offset-navy'
                : 'bg-periwinkle'
            }`}
          >
            {content.contactCtaShort}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? content.closeMenuAria : content.openMenuAria}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-navy transition-colors duration-200 hover:bg-navy/8 dark:text-cream dark:hover:bg-cream/10 lg:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth animated mobile & tablet drawer */}
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
          menuOpen
            ? 'grid-rows-[1fr] border-t border-navy/10 opacity-100 dark:border-sand/15'
            : 'grid-rows-[0fr] border-t border-transparent opacity-0 pointer-events-none'
        }`}
      >
        <nav
          id="mobile-nav"
          aria-hidden={!menuOpen}
          aria-label={content.lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
          className="min-h-0 bg-cream px-5 py-4 dark:bg-navy sm:px-8"
        >
          <ul className="flex flex-col divide-y divide-navy/10 dark:divide-sand/12">
            {content.navLinks.map((link) => {
              const isActive = activeId === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => handleNavClick(link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between py-3 ps-3 text-[0.95rem] transition-all duration-200 border-s-2 ${
                      isActive
                        ? 'border-gold font-semibold text-navy dark:text-cream'
                        : 'border-transparent font-medium text-[#3C4B66] hover:border-periwinkle/60 hover:text-navy dark:text-[#C2CDDF] dark:hover:text-cream'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => handleNavClick('#contact')}
            className="group mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-periwinkle px-5 py-3 text-sm font-semibold text-navy transition-all duration-200 ease-out hover:bg-[#8EAAE0]"
          >
            {content.contactCtaShort}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </a>
        </nav>
      </div>
    </header>
  );
}
