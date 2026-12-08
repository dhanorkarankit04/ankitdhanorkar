import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#certifications', id: 'certifications', label: 'Certifications' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isLight = theme === 'light';

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      setScrollProgress(progress);
      setScrolled(scrollTop > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-canvas/88 backdrop-blur-md border-b border-edge/12 light:shadow-xs'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-lavender"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Strict 3-Zone Top Bar Contract */}
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              data-active={activeSection === link.id}
              className={`nav-link-underline text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                activeSection === link.id
                  ? 'text-ink'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle + Primary CTA Action (+ Mobile Drawer Toggle) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isLight ? 'Switch to dark mode' : 'Switch to light mode'
            }
            aria-pressed={isLight}
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-edge/18 bg-surface/80 text-ink transition-all duration-200 hover:border-accent-cyan/50 hover:text-accent-cyan light:shadow-xs"
          >
            {isLight ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#resume"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-accent-cyan px-4 py-2 text-xs font-semibold text-cta-ink whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-mint light:hover:bg-accent-blue"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-edge/20 bg-surface/80 text-ink md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Panel */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`md:hidden overflow-hidden border-b border-edge/15 bg-canvas/96 backdrop-blur-xl transition-all duration-200 ${
          mobileMenuOpen
            ? 'max-h-[460px] opacity-100'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-w-[1600px] flex-col gap-1 px-4 sm:px-6 py-5"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                activeSection === link.id
                  ? 'bg-surface text-accent-cyan'
                  : 'text-ink-muted hover:bg-surface/60 hover:text-ink'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-3 pt-3 border-t border-edge/12">
            <a
              href="#resume"
              onClick={() => setMobileMenuOpen(false)}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-accent-cyan px-4 py-2.5 text-sm font-semibold text-cta-ink"
            >
              View Resume &amp; Summary
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
