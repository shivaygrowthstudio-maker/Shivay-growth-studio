import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Globe,
  Images,
  MapPin,
  Sparkles,
} from 'lucide-react';
import angelSalonBridalImg from '../assets/images/angel_salon_bridal.jpg';

interface AngelSalonDemoSiteProps {
  liveUrl: string;
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

type SalonTab = 'gallery' | 'services' | 'live';
type ServiceCategoryId = 'hair' | 'skin' | 'nails' | 'body' | 'makeup' | 'laser';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  fallbackGradient: string;
}

interface ServiceGroup {
  id: ServiceCategoryId;
  label: string;
  subtitle: string;
  items: string[];
}

const ANGEL_BASE = 'https://angel-salon-5mes.onrender.com/assets/salon';

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bridal',
    title: 'Bridal HD Artistry',
    category: 'Bridal Make-Up',
    src: angelSalonBridalImg,
    fallbackGradient: 'linear-gradient(135deg, #4b0f1b 0%, #9E1B32 55%, #C5A059 100%)',
  },
  {
    id: 'engagement',
    title: 'Traditional Saree Look',
    category: 'Engagement & Draping',
    src: `${ANGEL_BASE}/makeup-engagement.jpg`,
    fallbackGradient: 'linear-gradient(135deg, #5b1830 0%, #9E1B32 100%)',
  },
  {
    id: 'draping',
    title: 'Daytime Draping & Floral Hair',
    category: 'Party Make-Up',
    src: `${ANGEL_BASE}/makeup-draping.jpg`,
    fallbackGradient: 'linear-gradient(135deg, #3b1d14 0%, #b45309 100%)',
  },
  {
    id: 'hairdo',
    title: 'Floral Bridal Hair Do',
    category: 'Hair Do',
    src: `${ANGEL_BASE}/makeup-hairdo.jpg`,
    fallbackGradient: 'linear-gradient(135deg, #1f1719 0%, #7c2d12 100%)',
  },
  {
    id: 'nails',
    title: 'Gel & Tortoiseshell Nails',
    category: 'Nail Studio',
    src: `${ANGEL_BASE}/nails.jpg`,
    fallbackGradient: 'linear-gradient(135deg, #141213 0%, #6b1d2f 100%)',
  },
  {
    id: 'highlights',
    title: 'Modern Highlights',
    category: 'Hair Color',
    src: `${ANGEL_BASE}/hair-highlights.jpg`,
    fallbackGradient: 'linear-gradient(135deg, #3c2618 0%, #a16207 100%)',
  },
  {
    id: 'texture',
    title: 'Keratin & Smoothening',
    category: 'Texture Treatment',
    src: `${ANGEL_BASE}/hair-texture.jpg`,
    fallbackGradient: 'linear-gradient(135deg, #1f1a1c 0%, #9E1B32 100%)',
  },
  {
    id: 'spa',
    title: 'Nourishing Hair Spa',
    category: 'Hair Care',
    src: `${ANGEL_BASE}/hair-spa.jpg`,
    fallbackGradient: 'linear-gradient(135deg, #2a181c 0%, #831843 100%)',
  },
];

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'makeup',
    label: 'Make-Up & Bridal',
    subtitle: 'Long-wear wedding artistry built for studio lights & celebrations',
    items: [
      'Bridal HD Make-Up',
      'Bridal Air Brush / 3D HD',
      'Engagement HD Make-Up',
      'Engagement Air Brush / 3D HD',
      'Party Make-Up (Artist / Master)',
      'Hair Do (Classic / Elite / Front Styling)',
      'Saree, Dupatta & Bridal Draping',
    ],
  },
  {
    id: 'hair',
    label: 'Hair',
    subtitle: 'Precision styling, dimensional color & restorative smoothing',
    items: [
      'Keratin Treatment',
      'Hair Smoothening',
      'Hair Rebonding',
      'Hair Botox',
      'Traditional & Modern Highlights',
      'Semi Permanent Highlights',
      'Blow Dryer, Pressing & Curls',
    ],
  },
  {
    id: 'skin',
    label: 'Skin & Beauty',
    subtitle: 'Glow, balance, brightening therapies & gentle grooming',
    items: [
      'Clean Up & Comfort Facial',
      'Luxury & Signature Facial',
      'Under Eye & Anti Acne Treatment',
      'Whitening / Glow Bleach & D-Tan',
      'Citrus, Algae, Bamboo Glow & Thermo Mask',
      'Threading, Face Wax & Full Body Wax',
    ],
  },
  {
    id: 'nails',
    label: 'Nails',
    subtitle: 'Classic polish, French finishes, extensions & gel refilling',
    items: [
      'Nail Paint (Hands / Legs)',
      'Nail Paint (French)',
      'Nail Extension',
      'Extension Removal',
      'Gel Refilling',
      'Hand & Foot Spa Ritual',
    ],
  },
  {
    id: 'body',
    label: 'Body Ritual',
    subtitle: 'Relaxing full-body massages & luminous body polishing',
    items: [
      'Cocoa Body Massage',
      'Oil Body Massage',
      'Aroma Body Polishing',
      'Choco Body Polishing',
      'Luxury Body Polishing',
    ],
  },
  {
    id: 'laser',
    label: 'Laser',
    subtitle: 'Private in-salon consultation for tailored laser treatment plans',
    items: ['Laser Consultation (Bazpur Road Studio)'],
  },
];

export function AngelSalonDemoSite({ liveUrl, onSubmitToBot }: AngelSalonDemoSiteProps) {
  const [activeTab, setActiveTab] = useState<SalonTab>('gallery');
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('makeup');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Bridal HD Make-Up',
  ]);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [customerName, setCustomerName] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [booked, setBooked] = useState(false);

  const currentGroup =
    SERVICE_GROUPS.find((g) => g.id === activeCategory) ?? SERVICE_GROUPS[0];

  function toggleService(name: string) {
    setSelectedServices((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
    setBooked(false);
  }

  function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    const safeName = customerName.trim() || 'Guest';
    const picked =
      selectedServices.length > 0 ? selectedServices.join(', ') : 'General Salon Visit';
    const dateLine = preferredDate ? `Preferred Date: ${preferredDate}` : 'Preferred Date: Flexible';
    const summary = `${selectedServices.length || 1} Service(s) · ${dateLine}`;
    const formatted = [
      'Hello Angel Salon Kashipur! I want to book an appointment:',
      `Name: ${safeName}`,
      `Services: ${picked}`,
      dateLine,
      'Location: Above Canara Bank, opp. Hydel Office, Bazpur Road, Kashipur',
    ].join('\n');

    setBooked(true);
    onSubmitToBot(formatted, safeName, summary);
  }

  return (
    <div className="bg-[#FAF8F6] text-[#141213]">
      {/* Brand Header */}
      <div className="bg-[#141213] px-4 py-4 text-white sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#E6C98B] uppercase">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Hair · Skin · Nails · Bridal Artistry</span>
            </p>
            <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              Angel Salon Kashipur
            </h3>
          </div>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#9E1B32] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#821528]"
          >
            <span>Open Live Site</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-white/80">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E6C98B]" aria-hidden="true" />
            <span>Above Canara Bank, opp. Hydel Office, Bazpur Road, Kashipur</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#E6C98B]" aria-hidden="true" />
            <span>Open daily 10 AM – 9 PM</span>
          </span>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="grid grid-cols-3 gap-1 border-b border-[#e5dce0] bg-white p-1.5">
        <button
          type="button"
          onClick={() => setActiveTab('gallery')}
          className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold transition-colors ${
            activeTab === 'gallery'
              ? 'bg-[#9E1B32] text-white'
              : 'text-[#4c3c41] hover:bg-[#f6eff1]'
          }`}
        >
          <Images className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Gallery</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('services')}
          className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold transition-colors ${
            activeTab === 'services'
              ? 'bg-[#9E1B32] text-white'
              : 'text-[#4c3c41] hover:bg-[#f6eff1]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Services ({SERVICE_GROUPS.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('live')}
          className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold transition-colors ${
            activeTab === 'live'
              ? 'bg-[#9E1B32] text-white'
              : 'text-[#4c3c41] hover:bg-[#f6eff1]'
          }`}
        >
          <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Live Web</span>
        </button>
      </div>

      {/* Tab Body */}
      <div className="p-4 sm:p-5">
        {activeTab === 'gallery' && (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-display text-base font-bold text-[#141213]">
                  Studio Gallery &amp; Bridal Portfolio
                </h4>
                <p className="text-xs text-[#615257]">
                  Real HD bridal, engagement, hair color, keratin &amp; nail artistry from Bazpur Road studio
                </p>
              </div>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E1B32] hover:underline"
              >
                <span>Full #gallery</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {GALLERY_ITEMS.map((item) => {
                const failed = failedImages[item.id];
                return (
                  <div
                    key={item.id}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-[#e5dce0] bg-[#241F21] shadow-xs"
                  >
                    {!failed ? (
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="h-full w-full"
                        style={{ background: item.fallbackGradient }}
                      />
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5 text-white">
                      <p className="text-[10px] font-semibold text-[#E6C98B]">
                        {item.category}
                      </p>
                      <p className="truncate text-[11px] font-bold">{item.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div>
            <div className="no-scrollbar mb-3 flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap">
              {SERVICE_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveCategory(group.id)}
                  className={`min-h-8 shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    activeCategory === group.id
                      ? 'border-[#9E1B32] bg-[#9E1B32] text-white'
                      : 'border-[#dfd2d7] bg-white text-[#4c3c41] hover:border-[#9E1B32]/50'
                  }`}
                >
                  {group.label}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-[#e5dce0] bg-white p-3.5">
              <p className="text-xs font-bold text-[#9E1B32]">{currentGroup.label}</p>
              <p className="mt-0.5 text-[11px] text-[#615257]">{currentGroup.subtitle}</p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {currentGroup.items.map((service) => {
                  const selected = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`flex min-h-10 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                        selected
                          ? 'border-[#9E1B32] bg-[#fdf2f4] text-[#9E1B32]'
                          : 'border-[#ece3e7] bg-[#FAF8F6] text-[#141213] hover:border-[#9E1B32]/40'
                      }`}
                    >
                      <span>{service}</span>
                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                          selected
                            ? 'border-[#9E1B32] bg-[#9E1B32] text-white'
                            : 'border-[#c8b8be] bg-white'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'live' && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#e5dce0] bg-white px-3 py-2 text-xs">
              <span className="truncate font-mono text-[11px] text-[#4c3c41]">{liveUrl}</span>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-bold text-[#9E1B32] hover:underline"
              >
                <span>Open in New Tab</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="h-[440px] w-full overflow-hidden rounded-xl border border-[#e5dce0] bg-white shadow-inner">
              <iframe
                title="Angel Salon Kashipur Live Website Gallery"
                src={liveUrl}
                loading="lazy"
                className="h-full w-full border-0"
              />
            </div>
            <p className="text-[11px] text-[#615257]">
              Tip: Free-tier Render server pehli baar open hone mein 15–30 sec le sakta hai; upar diye button se direct full site bhi khol sakte hain.
            </p>
          </div>
        )}

        {/* Quick Appointment Booking Bar */}
        <form
          onSubmit={handleBookingSubmit}
          className="mt-4 rounded-xl border border-[#e5dce0] bg-white p-3.5 shadow-xs"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141213]">
              <Calendar className="h-3.5 w-3.5 text-[#9E1B32]" aria-hidden="true" />
              <span>Book Appointment via WhatsApp Bot</span>
            </p>
            <span className="text-[11px] font-semibold text-[#9E1B32]">
              {selectedServices.length} service(s) selected
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Your Name"
              className="h-10 rounded-lg border border-[#dfd2d7] bg-[#FAF8F6] px-3 text-base text-[#141213] focus:border-[#9E1B32] focus:outline-none sm:text-xs"
            />
            <input
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              aria-label="Preferred appointment date"
              className="h-10 rounded-lg border border-[#dfd2d7] bg-[#FAF8F6] px-3 text-base text-[#141213] focus:border-[#9E1B32] focus:outline-none sm:text-xs"
            />
            <button
              type="submit"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#9E1B32] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#821528]"
            >
              <span>{booked ? 'Sent to Bot!' : 'Send Booking'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
