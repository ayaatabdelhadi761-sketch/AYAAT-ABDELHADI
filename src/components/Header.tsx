import { useEffect, useState } from 'react';
import { ArrowRight, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { ASSETS } from '../data/portfolioData';
import type { PortfolioContent } from '../data/portfolioContent';

interface HeaderProps {
  content: PortfolioContent;
  isDark: boolean;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

export function Header({
  content,
  isDark,
  onToggleTheme,
  onToggleLang,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observedIds = [...content.navLinks.map((l) => l.href), '#contact'];
    const sections = observedIds
      .map((href) => document.querySelector(href))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    for (const section of sections) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, [content.navLinks]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`nav-enter sticky top-0 z-40 transition-all duration-200 ease-out ${
        scrolled
          ? 'border-b border-navy/12 bg-cream/85 backdrop-blur-md dark:border-sand/18 dark:bg-navy/85'
          : 'border-b border-transparent bg-cream/55 backdrop-blur-sm dark:bg-navy/55'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-navy dark:text-cream"
          aria-label={content.backToTopAria}
        >
          <img
            src={ASSETS.logo}
            alt="Ayaat Abdelhadi logo"
            className="h-9 w-9 rounded-md object-cover ring-1 ring-navy/10 dark:ring-sand/25"
          />
          <span className="font-serif text-[1.02rem] font-medium tracking-tight">
            {content.identity.name}
          </span>
        </a>

        <nav
          aria-label={content.lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {content.navLinks.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative shrink-0 whitespace-nowrap text-sm transition-colors duration-200 ${
                  isActive
                    ? 'font-medium text-navy dark:text-cream'
                    : 'text-[#3C4B66] hover:text-navy dark:text-[#C2CDDF] dark:hover:text-cream'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gold transition-transform duration-200 ease-out ltr:origin-left rtl:origin-right ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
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
            className="group hidden min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-periwinkle px-4 py-2 text-xs font-semibold text-navy shadow-[0_4px_14px_-8px_rgba(11,29,58,0.45)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#8EAAE0] hover:shadow-[0_8px_18px_-8px_rgba(11,29,58,0.5)] md:inline-flex"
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
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-navy transition-colors duration-200 hover:bg-navy/8 dark:text-cream dark:hover:bg-cream/10 md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={content.lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
          className="border-t border-navy/10 bg-cream px-5 py-4 dark:border-sand/15 dark:bg-navy md:hidden"
        >
          <ul className="flex flex-col divide-y divide-navy/10 dark:divide-sand/12">
            {content.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3 text-[0.95rem] font-medium text-navy transition-colors duration-200 hover:text-[#3A5E9E] dark:text-cream dark:hover:text-periwinkle-light"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="group mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-periwinkle px-5 py-3 text-sm font-semibold text-navy transition-all duration-200 ease-out hover:bg-[#8EAAE0]"
          >
            {content.contactCtaShort}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </a>
        </nav>
      )}
    </header>
  );
}
