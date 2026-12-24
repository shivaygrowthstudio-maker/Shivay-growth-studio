import { useState } from 'react';
import { ArrowUpRight, Instagram, Menu, X, Youtube } from 'lucide-react';
import {
  Language,
  STUDIO_INSTAGRAM,
  STUDIO_INSTAGRAM_HANDLE,
  STUDIO_YOUTUBE,
  STUDIO_YOUTUBE_HANDLE,
} from '../data/demos';

interface NavbarProps {
  language: Language;
}

const NAV_ITEMS: { hi: string; en: string; href: string }[] = [
  { hi: 'होम', en: 'Home', href: '#home' },
  { hi: '3D वेबऐप', en: '3D WebApp', href: '#studio3d' },
  { hi: 'सर्विसेस', en: 'Services', href: '#solutions' },
  { hi: 'लाइव डेमो', en: 'Live Demos', href: '#demos' },
  { hi: 'पैकेज', en: 'Pricing', href: '#pricing' },
  { hi: 'संपर्क', en: 'Contact', href: '#contact' },
];

export function Navbar({ language }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e6d8bd] bg-[#faf5ec]/95 backdrop-blur-md transition-colors duration-200 dark:border-white/10 dark:bg-[#070b14]/90">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="flex min-w-0 shrink-0 items-center gap-2 whitespace-nowrap text-sm font-bold tracking-tight text-[#35100f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35100f] sm:text-base dark:text-white dark:focus-visible:outline-blue-500"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#35100f] text-sm font-extrabold text-[#f1d89b] dark:bg-blue-600 dark:text-white"
          >
            S
          </span>
          <span className="font-display">Shivay Growth Studio</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex lg:gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#4e3f35] transition-colors duration-150 hover:text-[#35100f] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35100f] dark:text-slate-300 dark:hover:text-white dark:focus-visible:outline-blue-500"
            >
              {language === 'hi' ? item.hi : item.en}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            className="hidden min-h-10 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#35100f] px-4 py-2 text-sm font-semibold text-[#f5dfb1] transition-colors duration-150 hover:bg-[#4d1816] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35100f] sm:inline-flex dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500 dark:focus-visible:outline-blue-400"
          >
            <span>{language === 'hi' ? 'फ्री कंसल्टेशन' : 'Free Consultation'}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#d9c7a3] text-[#35100f] transition-colors hover:bg-[#efe6d4] md:hidden dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#e6d8bd] bg-white px-4 py-4 shadow-xl md:hidden dark:border-white/10 dark:bg-[#0b1120]"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#35100f] transition-colors hover:bg-[#faf5ec] dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {language === 'hi' ? item.hi : item.en}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-[#35100f] px-4 py-2.5 text-sm font-semibold text-[#f5dfb1] dark:bg-blue-600 dark:text-white"
            >
              <span>{language === 'hi' ? 'फ्री कंसल्टेशन' : 'Free Consultation'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#e6d8bd] pt-3 dark:border-white/10">
              <a
                href={STUDIO_YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[#e6d8bd] bg-[#faf5ec] px-3 text-xs font-semibold text-red-700 dark:border-white/10 dark:bg-white/5 dark:text-red-300"
              >
                <Youtube className="h-4 w-4 text-red-600" aria-hidden="true" />
                <span>YouTube</span>
              </a>
              <a
                href={STUDIO_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[#e6d8bd] bg-[#faf5ec] px-3 text-xs font-semibold text-pink-700 dark:border-white/10 dark:bg-white/5 dark:text-pink-300"
              >
                <Instagram className="h-4 w-4 text-pink-600" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
