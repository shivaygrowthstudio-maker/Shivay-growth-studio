import { useMemo, useState } from 'react';
import { ArrowUpRight, Box, ChevronLeft, ChevronRight, Layers, Search, Sparkles, X } from 'lucide-react';
import { BUSINESS_DEMOS, BusinessDemo, CATEGORY_LABELS, DemoCategory } from '../data/demos';
import { DemoCardVisual } from './DemoCardVisual';
import { Tilt3D } from './Tilt3D';

interface DemoShowcaseProps {
  onSelectDemo: (demo: BusinessDemo) => void;
}

type FilterOption = 'all' | DemoCategory;
type ViewMode = 'grid' | 'stage';

export function DemoShowcase({ onSelectDemo }: DemoShowcaseProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [stageIndex, setStageIndex] = useState(0);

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

  return (
    <section
      id="demos"
      className="border-t border-[#e6d8bd] py-16 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
            Our Digital Showcase
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#35100f] sm:text-4xl dark:text-white">
            Explore Our Live Demos
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#473933] sm:text-base dark:text-slate-300">
            अपने बिज़नेस के अनुसार डेमो चुनें। किसी भी कार्ड पर क्लिक करके उसका लाइव प्रीव्यू,
            सैंपल कैटलॉग और WhatsApp वर्कफ़्लो टेस्ट करें।
          </p>
        </div>

        {/* Controls Bar: Category Filter Tabs + Search + 3D View Switcher */}
        <div className="mt-10 flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter demos by industry"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#e6d8bd] bg-white p-1.5 dark:border-white/10 dark:bg-[#0d1426]"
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

          <div className="flex flex-wrap items-center gap-3">
            {/* 3D View Mode Switcher */}
            <div
              role="group"
              aria-label="3D View Mode"
              className="inline-flex items-center rounded-xl border border-[#e6d8bd] bg-white p-1 dark:border-white/10 dark:bg-[#0d1426]"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white'
                    : 'text-[#5d4d42] hover:text-[#35100f] dark:text-slate-400 dark:hover:text-white'
                }`}
                title="3D Tilt Grid View"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>3D Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('stage')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'stage'
                    ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white'
                    : 'text-[#5d4d42] hover:text-[#35100f] dark:text-slate-400 dark:hover:text-white'
                }`}
                title="3D Isometric Stage Deck"
              >
                <Box className="h-3.5 w-3.5" />
                <span>3D Stage Deck</span>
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
                placeholder="Search Demo 29, bakery, card maker..."
                aria-label="Search business demos"
                className="h-11 w-full rounded-xl border border-[#e6d8bd] bg-white pr-9 pl-10 text-sm text-[#211715] placeholder:text-[#786b5e] focus:border-[#8a6016] focus:outline-none dark:border-white/10 dark:bg-[#0d1426] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-blue-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#6b5d50] hover:text-[#35100f] dark:text-slate-400 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 3D Isometric Stage Mode */}
        {viewMode === 'stage' && filteredDemos.length > 0 && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#d9c39b] bg-gradient-to-b from-[#faf5ec] via-white to-[#f4ead9] p-6 sm:p-10 shadow-2xl dark:border-white/15 dark:from-[#0a101f] dark:via-[#070b14] dark:to-[#0d1426]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e6d8bd] pb-4 dark:border-white/10">
              <div className="flex items-center gap-2">
                <span className="flex h-3 w-3 items-center justify-center rounded-full bg-amber-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8a6016] dark:text-amber-400">
                  3D Interactive Stage Deck ({stageIndex + 1} of {filteredDemos.length})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setStageIndex((prev) => (prev > 0 ? prev - 1 : filteredDemos.length - 1))
                  }
                  className="btn-3d-tactile flex h-9 w-9 items-center justify-center rounded-lg bg-[#35100f] text-white hover:bg-[#4d1816] dark:bg-blue-600 dark:hover:bg-blue-500"
                  aria-label="Previous demo in 3D stage"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setStageIndex((prev) => (prev < filteredDemos.length - 1 ? prev + 1 : 0))
                  }
                  className="btn-3d-tactile flex h-9 w-9 items-center justify-center rounded-lg bg-[#35100f] text-white hover:bg-[#4d1816] dark:bg-blue-600 dark:hover:bg-blue-500"
                  aria-label="Next demo in 3D stage"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Active Stage Demo Card with 3D Perspective Depth */}
            {filteredDemos[stageIndex] && (
              <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <Tilt3D maxTilt={8} scale={1.03} className="w-full">
                    <div className="card-3d-slab overflow-hidden rounded-2xl border border-[#d9c39b] bg-white shadow-2xl dark:border-white/15 dark:bg-[#0d1426]">
                      <DemoCardVisual demo={filteredDemos[stageIndex]} />
                    </div>
                  </Tilt3D>
                </div>

                <div className="flex flex-col justify-center space-y-4 lg:col-span-5">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300">
                    <Sparkles className="h-3 w-3" />
                    <span>{filteredDemos[stageIndex].categoryLabel}</span>
                  </div>

                  <h3 className="font-display text-2xl font-extrabold text-[#35100f] dark:text-white sm:text-3xl">
                    {filteredDemos[stageIndex].name}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                    {filteredDemos[stageIndex].desc}
                  </p>

                  <div className="space-y-2 border-t border-[#e6d8bd] pt-4 dark:border-white/10">
                    <p className="text-xs font-semibold text-[#8a6016] dark:text-sky-400">
                      Core Interactive Features:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {filteredDemos[stageIndex].features.map((feat) => (
                        <span
                          key={feat}
                          className="rounded-md border border-[#e6d8bd] bg-white px-2.5 py-1 text-xs font-medium text-[#473933] dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectDemo(filteredDemos[stageIndex])}
                      className="btn-3d-gold inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl focus-visible:outline-2 focus-visible:outline-amber-500"
                    >
                      <span>Open Live Interactive Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Quick 3D Thumbnail Selector Strip */}
            <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
              {filteredDemos.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setStageIndex(idx)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border p-2 text-xs font-semibold transition-all ${
                    stageIndex === idx
                      ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-md dark:border-blue-400 dark:bg-blue-950/60 dark:text-white'
                      : 'border-[#e6d8bd] bg-white text-[#5d4d42] hover:bg-[#faf5ec] dark:border-white/10 dark:bg-[#0d1426] dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <span className="tabular-nums">#{String(d.id).padStart(2, '0')}</span>
                  <span className="truncate max-w-[130px]">{d.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Grid of Interactive 3D Demo Cards */}
        {viewMode === 'grid' && filteredDemos.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDemos.map((demo) => (
              <Tilt3D key={demo.id} maxTilt={6} scale={1.02} className="h-full">
                <article className="card-3d-slab group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e6d8bd] bg-white shadow-md hover:border-[#c9a45c] dark:border-white/10 dark:bg-[#0d1426] dark:hover:border-blue-500/40">
                  <button
                    type="button"
                    onClick={() => onSelectDemo(demo)}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35100f] dark:focus-visible:outline-blue-500"
                  >
                    <DemoCardVisual demo={demo} />

                    <div className="flex flex-1 flex-col p-5">
                      {/* Unboxed Metadata Line */}
                      <div className="flex items-center gap-2 text-xs font-medium text-[#6b5d50] tabular-nums dark:text-slate-400">
                        <span>Demo {String(demo.id).padStart(2, '0')}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8a6016] dark:text-sky-400">
                          {demo.categoryLabel}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold text-[#35100f] dark:text-white">
                        {demo.name}
                      </h3>
                      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                        {demo.desc}
                      </p>

                      {/* Clean unboxed feature list */}
                      <p className="mt-4 text-xs text-[#6b5d50] dark:text-slate-400">
                        {demo.features.join(' · ')}
                      </p>

                      <div className="mt-4 flex items-center justify-between border-t border-[#e6d8bd] pt-3.5 text-xs font-semibold text-[#8a6016] dark:border-white/10 dark:text-sky-400">
                        <span>
                          {demo.microSite === 'homeservice'
                            ? 'Open Rate Card + 60-Min Technician Booking'
                            : demo.microSite === 'realestate'
                            ? 'Open Property Listings + EMI & Site Visit'
                            : demo.microSite === 'newmanishmobile'
                            ? 'Open 5G Mobile Store + 360° 3D & Cart'
                            : demo.microSite === 'madaanmedicose'
                            ? 'Open Pharmacy Store + 3D Capsule & Rx'
                            : demo.microSite === 'cardmaker'
                            ? 'Open Business Card Maker + 1800×1000 PNG'
                            : demo.microSite === 'chromapad'
                            ? 'Open ChromaPad Rich Text & Vim Studio'
                            : demo.microSite === 'crumbflow'
                            ? 'Open CrumbFlow Same-Day Bakery SaaS'
                            : demo.microSite === 'parivarvault'
                            ? 'Open ParivarVault + OCR & 24h Share'
                            : demo.microSite === 'devidassbot'
                            ? 'Open Bakery Assistant + FAQ Chatbot'
                            : demo.microSite === 'glamourstudio'
                            ? 'Open Salon Storefront + Booking & Admin'
                            : demo.microSite === 'primehospital'
                            ? 'Open Hospital ERP V3 (11 Modules)'
                            : demo.microSite === 'devidassstore'
                            ? 'Open Bakery Store + Shop & Cart'
                            : demo.microSite === 'herculis'
                            ? 'Open Gym Site + BMI & Admin'
                            : demo.microSite === 'bakeryagent'
                            ? 'Open AI Inquiry & HMAC Alert Agent'
                            : demo.microSite === 'devidassbakery'
                            ? 'Open SaaS Inquiry & Admin Inbox'
                            : demo.microSite === 'partypilot'
                            ? 'Open PartyPilot Bakery Portal & Orders'
                            : demo.microSite === 'smilecare'
                            ? 'Open SmileCare Dental Clinic + Booking'
                            : demo.microSite === 'vyaparwa'
                            ? 'Open VyaparWA CRM & Bot Dashboard'
                            : demo.microSite === 'weekendkitchen'
                            ? 'Open Food · Tiffin · Grocery Store'
                            : demo.microSite === 'prakash'
                            ? 'Open Grocery Store + Cart'
                            : demo.microSite === 'xyzbasket'
                              ? 'Open Online Basket + Checkout'
                              : demo.microSite === 'vegetablehub'
                                ? 'Open Vegetable Hub + Weight Cart'
                                : demo.microSite === 'tiwaritiffin'
                                  ? 'Open Tiffin Portal + Kitchen Stats'
                                  : demo.microSite === 'shivayheritage'
                                    ? 'Open Heritage Site + Table Booking'
                                    : demo.microSite === 'rajendra'
                            ? 'Open Saree Store + Cart'
                            : demo.microSite === 'aanchal'
                              ? 'Open Boutique Lookbook + Booking'
                              : demo.microSite === 'newlook'
                                ? 'Open Lifestyle Store + Bag'
                                : demo.microSite === 'diksha'
                                ? 'Open Full Coaching Site + Bot'
                                : demo.microSite === 'disha'
                                  ? 'Open Free Counselling Site + Bot'
                                  : demo.microSite === 'bhuvika'
                                    ? 'Open Institute Site + Admission'
                                    : demo.microSite === 'nalanda'
                                      ? 'Open Full UPSC Site + Chatbot'
                                      : demo.microSite === 'civils'
                                        ? 'Open Smart Admission + Syllabus'
                                        : 'Open Interactive Preview'}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
