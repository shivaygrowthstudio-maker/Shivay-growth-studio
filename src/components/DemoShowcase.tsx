import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { BUSINESS_DEMOS, BusinessDemo, CATEGORY_LABELS, DemoCategory } from '../data/demos';
import { DemoCardVisual } from './DemoCardVisual';
import { Tilt3D } from './Tilt3D';

interface DemoShowcaseProps {
  onSelectDemo: (demo: BusinessDemo) => void;
}

type FilterOption = 'all' | DemoCategory;

export function DemoShowcase({ onSelectDemo }: DemoShowcaseProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    return {
      all: BUSINESS_DEMOS.length,
      food: BUSINESS_DEMOS.filter((d) => d.category === 'food').length,
      fashion: BUSINESS_DEMOS.filter((d) => d.category === 'fashion').length,
      education: BUSINESS_DEMOS.filter((d) => d.category === 'education').length,
      automation: BUSINESS_DEMOS.filter((d) => d.category === 'automation').length,
      healthcare: BUSINESS_DEMOS.filter((d) => d.category === 'healthcare').length,
    };
  }, []);

  const filteredDemos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BUSINESS_DEMOS.filter((demo) => {
      const matchesCategory = filter === 'all' || demo.category === filter;
      const matchesQuery =
        !q ||
        demo.name.toLowerCase().includes(q) ||
        demo.business.toLowerCase().includes(q) ||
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

        {/* Controls Bar: Category Filter Tabs + Search */}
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
                  onClick={() => setFilter(btn.id)}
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

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6b5d50] dark:text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bakery, coaching, store..."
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

        {/* Grid of Interactive Demo Cards */}
        {filteredDemos.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDemos.map((demo) => (
              <Tilt3D key={demo.id} maxTilt={4} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e6d8bd] bg-white shadow-sm transition-shadow duration-200 hover:border-[#c9a45c] hover:shadow-[0_18px_40px_rgba(53,16,15,0.12)] dark:border-white/10 dark:bg-[#0d1426] dark:hover:border-blue-500/40 dark:hover:shadow-[0_18px_44px_rgba(37,99,235,0.18)]">
                  <button
                    type="button"
                    onClick={() => onSelectDemo(demo)}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35100f] dark:focus-visible:outline-blue-500"
                  >
                    <DemoCardVisual demo={demo} />

                    <div className="flex flex-1 flex-col p-5">
                      {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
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
                          {demo.microSite === 'partypilot'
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
        ) : (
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
