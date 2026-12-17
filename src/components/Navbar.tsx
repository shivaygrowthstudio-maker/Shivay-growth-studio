import { useState } from 'react';
import { ArrowUpRight, Bot, Box, Instagram, Menu, X, Youtube } from 'lucide-react';
import {
  Language,
  STUDIO_INSTAGRAM,
  STUDIO_INSTAGRAM_HANDLE,
  STUDIO_YOUTUBE,
  STUDIO_YOUTUBE_HANDLE,
} from '../data/demos';

interface NavbarProps {
  language: Language;
  onOpenAgentBot?: () => void;
}

const NAV_ITEMS: { hi: string; en: string; href: string }[] = [
  { hi: 'होम', en: 'Home', href: '#home' },
  { hi: '3D वेबऐप', en: '3D WebApp', href: '#studio3d' },
  { hi: 'सर्विसेस', en: 'Services', href: '#solutions' },
  { hi: 'लाइव डेमो', en: 'Live Demos', href: '#demos' },
  { hi: 'पैकेज', en: 'Pricing', href: '#pricing' },
  { hi: 'संपर्क', en: 'Contact', href: '#contact' },
];

export function Navbar({ language, onOpenAgentBot }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e6d8bd] bg-[#faf5ec]/90 backdrop-blur-md transition-colors duration-200 dark:border-white/10 dark:bg-[#070b14]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2 whitespace-nowrap shrink-0 text-sm sm:text-base font-bold tracking-tight text-[#35100f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35100f] dark:text-white dark:focus-visible:outline-blue-500"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#35100f] text-sm font-extrabold text-[#f1d89b] dark:bg-blue-600 dark:text-white"
          >
            S
          </span>
          <span className="font-display truncate max-w-[140px] sm:max-w-none">Shivay Growth Studio</span>
        </a>

        {/* Zone 2: 6 concise single-line text links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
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

        {/* Zone 3: Social Icons & primary action */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Live AI Agent Button right in Navbar */}
          <button
            type="button"
            onClick={onOpenAgentBot}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-md hover:opacity-95 transition-all"
          >
            <Bot className="h-4 w-4 animate-bounce" />
            <span>{language === 'hi' ? 'AI बॉट' : 'AI Bot'}</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          </button>

          <a
            href={STUDIO_YOUTUBE}
            target="_blank"
            rel="noopener noreferrer"
            title={`YouTube: ${STUDIO_YOUTUBE_HANDLE}`}
            className="hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e6d8bd] bg-white text-red-600 hover:bg-rose-50 transition-colors dark:border-white/10 dark:bg-[#0d1426] dark:hover:bg-white/10"
          >
            <Youtube className="h-4 w-4" />
          </a>

          <a
            href={STUDIO_INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            title={`Instagram: ${STUDIO_INSTAGRAM_HANDLE}`}
            className="hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e6d8bd] bg-white text-pink-600 hover:bg-pink-50 transition-colors dark:border-white/10 dark:bg-[#0d1426] dark:hover:bg-white/10"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#35100f] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#f5dfb1] transition-colors duration-150 hover:bg-[#4d1816] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35100f] dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500 dark:focus-visible:outline-blue-400"
          >
            <span>{language === 'hi' ? 'फ्री कंसल्टेशन' : 'Free Consultation'}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#d9c7a3] text-[#35100f] transition-colors hover:bg-[#efe6d4] md:hidden dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#e6d8bd] bg-white px-4 py-4 md:hidden dark:border-white/10 dark:bg-[#0b1120]"
        >
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAgentBot?.();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-md"
            >
              <Bot className="h-4 w-4 animate-bounce" />
              <span>{language === 'hi' ? '🤖 AI एजेंट से लाइव बात करें' : '🤖 Live AI Agent Chat'}</span>
              <span className="rounded-full bg-emerald-400 px-1.5 py-0.5 text-[9px] font-extrabold text-slate-900">
                LIVE
              </span>
            </button>

            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#35100f] transition-colors hover:bg-[#faf5ec] dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {language === 'hi' ? item.hi : item.en}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#35100f] px-4 py-2.5 text-sm font-semibold text-[#f5dfb1] dark:bg-blue-600 dark:text-white"
            >
              <span>{language === 'hi' ? 'फ्री कंसल्टेशन' : 'Free Consultation'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
