import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { BUSINESS_DEMOS, BusinessDemo, CATEGORY_LABELS, DemoCategory } from '../data/demos';
import { DemoCardVisual } from './DemoCardVisual';
import { Demo3DStageScene } from './Demo3DStageScene';
import { Tilt3D } from './Tilt3D';

interface DemoShowcaseProps {
  onSelectDemo: (demo: BusinessDemo) => void;
  theme?: 'dark' | 'light';
}

type FilterOption = 'all' | DemoCategory;
type ViewMode = 'showcase' | 'coverflow' | 'grid';

function getCtaLabel(demo: BusinessDemo): string {
  if (demo.microSite === 'homeservice') return 'Open Rate Card + 60-Min Technician Booking';
  if (demo.microSite === 'realestate') return 'Open Property & Plot Listing + EMI';
  if (demo.microSite === 'newmanishmobile') return 'Open 5G Mobile Store + 360° 3D & Cart';
  if (demo.microSite === 'madaanmedicose') return 'Open Pharmacy Store + 3D Capsule & Rx';
  if (demo.microSite === 'cardmaker') return 'Open Business Card Maker + 1800×1000 PNG';
  if (demo.microSite === 'chromapad') return 'Open ChromaPad Rich Text & Vim Studio';
  if (demo.microSite === 'crumbflow') return 'Open CrumbFlow Same-Day Bakery SaaS';
  if (demo.microSite === 'parivarvault') return 'Open ParivarVault + OCR & 24h Share';
  if (demo.microSite === 'devidassbot') return 'Open Bakery Assistant + FAQ Chatbot';
  if (demo.microSite === 'glamourstudio') return "Open Men's Studio + Booking & Admin";
  if (demo.microSite === 'angelsalon') return 'Open Angel Salon Gallery & Live Site';
  if (demo.microSite === 'primehospital') return 'Open Hospital ERP V3 (11 Modules)';
  if (demo.microSite === 'devidassstore') return 'Open Bakery Store + Shop & Cart';
  if (demo.microSite === 'herculis') return 'Open Gym Site + BMI & Admin';
  if (demo.microSite === 'bakeryagent') return 'Open AI Inquiry & HMAC Alert Agent';
  if (demo.microSite === 'devidassbakery') return 'Open SaaS Inquiry & Admin Inbox';
  if (demo.microSite === 'partypilot') return 'Open PartyPilot Bakery Portal & Orders';
  if (demo.microSite === 'smilecare') return 'Open SmileCare Dental + AI Agent';
  if (demo.microSite === 'vyaparwa') return 'Open VyaparWA CRM & Bot Dashboard';
  if (demo.microSite === 'weekendkitchen') return 'Open Food · Tiffin · Grocery Store';
  if (demo.microSite === 'prakash') return 'Open Grocery Store + Cart';
  if (demo.microSite === 'xyzbasket') return 'Open Online Basket + Checkout';
  if (demo.microSite === 'vegetablehub') return 'Open Vegetable Hub + Weight Cart';
  if (demo.microSite === 'tiwaritiffin') return 'Open Tiffin Portal + Kitchen Stats';
  if (demo.microSite === 'shivayheritage') return 'Open Heritage Site + Table Booking';
  if (demo.microSite === 'foodcosta') return 'Open FoodCosta Kashipur Menu + Order';
  if (demo.microSite === 'rajendra') return 'Open Saree Store + Cart';
  if (demo.microSite === 'aanchal') return 'Open Bridal Gallery + Fitting Booking';
  if (demo.microSite === 'newlook') return 'Open Lifestyle Store + Bag';
  if (demo.microSite === 'diksha') return 'Open Full Coaching Site + Bot';
  if (demo.microSite === 'disha') return 'Open Free Counselling Site + Bot';
  if (demo.microSite === 'bhuvika') return 'Open Institute Site + Admission';
  if (demo.microSite === 'nalanda') return 'Open Nalanda IAS Kashipur + Bot';
  if (demo.microSite === 'civils') return 'Open Smart Admission + Syllabus';
  return 'Open Interactive Preview';
}

export function DemoShowcase({ onSelectDemo, theme = 'dark' }: DemoShowcaseProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('showcase');
  const [stageIndex, setStageIndex] = useState(0);
  const [autoSpin, setAutoSpin] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const counts = useMemo(() => {
    return {
      all: BUSINESS_DEMOS.length,
      food: BUSINESS_DEMOS.filter((d) => d.category === 'food').length,
      fashion: BUSINESS_DEMOS.filter((d) => d.category === 'fashion').length,
      education: BUSINESS_DEMOS.filter((d) => d.category === 'education').length,
      automation: BUSINESS_DEMOS.filter((d) => d.category === 'automation').length,
      healthcare: BUSINESS_DEMOS.filter((d) => d.category === 'healthcare').length,
      fitness: BUSINESS_DEMOS.filter((d) => d.category === 'fitness').length,
      mobile: BUSINESS_DEMOS.filter((d) => d.category === 'mobile').length,
      salon: BUSINESS_DEMOS.filter((d) => d.category === 'salon').length,
      realestate: BUSINESS_DEMOS.filter((d) => d.category === 'realestate').length,
      homeservice: BUSINESS_DEMOS.filter((d) => d.category === 'homeservice').length,
    };
  }, []);

  const filteredDemos = useMemo(() => {
    const q = query.trim().toLowerCase();
    const numericQuery = q.replace(/^(demo|#|\s)+/i, '');
    return BUSINESS_DEMOS.filter((demo) => {
      const matchesCategory = filter === 'all' || demo.category === filter;
      const paddedId = String(demo.id).padStart(2, '0');
      const matchesId =
        numericQuery.length > 0 &&
        /^\d+$/.test(numericQuery) &&
        (String(demo.id) === numericQuery || paddedId === numericQuery);
      const matchesQuery =
        !q ||
        matchesId ||
        `demo ${paddedId}`.includes(q) ||
        `demo ${demo.id}`.includes(q) ||
        `#${paddedId}`.includes(q) ||
        `#${demo.id}`.includes(q) ||
        demo.name.toLowerCase().includes(q) ||
        demo.business.toLowerCase().includes(q) ||
        demo.categoryLabel.toLowerCase().includes(q) ||
        demo.tagline.toLowerCase().includes(q) ||
        demo.location.toLowerCase().includes(q) ||
        demo.desc.toLowerCase().includes(q) ||
        demo.features.some((f) => f.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  const safeStageIndex =
    filteredDemos.length > 0 ? Math.min(stageIndex, filteredDemos.length - 1) : 0;
  const activeStageDemo = filteredDemos[safeStageIndex] ?? null;

  useEffect(() => {
    if (!autoSpin || filteredDemos.length <= 1 || viewMode === 'grid') return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % filteredDemos.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoSpin, filteredDemos.length, viewMode]);

  const coverflowCards = useMemo(() => {
    if (filteredDemos.length === 0) return [];
    const total = filteredDemos.length;
    const offsets =
      total >= 5 ? [-2, -1, 0, 1, 2] : total >= 3 ? [-1, 0, 1] : total === 2 ? [0, 1] : [0];
    return offsets.map((offset) => {
      const idx = (safeStageIndex + offset + total) % total;
      return { offset, idx, demo: filteredDemos[idx] };
    });
  }, [filteredDemos, safeStageIndex]);

  const filterButtons: { id: FilterOption; label: string; count: number }[] = [
    { id: 'all', label: CATEGORY_LABELS.all, count: counts.all },
    { id: 'food', label: CATEGORY_LABELS.food, count: counts.food },
    { id: 'fashion', label: CATEGORY_LABELS.fashion, count: counts.fashion },
    { id: 'education', label: CATEGORY_LABELS.education, count: counts.education },
    { id: 'automation', label: CATEGORY_LABELS.automation, count: counts.automation },
    { id: 'healthcare', label: CATEGORY_LABELS.healthcare, count: counts.healthcare },
    { id: 'fitness', label: CATEGORY_LABELS.fitness, count: counts.fitness },
    { id: 'mobile', label: CATEGORY_LABELS.mobile, count: counts.mobile },
    { id: 'salon', label: CATEGORY_LABELS.salon, count: counts.salon },
    { id: 'realestate', label: CATEGORY_LABELS.realestate, count: counts.realestate },
    { id: 'homeservice', label: CATEGORY_LABELS.homeservice, count: counts.homeservice },
  ];

  const showCoverflow = viewMode === 'showcase' || viewMode === 'coverflow';
  const showGrid = viewMode === 'showcase' || viewMode === 'grid';

  return (
    <section
      id="demos"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#e6d8bd] py-16 sm:py-24 dark:border-white/10"
    >
      {/* Ambient Perspective 3D Grid Backdrop */}
      <div
        aria-hidden="true"
        className="bg-grid-3d pointer-events-none absolute inset-0 opacity-45 dark:opacity-35"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
            Interactive 3D Digital Showcase
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#35100f] sm:text-4xl dark:text-white">
            Explore Our Live 3D Demos
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#473933] sm:text-base dark:text-slate-300">
            3D स्टेज पर डेमो घुमाएं या नीचे 3D कार्ड्स ग्रिड में चुनें। किसी भी कार्ड पर क्लिक करके
            उसका लाइव प्रीव्यू और WhatsApp वर्कफ़्लो टेस्ट करें।
          </p>
        </div>

        {/* Controls Bar: Category Filter Tabs + Search + 3D View Switcher */}
        <div className="mt-10 flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter demos by industry"
            className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto rounded-xl border border-[#e6d8bd] bg-white p-1.5 shadow-xs sm:flex-wrap dark:border-white/10 dark:bg-[#0d1426]"
          >
            {filterButtons.map((btn) => {
              const isActive = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => {
                    setFilter(btn.id);
                    setStageIndex(0);
                  }}
                  className={`min-h-10 whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 tabular-nums sm:text-sm ${
                    isActive
                      ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white'
                      : 'text-[#473933] hover:bg-[#faf5ec] hover:text-[#35100f] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                  }`}
                >
                  {btn.label} ({btn.count})
                </button>
              );
            })}
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 lg:w-auto">
            {/* 3D View Mode Switcher */}
            <div
              role="group"
              aria-label="3D View Mode"
              className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-[#e6d8bd] bg-white p-1 sm:flex-wrap dark:border-white/10 dark:bg-[#0d1426]"
            >
              <button
                type="button"
                onClick={() => setViewMode('showcase')}
                className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'showcase'
                    ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white'
                    : 'text-[#5d4d42] hover:text-[#35100f] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>3D Stage + Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('coverflow')}
                className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'coverflow'
                    ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white'
                    : 'text-[#5d4d42] hover:text-[#35100f] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                <span>3D Carousel</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white'
                    : 'text-[#5d4d42] hover:text-[#35100f] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>3D Grid</span>
              </button>
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6b5d50] dark:text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setStageIndex(0);
                }}
                placeholder="Search by name, demo #, or industry..."
                aria-label="Search business demos"
                className="h-11 w-full rounded-xl border border-[#e6d8bd] bg-white pr-10 pl-10 text-base text-[#211715] placeholder:text-[#786b5e] focus:border-[#8a6016] focus:outline-none sm:text-sm dark:border-white/10 dark:bg-[#0d1426] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-blue-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#6b5d50] hover:bg-[#faf5ec] hover:text-[#35100f] dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Full 3D Coverflow Carousel with WebGL Three.js Architectural Stage */}
        {showCoverflow && activeStageDemo && (
          <div className="relative mt-8 overflow-hidden rounded-3xl border border-[#d9c39b] bg-[#f4ead9] shadow-2xl dark:border-white/15 dark:bg-[#070b14]">
            {/* Real-Time Three.js 3D Stage Plinth & Orbital Rings */}
            <Demo3DStageScene
              accentColor={activeStageDemo.accentColor}
              activeIndex={safeStageIndex}
              theme={theme}
            />

            {/* Top Bar Inside 3D Stage (solid/rgba surfaces — no backdrop-filter over WebGL) */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#d9c39b]/80 bg-[#faf5ec]/95 px-5 py-3.5 dark:border-white/10 dark:bg-[#0b1222]/95">
              <div className="flex items-center gap-3 text-xs font-bold tracking-wide text-[#35100f] tabular-nums dark:text-slate-200">
                <Box className="h-4 w-4 text-[#8a6016] dark:text-amber-400" />
                <span>3D Interactive Coverflow Stage</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#8a6016] dark:text-sky-400">
                  Demo {String(activeStageDemo.id).padStart(2, '0')} ({safeStageIndex + 1} /{' '}
                  {filteredDemos.length})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoSpin((prev) => !prev)}
                  className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#d9c39b] bg-white px-3 text-xs font-semibold text-[#35100f] transition-colors hover:bg-[#faf5ec] sm:h-9 dark:border-white/15 dark:bg-[#131d36] dark:text-slate-200 dark:hover:bg-[#1b2847]"
                >
                  {autoSpin ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause Orbit</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Auto Orbit</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setStageIndex((prev) => (prev > 0 ? prev - 1 : filteredDemos.length - 1))
                  }
                  className="btn-3d-tactile flex h-10 w-10 items-center justify-center rounded-lg bg-[#35100f] text-white hover:bg-[#4d1816] dark:bg-blue-600 dark:hover:bg-blue-500"
                  aria-label="Previous demo in 3D carousel"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setStageIndex((prev) => (prev < filteredDemos.length - 1 ? prev + 1 : 0))
                  }
                  className="btn-3d-tactile flex h-10 w-10 items-center justify-center rounded-lg bg-[#35100f] text-white hover:bg-[#4d1816] dark:bg-blue-600 dark:hover:bg-blue-500"
                  aria-label="Next demo in 3D carousel"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* 3D Perspective Coverflow Arc (Mobile Swipe + Desktop 3D) */}
            <div
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartXRef.current === null || filteredDemos.length <= 1) return;
                const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
                const deltaX = endX - touchStartXRef.current;
                touchStartXRef.current = null;
                if (Math.abs(deltaX) > 40) {
                  setStageIndex((prev) =>
                    deltaX < 0
                      ? (prev + 1) % filteredDemos.length
                      : (prev - 1 + filteredDemos.length) % filteredDemos.length
                  );
                }
              }}
              className="stage-perspective-3d relative z-10 flex min-h-[450px] items-center justify-center px-4 py-8 touch-pan-y sm:min-h-[680px] sm:py-10"
            >
              {coverflowCards.map(({ offset, idx, demo }) => {
                const isCenter = offset === 0;
                const absOffset = Math.abs(offset);
                const translateX = offset * (isMobileViewport ? 165 : 215);
                const translateZ = isCenter ? (isMobileViewport ? 95 : 105) : absOffset === 1 ? -45 : -170;
                const rotateY = offset * -28;
                const scale = isCenter ? 1.02 : absOffset === 1 ? 0.85 : 0.72;
                const opacity = isCenter ? 1 : absOffset === 1 ? (isMobileViewport ? 0.85 : 0.88) : 0.56;
                const zIndex = 30 - absOffset * 10;

                return (
                  <div
                    key={`${demo.id}-${offset}`}
                    style={{
                      transform: `translate3d(${translateX}px, ${absOffset * 8}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex,
                      transition:
                        'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 420ms ease',
                      transformStyle: 'preserve-3d',
                    }}
                    className={`absolute w-[min(270px,78vw)] sm:w-[340px] ${
                      absOffset >= 2 ? 'hidden md:block' : 'block'
                    }`}
                  >
                    <div
                      onClick={() => {
                        if (isCenter) {
                          onSelectDemo(demo);
                        } else {
                          setStageIndex(idx);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          if (isCenter) onSelectDemo(demo);
                          else setStageIndex(idx);
                        }
                      }}
                      aria-label={
                        isCenter
                          ? `Open ${demo.name} live demo`
                          : `Focus ${demo.name} in 3D stage`
                      }
                      className={`demo-card-3d-rim group cursor-pointer overflow-hidden rounded-2xl border bg-white text-left dark:bg-[#0d1426] ${
                        isCenter
                          ? 'border-amber-500 ring-2 ring-amber-400/35 dark:border-blue-400 dark:ring-blue-500/30'
                          : 'border-[#d9c39b] dark:border-white/15'
                      }`}
                    >
                      <DemoCardVisual demo={demo} />
                      <div className="p-4">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#6b5d50] tabular-nums dark:text-slate-400">
                          <span className="font-semibold">
                            Demo {String(demo.id).padStart(2, '0')}
                          </span>
                          <span className="truncate font-semibold text-[#8a6016] dark:text-sky-400">
                            {demo.categoryLabel}
                          </span>
                        </div>
                        <h3 className="mt-1.5 truncate font-display text-base font-bold text-[#35100f] dark:text-white">
                          {demo.name}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#473933] dark:text-slate-300">
                          {demo.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Active 3D Spotlight Action Bar & Selector Strip */}
            <div className="relative z-20 border-t border-[#d9c39b]/80 bg-[#faf5ec]/95 px-5 py-4 dark:border-white/10 dark:bg-[#0b1222]/95">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#8a6016] dark:text-sky-400">
                    Demo {String(activeStageDemo.id).padStart(2, '0')} · {activeStageDemo.business} ·{' '}
                    {activeStageDemo.features.join(' · ')}
                  </p>
                  <p className="mt-0.5 truncate font-display text-base font-bold text-[#35100f] dark:text-white sm:text-lg">
                    {activeStageDemo.name} — {activeStageDemo.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDemo(activeStageDemo)}
                  className="btn-3d-gold inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 px-5 py-2.5 text-center text-xs font-bold text-white shadow-lg sm:w-auto sm:shrink-0 sm:whitespace-nowrap sm:text-sm"
                >
                  <span>{getCtaLabel(activeStageDemo)}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
              </div>

              <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
                {filteredDemos.map((d, idx) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setStageIndex(idx)}
                    className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      safeStageIndex === idx
                        ? 'border-amber-500 bg-amber-50 text-amber-900 dark:border-blue-400 dark:bg-blue-950/80 dark:text-white'
                        : 'border-[#e6d8bd] bg-white text-[#5d4d42] hover:bg-[#faf5ec] dark:border-white/10 dark:bg-[#0d1426] dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    <span className="tabular-nums">#{String(d.id).padStart(2, '0')}</span>
                    <span className="max-w-[125px] truncate">{d.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Deep 3D Parallax Cards Grid */}
        {showGrid && filteredDemos.length > 0 && (
          <div className="stage-perspective-3d mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDemos.map((demo) => (
              <Tilt3D
                key={demo.id}
                maxTilt={9}
                scale={1.03}
                perspective={1100}
                liftZ={22}
                className="h-full min-w-0"
              >
                <article className="demo-card-3d-rim preserve-3d group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e6d8bd] bg-white transition-colors duration-200 hover:border-[#c9a45c] dark:border-white/10 dark:bg-[#0d1426] dark:hover:border-blue-400/50">
                  <button
                    type="button"
                    onClick={() => onSelectDemo(demo)}
                    className="preserve-3d flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35100f] dark:focus-visible:outline-blue-500"
                  >
                    <DemoCardVisual demo={demo} />

                    <div className="preserve-3d flex flex-1 flex-col p-5">
                      {/* Unboxed Metadata Line */}
                      <div className="card-depth-z-sm flex items-center gap-2 text-xs font-medium text-[#6b5d50] tabular-nums dark:text-slate-400">
                        <span>Demo {String(demo.id).padStart(2, '0')}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8a6016] dark:text-sky-400">
                          {demo.categoryLabel}
                        </span>
                      </div>

                      <h3 className="card-depth-z-md mt-2 font-display text-lg font-bold text-[#35100f] dark:text-white">
                        {demo.name}
                      </h3>
                      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                        {demo.desc}
                      </p>

                      {/* Clean unboxed feature list */}
                      <p className="mt-4 text-xs text-[#6b5d50] dark:text-slate-400">
                        {demo.features.join(' · ')}
                      </p>

                      <div className="card-depth-z-sm mt-4 flex items-center justify-between border-t border-[#e6d8bd] pt-3.5 text-xs font-semibold text-[#8a6016] dark:border-white/10 dark:text-sky-400">
                        <span className="truncate">{getCtaLabel(demo)}</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </button>
                </article>
              </Tilt3D>
            ))}
          </div>
        )}

        {filteredDemos.length === 0 && (
          <div className="mt-10 rounded-2xl border border-[#e6d8bd] bg-white p-10 text-center dark:border-white/10 dark:bg-[#0d1426]">
            <p className="font-display text-lg font-semibold text-[#35100f] dark:text-white">
              इस कैटेगरी या सर्च में कोई डेमो नहीं मिला।
            </p>
            <p className="mt-1 text-sm text-[#6b5d50] dark:text-slate-400">
              Try another keyword or reset your filters to view all {BUSINESS_DEMOS.length} demos.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="mt-5 inline-flex min-h-10 items-center rounded-lg bg-[#35100f] px-4 py-2 text-sm font-semibold text-[#f5dfb1] hover:bg-[#4d1816] dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
