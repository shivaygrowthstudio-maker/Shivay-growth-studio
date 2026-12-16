import { FormEvent, useMemo, useState } from 'react';
import {
  Bath,
  BedDouble,
  Building2,
  Calculator,
  Calendar,
  Check,
  Home,
  MapPin,
  Maximize2,
  Phone,
  Search,
  Send,
} from 'lucide-react';

interface RealEstateDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

type ListingType = 'All' | 'Buy Home' | 'Plot / Land' | 'Rent' | 'Commercial';

interface PropertyListing {
  id: string;
  title: string;
  type: Exclude<ListingType, 'All'>;
  location: string;
  priceLabel: string;
  priceNumericLakhs: number;
  area: string;
  beds: number;
  baths: number;
  badge: string;
  gradient: [string, string];
  highlights: string[];
}

const LISTINGS: PropertyListing[] = [
  {
    id: 'prop-1',
    title: '3 BHK Independent Duplex Villa',
    type: 'Buy Home',
    location: 'Vaishali Colony, Sugar Factory Rd, Kashipur',
    priceLabel: '₹58.5 Lakh',
    priceNumericLakhs: 58.5,
    area: '1,650 sq.ft',
    beds: 3,
    baths: 3,
    badge: 'RERA Approved · Ready to Move',
    gradient: ['#1e3a8a', '#2563eb'],
    highlights: ['Modular Kitchen', 'Car Parking', '24x7 Water & Gated Lane'],
  },
  {
    id: 'prop-2',
    title: '2 BHK Affordable Family Flat',
    type: 'Buy Home',
    location: 'Ramnagar Road, Kashipur',
    priceLabel: '₹32.0 Lakh',
    priceNumericLakhs: 32,
    area: '1,120 sq.ft',
    beds: 2,
    baths: 2,
    badge: 'Bank Loan Available',
    gradient: ['#0f766e', '#14b8a6'],
    highlights: ['Near Schools & Hospital', 'Balcony Park View', 'Lift & Security'],
  },
  {
    id: 'prop-3',
    title: '200 Sq. Yard Residential Corner Plot',
    type: 'Plot / Land',
    location: 'Bazpur Road, Near Bypass, Kashipur',
    priceLabel: '₹28.0 Lakh',
    priceNumericLakhs: 28,
    area: '1,800 sq.ft (30×60)',
    beds: 0,
    baths: 0,
    badge: '143 Registry Ready',
    gradient: ['#78350f', '#d97706'],
    highlights: ['30ft Wide Road', 'Electricity Pole', 'Immediate Possession'],
  },
  {
    id: 'prop-4',
    title: 'Prime Ground Floor Showroom / Shop',
    type: 'Commercial',
    location: 'Main Market, Station Road, Kashipur',
    priceLabel: '₹45,000 / mo',
    priceNumericLakhs: 45,
    area: '750 sq.ft',
    beds: 0,
    baths: 1,
    badge: 'High Footfall Corner',
    gradient: ['#312e81', '#6366f1'],
    highlights: ['20ft Frontage', 'Ideal for Clinic / Retail', 'Power Backup'],
  },
  {
    id: 'prop-5',
    title: '2 BHK Semi-Furnished Rental Floor',
    type: 'Rent',
    location: 'Avas Vikas Colony, Kashipur',
    priceLabel: '₹12,500 / mo',
    priceNumericLakhs: 12.5,
    area: '1,050 sq.ft',
    beds: 2,
    baths: 2,
    badge: 'Family / Working Pro',
    gradient: ['#064e3b', '#10b981'],
    highlights: ['Wardrobes & Fans', 'Two-Wheeler Parking', 'Peaceful Locality'],
  },
  {
    id: 'prop-6',
    title: '150 Sq. Yard Farmhouse / Villa Plot',
    type: 'Plot / Land',
    location: 'Dhela River Side, Ramnagar Highway',
    priceLabel: '₹19.5 Lakh',
    priceNumericLakhs: 19.5,
    area: '1,350 sq.ft',
    beds: 0,
    baths: 0,
    badge: 'Gated Township',
    gradient: ['#4c1d95', '#8b5cf6'],
    highlights: ['Clubhouse & Park', '24hr CCTV Gate', 'Easy EMI Plan'],
  },
];

const TYPES: ListingType[] = ['All', 'Buy Home', 'Plot / Land', 'Rent', 'Commercial'];

export function RealEstateDemoSite({ onSubmitToBot }: RealEstateDemoSiteProps) {
  const [filter, setFilter] = useState<ListingType>('All');
  const [query, setQuery] = useState('');
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(LISTINGS[0]);
  const [toast, setToast] = useState('');

  // EMI Calculator State
  const [loanAmountLakhs, setLoanAmountLakhs] = useState(35);
  const [interestRate, setInterestRate] = useState(8.6);
  const [tenureYears, setTenureYears] = useState(20);

  // Site Visit Form State
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitBudget, setVisitBudget] = useState('₹25L – ₹50L');

  function notify(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? '' : prev)), 2600);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LISTINGS.filter(
      (item) =>
        (filter === 'All' || item.type === filter) &&
        (!q ||
          item.title.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q))
    );
  }, [filter, query]);

  const monthlyEmi = useMemo(() => {
    const principal = loanAmountLakhs * 100000;
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;
    if (r === 0 || n === 0) return 0;
    const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  }, [loanAmountLakhs, interestRate, tenureYears]);

  function handleBookVisit(e: FormEvent) {
    e.preventDefault();
    if (!visitorName.trim() || !visitorPhone.trim()) return;
    const propTitle = selectedProperty ? `${selectedProperty.title} (${selectedProperty.priceLabel})` : 'Property Consultation';
    const msg =
      `🏡 *Kashipur Property Site Visit Request*\n` +
      `• Property: ${propTitle}\n` +
      `• Location: ${selectedProperty?.location ?? 'Kashipur, Uttarakhand'}\n` +
      `• Name: ${visitorName.trim()}\n` +
      `• Mobile: ${visitorPhone.trim()}\n` +
      `• Budget: ${visitBudget}\n` +
      `• Preferred Visit Date: ${visitDate || 'This Weekend'}`;
    onSubmitToBot(msg, visitorName.trim(), propTitle);
    notify('Site visit request sent to WhatsApp!');
  }

  function handleQuickEnquiry(prop: PropertyListing) {
    setSelectedProperty(prop);
    const msg = `नमस्ते! मुझे "${prop.title}" (${prop.location} · ${prop.priceLabel}) की पूरी जानकारी, Registry व Site Visit स्लॉट चाहिए।`;
    onSubmitToBot(msg, 'Property Buyer', `${prop.title} (${prop.priceLabel})`);
    notify(`Enquiry prepared for ${prop.title}`);
  }

  return (
    <div className="relative min-h-[640px] bg-[#f8fafc] text-[#0f172a]">
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-xl bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white shadow-xl"
        >
          <Check className="h-3.5 w-3.5 text-amber-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="bg-gradient-to-r from-[#1e1b4b] via-[#312e81] to-[#0f172a] px-4 py-4 text-white sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-500 text-[#0f172a] shadow">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight sm:text-lg">
                Shivay Estates &amp; Housing
              </h1>
              <p className="text-[11px] text-slate-300">
                Verified Homes, Plots &amp; Commercial Spaces · Kashipur, Uttarakhand
              </p>
            </div>
          </div>

          <a
            href="tel:+919259638078"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-[#0f172a] hover:bg-amber-400"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call Property Advisor</span>
          </a>
        </div>

        {/* Search + Type Filter Pills */}
        <div className="mx-auto mt-4 flex max-w-5xl flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Vaishali Colony, Ramnagar Rd, 3 BHK, Plot..."
              className="w-full rounded-xl border border-white/15 bg-white/10 py-2 pr-3 pl-9 text-xs text-white placeholder-slate-300 outline-none focus:border-amber-400"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilter(t)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  filter === t
                    ? 'bg-amber-500 text-[#0f172a]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-5 p-4 sm:p-5 lg:grid-cols-12">
        {/* Listings Column */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#0f172a]">
              Featured Kashipur Properties ({filtered.length})
            </h2>
            <span className="text-[11px] font-semibold text-emerald-700">
              100% Registry Verified
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {filtered.map((prop) => {
              const isSelected = selectedProperty?.id === prop.id;
              return (
                <article
                  key={prop.id}
                  className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white shadow-xs transition ${
                    isSelected ? 'border-amber-500 ring-2 ring-amber-400/40' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div
                      style={{
                        background: `linear-gradient(135deg, ${prop.gradient[0]}, ${prop.gradient[1]})`,
                      }}
                      className="relative flex h-28 flex-col justify-between p-3 text-white"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded bg-black/35 px-2 py-0.5 text-[10px] font-bold">
                          {prop.type}
                        </span>
                        <span className="rounded bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-[#0f172a]">
                          {prop.badge}
                        </span>
                      </div>
                      <div className="flex items-end justify-between">
                        <p className="text-base font-black tabular-nums">{prop.priceLabel}</p>
                        <Home className="h-5 w-5 text-white/80" />
                      </div>
                    </div>

                    <div className="p-3.5">
                      <h3 className="text-xs font-extrabold text-[#0f172a]">{prop.title}</h3>
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-600">
                        <MapPin className="h-3 w-3 shrink-0 text-amber-600" />
                        <span className="truncate">{prop.location}</span>
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-semibold text-slate-700">
                        <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5">
                          <Maximize2 className="h-3 w-3 text-slate-500" />
                          {prop.area}
                        </span>
                        {prop.beds > 0 && (
                          <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5">
                            <BedDouble className="h-3 w-3 text-slate-500" />
                            {prop.beds} BHK
                          </span>
                        )}
                        {prop.baths > 0 && (
                          <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5">
                            <Bath className="h-3 w-3 text-slate-500" />
                            {prop.baths} Bath
                          </span>
                        )}
                      </div>

                      <ul className="mt-2.5 space-y-0.5 text-[11px] text-slate-600">
                        {prop.highlights.map((h) => (
                          <li key={h}>• {h}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 border-t border-slate-100 p-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProperty(prop);
                        notify(`Selected "${prop.title}" for site visit`);
                      }}
                      className="rounded-xl border border-slate-300 bg-slate-50 py-1.5 text-[11px] font-bold text-[#0f172a] hover:bg-slate-100"
                    >
                      Book Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickEnquiry(prop)}
                      className="rounded-xl bg-[#25d366] py-1.5 text-[11px] font-extrabold text-[#052e16] hover:brightness-95"
                    >
                      WhatsApp Info
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar: Home Loan EMI Calculator + Site Visit Form */}
        <aside className="space-y-4 lg:col-span-5">
          {/* Home Loan EMI Calculator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="mb-3 flex items-center gap-2">
              <Calculator className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-extrabold text-[#0f172a]">Home Loan EMI Calculator</h3>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between font-semibold">
                  <span>Loan Amount</span>
                  <span className="text-amber-700 tabular-nums">₹{loanAmountLakhs} Lakh</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={150}
                  step={1}
                  value={loanAmountLakhs}
                  onChange={(e) => setLoanAmountLakhs(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-semibold text-slate-700">Interest (% p.a.)</label>
                  <input
                    type="number"
                    step={0.1}
                    min={6}
                    max={15}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value) || 8.5)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Tenure (Years)</label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value) || 20)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#1e1b4b] p-3 text-center text-white">
                <p className="text-[11px] text-slate-300">Estimated Monthly EMI</p>
                <p className="mt-0.5 text-xl font-black text-amber-400 tabular-nums">
                  ₹{monthlyEmi.toLocaleString('en-IN')} / month
                </p>
              </div>
            </div>
          </div>

          {/* Site Visit Scheduler Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="mb-2.5 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-extrabold text-[#0f172a]">Schedule Free Site Visit</h3>
            </div>
            {selectedProperty && (
              <p className="mb-3 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-semibold text-amber-900">
                Selected: {selectedProperty.title} · {selectedProperty.priceLabel}
              </p>
            )}
            <form onSubmit={handleBookVisit} className="space-y-2.5 text-xs">
              <input
                required
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                placeholder="Your Full Name *"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-amber-500"
              />
              <input
                required
                type="tel"
                value={visitorPhone}
                onChange={(e) => setVisitorPhone(e.target.value)}
                placeholder="10-Digit Mobile / WhatsApp *"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-amber-500"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={visitBudget}
                  onChange={(e) => setVisitBudget(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-2.5 py-2"
                >
                  <option>Under ₹25L</option>
                  <option>₹25L – ₹50L</option>
                  <option>₹50L – ₹1 Cr</option>
                  <option>Rental / Shop</option>
                </select>
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-2.5 py-2"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-2.5 font-extrabold text-[#0f172a] hover:bg-amber-400"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Book Free Site Visit on WhatsApp</span>
              </button>
            </form>
          </div>
        </aside>
      </main>
    </div>
  );
}
