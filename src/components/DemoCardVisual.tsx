import { useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Bot,
  Building2,
  Cake,
  Carrot,
  ChefHat,
  Compass,
  CreditCard,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  Landmark,
  MonitorPlay,
  Pill,
  Shirt,
  ShoppingBag,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Store,
  Utensils,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import { BusinessDemo } from '../data/demos';

function getDemoIcon(demo: BusinessDemo) {
  if (demo.microSite === 'weekendkitchen') return ChefHat;
  if (demo.microSite === 'prakash') return ShoppingBasket;
  if (demo.microSite === 'xyzbasket') return ShoppingBag;
  if (demo.microSite === 'vegetablehub') return Carrot;
  if (demo.microSite === 'tiwaritiffin') return Utensils;
  if (demo.microSite === 'shivayheritage') return UtensilsCrossed;
  if (demo.microSite === 'foodcosta') return Store;
  if (demo.microSite === 'rajendra') return Shirt;
  if (demo.microSite === 'aanchal') return Sparkles;
  if (demo.microSite === 'newlook') return ShoppingBag;
  if (demo.microSite === 'diksha' || demo.microSite === 'chromapad') return BookOpen;
  if (demo.microSite === 'disha') return Compass;
  if (demo.microSite === 'bhuvika') return GraduationCap;
  if (demo.microSite === 'nalanda') return Landmark;
  if (demo.microSite === 'civils') return BookMarked;
  if (
    demo.microSite === 'vyaparwa' ||
    demo.microSite === 'bakeryagent' ||
    demo.microSite === 'devidassbot' ||
    demo.microSite === 'parivarvault'
  ) {
    return Bot;
  }
  if (demo.microSite === 'smilecare' || demo.microSite === 'primehospital') return HeartPulse;
  if (demo.microSite === 'herculis') return Dumbbell;
  if (demo.microSite === 'glamourstudio') return Sparkles;
  if (
    demo.microSite === 'partypilot' ||
    demo.microSite === 'devidassbakery' ||
    demo.microSite === 'devidassstore' ||
    demo.microSite === 'crumbflow'
  ) {
    return Cake;
  }

  if (demo.microSite === 'cardmaker') return CreditCard;
  if (demo.microSite === 'madaanmedicose') return Pill;
  if (demo.microSite === 'newmanishmobile') return Smartphone;
  if (demo.microSite === 'realestate') return Building2;
  if (demo.microSite === 'homeservice') return Wrench;
  if (demo.microSite === 'yashcloth' || demo.microSite === 'angelsalon') return Sparkles;

  return MonitorPlay;
}

export function DemoCardVisual({ demo }: { demo: BusinessDemo }) {
  const Icon = getDemoIcon(demo);
  const [imgError, setImgError] = useState(false);
  const isCleanBanner =
    demo.microSite === 'yashcloth' ||
    demo.microSite === 'weekendkitchen' ||
    demo.microSite === 'diksha' ||
    demo.microSite === 'nalanda' ||
    demo.microSite === 'foodcosta' ||
    demo.microSite === 'realestate' ||
    demo.microSite === 'aanchal' ||
    demo.microSite === 'vegetablehub' ||
    demo.microSite === 'xyzbasket' ||
    demo.microSite === 'devidassstore' ||
    demo.microSite === 'newlook' ||
    demo.microSite === 'shivayheritage' ||
    demo.microSite === 'tiwaritiffin' ||
    demo.microSite === 'rajendra' ||
    demo.microSite === 'prakash' ||
    demo.microSite === 'herculis' ||
    demo.microSite === 'civils' ||
    demo.microSite === 'devidassbakery' ||
    demo.microSite === 'glamourstudio' ||
    demo.microSite === 'primehospital' ||
    demo.microSite === 'devidassbot' ||
    demo.microSite === 'disha' ||
    demo.microSite === 'bhuvika' ||
    demo.microSite === 'chromapad' ||
    demo.microSite === 'madaanmedicose' ||
    demo.microSite === 'newmanishmobile' ||
    demo.microSite === 'vyaparwa' ||
    demo.microSite === 'homeservice' ||
    demo.microSite === 'partypilot' ||
    demo.microSite === 'cardmaker' ||
    demo.microSite === 'parivarvault' ||
    demo.microSite === 'bakeryagent' ||
    demo.microSite === 'angelsalon' ||
    demo.id === 12;

  return (
    <div className="preserve-3d relative m-0 flex w-full flex-col justify-between overflow-hidden border-b border-[#e6d8bd] p-0 dark:border-white/10">
      {/* Indian Photographic / Storefront Banner */}
      {!imgError ? (
        <img
          src={demo.imageSrc}
          alt={`${demo.name} showcase preview for ${demo.business}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="aspect-video w-full"
          style={{
            background: `linear-gradient(135deg, ${demo.brandTheme.headerBg} 0%, ${demo.brandTheme.buttonBg} 100%)`,
          }}
        />
      )}

      {!isCleanBanner && (
        <>
          {/* Measured Gradient Contrast Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/25"
          />

          <div className="preserve-3d pointer-events-none absolute inset-0 z-10 flex flex-col justify-between">
            {/* Top Brand-Colored Simulated Browser Bar (3D Z-Layer) */}
            <div
              className="card-depth-z-sm flex items-center justify-between px-4 py-2 text-white shadow-md"
              style={{ backgroundColor: demo.brandTheme.headerBg }}
            >
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: demo.brandTheme.accentText }}
                />
                <span className="h-2 w-2 rounded-full bg-white/45" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
              </div>
              <span className="max-w-[190px] truncate text-[11px] font-semibold tracking-wide text-white/95">
                {demo.business}
              </span>
            </div>

            {/* Center Architectural Focal Preview (Elevated 3D Pop Layer) */}
            <div className="preserve-3d flex items-center gap-3.5 px-4 py-2">
              <div
                className="card-depth-z-lg grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/30 text-white shadow-2xl"
                style={{
                  backgroundColor: demo.brandTheme.buttonBg,
                  boxShadow: `0 12px 24px -6px rgba(0,0,0,0.65), 0 0 18px -2px ${demo.accentColor}88`,
                }}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="card-depth-z-md min-w-0 flex-1">
                <p className="line-clamp-1 text-xs font-semibold text-white">
                  {demo.tagline}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-white/85">
                  {demo.sampleItems[0]?.title} · {demo.sampleItems[0]?.priceOrMeta}
                </p>
              </div>
            </div>

            {/* Bottom Action Bar (3D Z-Layer) */}
            <div className="card-depth-z-sm flex items-center justify-between px-4 pb-3 pt-1 text-[11px] text-white/90">
              <span className="truncate pr-2">{demo.location}</span>
              <span
                className="shrink-0 font-semibold"
                style={{ color: demo.brandTheme.accentText }}
              >
                {demo.heroActionLabel}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
