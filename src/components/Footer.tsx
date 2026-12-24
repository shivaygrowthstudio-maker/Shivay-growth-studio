import {
  Language,
  STUDIO_EMAIL,
  STUDIO_INSTAGRAM,
  STUDIO_INSTAGRAM_HANDLE,
  STUDIO_LOCATION,
  STUDIO_PHONE_ALT,
  STUDIO_PHONE_DISPLAY,
  STUDIO_YOUTUBE,
  STUDIO_YOUTUBE_HANDLE,
  WHATSAPP_BUSINESS,
  WHATSAPP_PERSONAL,
  GOOGLE_MAPS_SEARCH_URL,
} from '../data/demos';
import { ThemeMode } from '../App';
import { Instagram, MapPin, Youtube } from 'lucide-react';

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
    <footer className="border-t border-[#e6d8bd] bg-[#1a0b0a] pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] text-[#e8d9c5] dark:border-white/10 dark:bg-[#050811] dark:text-slate-300">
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

            {/* Social Icons row */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={STUDIO_YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                title={`YouTube: ${STUDIO_YOUTUBE_HANDLE}`}
                className="flex items-center gap-1.5 text-xs text-[#f1d89b] hover:text-white bg-white/5 hover:bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/10 transition-colors"
              >
                <Youtube className="h-4 w-4 text-red-500" />
                <span>{STUDIO_YOUTUBE_HANDLE}</span>
              </a>
              <a
                href={STUDIO_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                title={`Instagram: ${STUDIO_INSTAGRAM_HANDLE}`}
                className="flex items-center gap-1.5 text-xs text-[#f1d89b] hover:text-white bg-white/5 hover:bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/10 transition-colors"
              >
                <Instagram className="h-4 w-4 text-pink-500" />
                <span>{STUDIO_INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#f1d89b] dark:text-white">
              Company
            </h4>
            <ul className="mt-3 space-y-1 text-xs text-[#d3c5b6] dark:text-slate-400">
              <li><a href="#home" className="inline-flex min-h-8 items-center hover:text-white">Home</a></li>
              <li><a href="#about" className="inline-flex min-h-8 items-center hover:text-white">About Us</a></li>
              <li><a href="#process" className="inline-flex min-h-8 items-center hover:text-white">Our Process</a></li>
              <li><a href="#work" className="inline-flex min-h-8 items-center hover:text-white">Our Work</a></li>
              <li><a href="#demos" className="inline-flex min-h-8 items-center hover:text-white">Live Demos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#f1d89b] dark:text-white">
              Services
            </h4>
            <ul className="mt-3 space-y-1 text-xs text-[#d3c5b6] dark:text-slate-400">
              <li><a href="#solutions" className="inline-flex min-h-8 items-center hover:text-white">Social Media Management</a></li>
              <li><a href="#solutions" className="inline-flex min-h-8 items-center hover:text-white">Meta &amp; Google Ads</a></li>
              <li><a href="#solutions" className="inline-flex min-h-8 items-center hover:text-white">Local SEO &amp; Maps</a></li>
              <li><a href="#solutions" className="inline-flex min-h-8 items-center hover:text-white">Website Development</a></li>
              <li><a href="#pricing" className="inline-flex min-h-8 items-center hover:text-white">Growth Packages</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#f1d89b] dark:text-white">
              Contact &amp; Location
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#d3c5b6] dark:text-slate-400">
              <li>
                <span className="text-[11px] text-[#a99b8d] block">WhatsApp Business:</span>
                <a href={`tel:+${WHATSAPP_BUSINESS}`} className="tabular-nums font-semibold hover:text-white">
                  {STUDIO_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <span className="text-[11px] text-[#a99b8d] block">Personal WhatsApp / Call:</span>
                <a href={`tel:+${WHATSAPP_PERSONAL}`} className="tabular-nums font-semibold hover:text-white">
                  {STUDIO_PHONE_ALT}
                </a>
              </li>
              <li>
                <span className="text-[11px] text-[#a99b8d] block">Official Email:</span>
                <a href={`mailto:${STUDIO_EMAIL}`} className="break-all hover:text-white">
                  {STUDIO_EMAIL}
                </a>
              </li>
              <li>
                <span className="text-[11px] text-[#a99b8d] block">Location:</span>
                <p className="leading-snug text-xs">{STUDIO_LOCATION}</p>
                <a
                  href={GOOGLE_MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[#f1d89b] hover:underline mt-1"
                >
                  <MapPin className="h-3 w-3" />
                  <span>Google Maps Directions</span>
                </a>
              </li>
              <li className="flex flex-wrap gap-4 border-t border-white/10 pt-2">
                <button
                  type="button"
                  onClick={() => onChangeLanguage(language === 'hi' ? 'en' : 'hi')}
                  className="inline-flex min-h-9 items-center font-semibold text-[#f1d89b] hover:underline dark:text-sky-400"
                >
                  {language === 'hi' ? 'Switch to English' : 'हिंदी में देखें'}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="inline-flex min-h-9 items-center font-semibold text-[#f1d89b] hover:underline dark:text-sky-400"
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
