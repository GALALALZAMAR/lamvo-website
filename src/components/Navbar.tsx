import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, BRAND_NAME } from '../config';
import { NAV_ITEMS } from '../data/lamvoContent';
import { GooglePlayButton } from './GooglePlayButton';

interface NavbarProps {
  onDownloadPlaceholder: () => void;
}

export function Navbar({ onDownloadPlaceholder }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#0C0E24]/88 backdrop-blur-xl border-b border-[#8B5CF6]/25'
          : 'bg-[#090B1A]/60 backdrop-blur-md border-b border-[#8B5CF6]/12'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Logo & Wordmark */}
        <a
          href="#hero"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] rounded-lg"
        >
          <img
            src={ASSETS.dragonLogo}
            alt="شعار Lamvo"
            referrerPolicy="no-referrer"
            className="h-10 w-10 rounded-xl object-cover ring-1 ring-[#8B5CF6]/55 shadow-lg shadow-[#8B5CF6]/20"
          />
          <span className="font-display text-2xl font-black tracking-tight text-royal-gradient">
            {BRAND_NAME}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text nav links (Desktop) */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#CBD5E1]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-right after:scale-x-0 after:bg-gradient-to-l after:from-[#8B5CF6] after:to-[#3B82F6] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary CTA + Mobile/iPad Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <GooglePlayButton
            size="sm"
            label="حمّل التطبيق"
            onPlaceholderClick={onDownloadPlaceholder}
            className="hidden sm:inline-flex"
          />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#1E1641]/70 text-white transition-colors hover:border-[#60A5FA]/65 hover:text-[#93C5FD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & iPad Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden overflow-hidden transition-all duration-200 border-t border-[#8B5CF6]/20 bg-[#0F1029]/95 backdrop-blur-xl ${
          menuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none border-t-0'
        }`}
      >
        <nav
          aria-label="قائمة الجوال"
          className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-4 sm:px-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[46px] items-center rounded-xl px-4 text-base font-medium text-[#CBD5E1] transition-colors hover:bg-[#1E1641]/80 hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-3 pt-3 border-t border-[#8B5CF6]/18 sm:hidden">
            <GooglePlayButton
              size="md"
              label="حمّل التطبيق من Google Play"
              onPlaceholderClick={() => {
                setMenuOpen(false);
                onDownloadPlaceholder();
              }}
              className="w-full"
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
