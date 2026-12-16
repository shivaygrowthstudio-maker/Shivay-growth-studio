import { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Droplets,
  Fan,
  Hammer,
  ImagePlus,
  MapPin,
  Phone,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { STUDIO_IMAGES } from '../data/demos';

interface HomeServiceDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

type ServiceCategory =
  | 'All'
  | 'AC & Appliance'
  | 'Electrician'
  | 'Plumbing'
  | 'Home Cleaning'
  | 'Carpenter & Paint';

interface HomeServiceItem {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  price: number;
  duration: string;
  warranty: string;
  imageSrc: string;
  includes: string[];
  accent: string;
}

const HOME_SERVICES: HomeServiceItem[] = [
  {
    id: 'hs-ac-jet',
    name: 'Split / Window AC Foam-Jet Service',
    category: 'AC & Appliance',
    price: 499,
    duration: '45 mins',
    warranty: '30-Day Cooling Warranty',
    imageSrc: STUDIO_IMAGES.homeServiceAc,
    includes: ['Filter & Coil Foam Wash', 'Drain Pipe Unclogging', 'Gas Pressure Check'],
    accent: '#0284c7',
  },
  {
    id: 'hs-ro-service',
    name: 'RO Water Purifier Full Service & TDS Check',
    category: 'AC & Appliance',
    price: 399,
    duration: '40 mins',
    warranty: '30-Day Service Guarantee',
    imageSrc: STUDIO_IMAGES.homeServiceRepair,
    includes: ['Membrane & Candle Cleaning', 'TDS Meter Testing', 'Leakage Seal Check'],
    accent: '#0d9488',
  },
  {
    id: 'hs-elec-mcb',
    name: 'Inverter, MCB & Switchboard Repair',
    category: 'Electrician',
    price: 249,
    duration: '30–60 mins',
    warranty: '30-Day Parts & Work Warranty',
    imageSrc: STUDIO_IMAGES.homeServiceRepair,
    includes: ['Fault Diagnosis & Load Check', 'MCB / Regulator Replacement', 'Earthing Safety Check'],
    accent: '#d97706',
  },
  {
    id: 'hs-elec-fan',
    name: 'Ceiling Fan / Geyser / LED Light Installation',
    category: 'Electrician',
    price: 299,
    duration: '45 mins',
    warranty: 'Zero Hidden Charges',
    imageSrc: STUDIO_IMAGES.homeServiceAc,
    includes: ['Wall Drilling & Mounting', 'Wiring & Capacitor Check', 'Safety Testing'],
    accent: '#ea580c',
  },
  {
    id: 'hs-plumb-tap',
    name: 'Tap, Mixer & Overhead Tank Leak Repair',
    category: 'Plumbing',
    price: 249,
    duration: '45 mins',
    warranty: '30-Day Leak Warranty',
    imageSrc: STUDIO_IMAGES.homeServiceRepair,
    includes: ['Washer & Cartridge Fix', 'Pipe Joint Sealing', 'Water Pressure Inspection'],
    accent: '#2563eb',
  },
  {
    id: 'hs-plumb-drain',
    name: 'Kitchen Sink & Bathroom Drain Unclogging',
    category: 'Plumbing',
    price: 349,
    duration: '45 mins',
    warranty: 'Clean Work Guarantee',
    imageSrc: STUDIO_IMAGES.homeServiceRepair,
    includes: ['Mechanical Spiral Cleaning', 'Trap & Bend Flush', 'Odour Check'],
    accent: '#1d4ed8',
  },
  {
    id: 'hs-clean-sofa',
    name: 'Sofa & Mattress Deep Shampoo Cleaning',
    category: 'Home Cleaning',
    price: 699,
    duration: '75 mins',
    warranty: 'Fabric-Safe Herbal Foam',
    imageSrc: STUDIO_IMAGES.homeServiceCleaning,
    includes: ['Dry Vacuum Dust Extraction', 'Stain & Odour Removal', '5-Seater Sofa Included'],
    accent: '#059669',
  },
  {
    id: 'hs-clean-bath',
    name: 'Full Bathroom & Kitchen Deep Descaling',
    category: 'Home Cleaning',
    price: 899,
    duration: '90 mins',
    warranty: '2 Trained Cleaners',
    imageSrc: STUDIO_IMAGES.homeServiceCleaning,
    includes: ['Hard-Water Stain & Tile Scrub', 'Exhaust & Chimney Exterior', 'Sanitization Finish'],
    accent: '#16a34a',
  },
  {
    id: 'hs-carp-door',
    name: 'Door Lock, Hinge & Wardrobe Channel Repair',
    category: 'Carpenter & Paint',
    price: 349,
    duration: '50 mins',
    warranty: '30-Day Fitting Warranty',
    imageSrc: STUDIO_IMAGES.homeServiceRepair,
    includes: ['Drawer Slider Alignment', 'Aldrop / Mortise Lock Fit', 'Door Planing'],
    accent: '#9333ea',
  },
];

const CATEGORIES: ServiceCategory[] = [
  'All',
  'AC & Appliance',
  'Electrician',
  'Plumbing',
  'Home Cleaning',
  'Carpenter & Paint',
];

const LOCALITIES = [
  'Vaishali Colony, Kashipur',
  'Avas Vikas Colony, Kashipur',
  'Ramnagar Road, Kashipur',
  'Bazpur Road, Kashipur',
  'Main Market / Station Rd',
  'Jaspur Khurd / Dhela',
];

const TIME_SLOTS = [
  '9:00 AM – 11:00 AM',
  '11:00 AM – 1:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:30 PM',
  'Express 60-Min Emergency',
];

function getCategoryIcon(category: Exclude<ServiceCategory, 'All'>) {
  if (category === 'AC & Appliance') return Fan;
  if (category === 'Electrician') return Zap;
  if (category === 'Plumbing') return Droplets;
  if (category === 'Home Cleaning') return Sparkles;
  return Hammer;
}

export function HomeServiceDemoSite({ onSubmitToBot }: HomeServiceDemoSiteProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(['hs-ac-jet']);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [locality, setLocality] = useState(LOCALITIES[0]);
  const [addressDetail, setAddressDetail] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [issuePhotoPreview, setIssuePhotoPreview] = useState('');
  const [issuePhotoName, setIssuePhotoName] = useState('');
  const [toast, setToast] = useState('');

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast((prev) => (prev === message ? '' : prev)), 2500);
  }

  function handleIssuePhotoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setIssuePhotoPreview(reader.result);
        setIssuePhotoName(file.name);
        notify(`Issue photo "${file.name}" attached`);
      }
    };
    reader.readAsDataURL(file);
  }

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOME_SERVICES.filter(
      (svc) =>
        (activeCategory === 'All' || svc.category === activeCategory) &&
        (!q ||
          svc.name.toLowerCase().includes(q) ||
          svc.category.toLowerCase().includes(q) ||
          svc.includes.some((inc) => inc.toLowerCase().includes(q)))
    );
  }, [activeCategory, query]);

  const selectedServices = useMemo(
    () => HOME_SERVICES.filter((svc) => selectedIds.includes(svc.id)),
    [selectedIds]
  );

  const subtotal = useMemo(
    () => selectedServices.reduce((sum, item) => sum + item.price, 0),
    [selectedServices]
  );

  const expressFee = timeSlot === 'Express 60-Min Emergency' ? 99 : 0;
  const totalAmount = subtotal + expressFee;

  function toggleService(svc: HomeServiceItem) {
    setSelectedIds((prev) => {
      const exists = prev.includes(svc.id);
      if (exists) {
        notify(`Removed ${svc.name}`);
        return prev.filter((id) => id !== svc.id);
      }
      notify(`Added ${svc.name} (₹${svc.price})`);
      return [...prev, svc.id];
    });
  }

  function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    if (selectedServices.length === 0) {
      notify('Please select at least 1 home service first.');
      return;
    }

    const serviceLines = selectedServices
      .map((s, idx) => `${idx + 1}. ${s.name} — ₹${s.price}`)
      .join('\n');

    const msg =
      `🛠️ *Shivay HomeCare Booking Request (Kashipur)*\n` +
      `• Customer: ${customerName.trim()}\n` +
      `• Mobile: ${customerPhone.trim()}\n` +
      `• Locality: ${locality}${addressDetail.trim() ? ` (${addressDetail.trim()})` : ''}\n` +
      `• Date: ${visitDate || 'Today / Earliest'}\n` +
      `• Time Slot: ${timeSlot}\n\n` +
      `*Selected Services:*\n${serviceLines}\n` +
      (expressFee > 0 ? `• Express 60-Min Visit: ₹${expressFee}\n` : '') +
      (issuePhotoName ? `• Issue Photo Attached: ${issuePhotoName}\n` : '') +
      `*Estimated Total: ₹${totalAmount}*\n` +
      `_(Inspection fee ₹0 when service is availed)_`;

    const summary = `${selectedServices.map((s) => s.name).join(', ')} (₹${totalAmount})`;
    onSubmitToBot(msg, customerName.trim(), summary);
    notify('Technician booking sent to WhatsApp!');
  }

  return (
    <div className="relative min-h-[640px] bg-[#f8fafc] text-[#0f172a]">
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-xl bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white shadow-xl"
        >
          <Check className="h-3.5 w-3.5 text-teal-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Service Bar */}
      <header className="bg-gradient-to-r from-[#0f172a] via-[#134e4a] to-[#0f766e] px-4 py-4 text-white sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-400 text-[#0f172a] shadow">
              <Wrench className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight sm:text-lg">
                Shivay HomeCare Services
              </h1>
              <p className="text-[11px] text-teal-100">
                Verified Technicians · 60-Min Arrival · Kashipur, Uttarakhand
              </p>
            </div>
          </div>

          <a
            href="tel:+919259638078"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-[#0f172a] hover:bg-amber-300"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Emergency Helpline</span>
          </a>
        </div>

        {/* Search & Category Filter */}
        <div className="mx-auto mt-4 flex max-w-5xl flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-teal-200" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search AC service, electrician, plumber, sofa clean..."
              className="w-full rounded-xl border border-white/15 bg-white/10 py-2 pr-3 pl-9 text-xs text-white placeholder-teal-100/80 outline-none focus:border-amber-300"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  activeCategory === cat
                    ? 'bg-amber-400 text-[#0f172a]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-5 p-4 sm:p-5 lg:grid-cols-12">
        {/* Service Rate Card Grid */}
        <section className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-[#0f172a]">
              Fixed-Rate Home Services ({filteredServices.length})
            </h2>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              30-Day Service Warranty · Zero Hidden Fee
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {filteredServices.map((svc) => {
              const Icon = getCategoryIcon(svc.category);
              const isAdded = selectedIds.includes(svc.id);
              const imgFailed = failedImages[svc.id];

              return (
                <article
                  key={svc.id}
                  className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white transition ${
                    isAdded
                      ? 'border-teal-600 ring-2 ring-teal-500/25'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    {/* Real Photographic Service Visual Header */}
                    <div className="relative flex h-28 flex-col justify-between overflow-hidden p-3 text-white">
                      {!imgFailed ? (
                        <img
                          src={svc.imageSrc}
                          alt={svc.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [svc.id]: true }))
                          }
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{ backgroundColor: svc.accent }}
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20"
                      />
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded bg-black/55 px-2 py-0.5 text-[10px] font-bold">
                          <Icon className="h-3 w-3 text-amber-300" aria-hidden="true" />
                          {svc.category}
                        </span>
                        <span className="rounded bg-amber-400 px-2 py-0.5 text-xs font-black text-[#0f172a] tabular-nums">
                          ₹{svc.price}
                        </span>
                      </div>
                      <p className="relative z-10 text-[11px] font-semibold text-teal-100">
                        {svc.duration} · {svc.warranty}
                      </p>
                    </div>

                    <div className="p-3.5">
                      <h3 className="text-xs font-extrabold leading-snug text-[#0f172a]">
                        {svc.name}
                      </h3>

                      <ul className="mt-2 space-y-1 text-[11px] text-slate-600">
                        {svc.includes.map((line) => (
                          <li key={line}>• {line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-3.5 pb-3.5">
                    <button
                      type="button"
                      onClick={() => toggleService(svc)}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                        isAdded
                          ? 'bg-teal-700 text-white hover:bg-teal-800'
                          : 'border border-slate-300 bg-slate-50 text-[#0f172a] hover:bg-slate-100'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Selected (Click to Remove)</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Service · ₹{svc.price}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Booking Cart + Technician Dispatch Form */}
        <aside className="space-y-4 lg:col-span-5">
          {/* Selected Services Summary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#0f172a]">
                Service Summary ({selectedServices.length})
              </h3>
              <span className="text-xs font-bold text-teal-700 tabular-nums">
                Est. ₹{totalAmount}
              </span>
            </div>

            {selectedServices.length === 0 ? (
              <p className="mt-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
                Select one or more services from the rate card to book a verified technician.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {selectedServices.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-bold text-[#0f172a]">{item.name}</p>
                      <p className="text-[11px] text-slate-500">{item.duration}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-extrabold text-teal-700 tabular-nums">
                        ₹{item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleService(item)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
              <span className="text-slate-600">Visiting &amp; Inspection Charge</span>
              <span className="font-bold text-emerald-700">₹0 (With Service)</span>
            </div>
            {expressFee > 0 && (
              <div className="mt-1 flex items-center justify-between text-xs">
                <span className="text-slate-600">Express 60-Min Priority Slot</span>
                <span className="font-bold text-amber-700 tabular-nums">+₹{expressFee}</span>
              </div>
            )}
          </div>

          {/* Slot & Address Booking Form + Real Issue Photo Upload */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-teal-700" />
              <h3 className="text-sm font-extrabold text-[#0f172a]">Book Verified Technician</h3>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-2.5 text-xs">
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Full Name *"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-teal-600"
              />
              <input
                required
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="10-Digit Mobile / WhatsApp *"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-teal-600"
              />

              <div className="relative">
                <MapPin className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <select
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-8 outline-none focus:border-teal-600"
                >
                  {LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <input
                value={addressDetail}
                onChange={(e) => setAddressDetail(e.target.value)}
                placeholder="House / Street / Landmark (Optional)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-teal-600"
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-2.5 py-2 outline-none focus:border-teal-600"
                />
                <div className="relative">
                  <Clock className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-2 pl-7 text-[11px] outline-none focus:border-teal-600"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Real Issue / Appliance Photo Upload */}
              <div className="rounded-xl border border-dashed border-teal-300 bg-teal-50/50 p-2.5">
                <label className="flex cursor-pointer items-center justify-between gap-2 text-[11px] font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    <ImagePlus className="h-4 w-4 text-teal-700" />
                    <span>Upload Appliance / Problem Photo (Optional)</span>
                  </span>
                  <span className="rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-teal-800 shadow-xs">
                    Upload
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleIssuePhotoUpload}
                    className="hidden"
                  />
                </label>
                {issuePhotoPreview && (
                  <div className="mt-2 flex items-center gap-2 rounded-lg bg-white p-1.5">
                    <img
                      src={issuePhotoPreview}
                      alt={issuePhotoName}
                      className="h-10 w-14 rounded object-cover"
                    />
                    <span className="min-w-0 flex-1 truncate text-[11px] text-slate-600">
                      {issuePhotoName}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setIssuePhotoPreview('');
                        setIssuePhotoName('');
                      }}
                      aria-label="Remove issue photo"
                      className="rounded p-1 text-slate-400 hover:text-rose-600"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-teal-700 py-2.5 font-extrabold text-white hover:bg-teal-800"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Confirm Booking on WhatsApp (₹{totalAmount})</span>
              </button>
            </form>
          </div>
        </aside>
      </main>
    </div>
  );
}
