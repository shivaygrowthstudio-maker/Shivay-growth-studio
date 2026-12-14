import {
  Language,
  STUDIO_EMAIL,
  STUDIO_LOCATION,
  STUDIO_PHONE_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/demos';
import { ThemeMode } from '../App';

interface FooterProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
}

export function Footer({
  language,
  onChangeLanguage,
  theme,
  onChangeTheme,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e6d8bd] bg-[#1a0b0a] py-12 text-[#e8d9c5] dark:border-white/10 dark:bg-[#050811] dark:text-slate-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-base font-bold text-[#f1d89b] dark:text-white"
            >
              <span
                aria-hidden="true"
                className="grid h-7 w-7 place-items-center rounded-md bg-[#c9a45c] text-xs font-extrabold text-[#1a0b0a] dark:bg-blue-600 dark:text-white"
              >
                S
              </span>
              <span>Shivay Growth Studio</span>
            </a>
            <p className="mt-3 text-xs leading-relaxed text-[#d3c5b6] dark:text-slate-400">
              Digital Marketing &amp; Web Studio — local businesses को online grow करने में
              मदद करती है।
            </p>
            <p className="mt-2 text-xs text-[#a99b8d] dark:text-slate-500">
              Social Media · Ads · SEO · Websites · WhatsApp
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#f1d89b] dark:text-white">
              Company
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#d3c5b6] dark:text-slate-400">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#about" className="hover:text-white">About Us</a></li>
              <li><a href="#process" className="hover:text-white">Our Process</a></li>
              <li><a href="#work" className="hover:text-white">Our Work</a></li>
              <li><a href="#demos" className="hover:text-white">Live Demos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#f1d89b] dark:text-white">
              Services
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#d3c5b6] dark:text-slate-400">
              <li><a href="#solutions" className="hover:text-white">Social Media Management</a></li>
              <li><a href="#solutions" className="hover:text-white">Meta &amp; Google Ads</a></li>
              <li><a href="#solutions" className="hover:text-white">Local SEO &amp; Maps</a></li>
              <li><a href="#solutions" className="hover:text-white">Website Development</a></li>
              <li><a href="#pricing" className="hover:text-white">Growth Packages</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#f1d89b] dark:text-white">
              Contact &amp; Preferences
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#d3c5b6] dark:text-slate-400">
              <li>
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="tabular-nums hover:text-white">
                  {STUDIO_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${STUDIO_EMAIL}`} className="hover:text-white">
                  {STUDIO_EMAIL}
                </a>
              </li>
              <li>{STUDIO_LOCATION}</li>
              <li className="flex flex-wrap gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onChangeLanguage(language === 'hi' ? 'en' : 'hi')}
                  className="font-semibold text-[#f1d89b] hover:underline dark:text-sky-400"
                >
                  {language === 'hi' ? 'Switch to English' : 'हिंदी में देखें'}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="font-semibold text-[#f1d89b] hover:underline dark:text-sky-400"
                >
                  {theme === 'dark' ? 'Light Theme' : 'Dark Theme'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-white/15 pt-6 text-xs text-[#a99b8d] dark:border-white/10 dark:text-slate-500">
          &copy; {year} Shivay Growth Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
