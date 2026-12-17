import { FormEvent, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Eye,
  Heart,
  MapPin,
  Phone,
  Ruler,
  Scissors,
  Send,
  Sparkles,
  Star,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/demos';

interface AanchalBoutiqueDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    clientName: string,
    outfit: string
  ) => void;
}

type SiteLang = 'hi' | 'en';
type BridalFilter = 'all' | 'bridal' | 'gowns' | 'festive' | 'bespoke';

const STOREFRONT_IMG =
  '/assets/aistudio/Screenshot_2026-12-17-01-38-11-893_com.google.android.apps.maps-edit_8eeb51e1.jpg';

interface LookbookItem {
  id: string;
  category: Exclude<BridalFilter, 'all'>;
  hiName: string;
  enName: string;
  hiNote: string;
  enNote: string;
  priceLabel: string;
  leadTime: string;
  tag: string;
}

const BRIDAL_LOOKBOOK: LookbookItem[] = [
  {
    id: 'royal-crimson-lehenga',
    category: 'bridal',
    hiName: 'रॉयल जरदोजी ब्राइडल लहंगा (रेड & गोल्ड)',
    enName: 'Royal Crimson Zardozi Bridal Lehenga',
    hiNote: 'हैवी वेलवेट फ्लेयर, डबल दुपट्टा, हैंड-एम्ब्रॉयडरी और 1-on-1 ब्राइडल ट्रायल।',
    enNote: 'Heavy velvet flare, double dupatta, intricate hand-zardozi & 1-on-1 bridal trial.',
    priceLabel: '₹28,500+',
    leadTime: '15 Days Custom',
    tag: 'Signature Bridal',
  },
  {
    id: 'champagne-cocktail-gown',
    category: 'gowns',
    hiName: 'शैम्पेन & आइवरी डिज़ाइनर कॉकटेल गाउन',
    enName: 'Champagne & Ivory Designer Cocktail Gown',
    hiNote: 'इंडो-वेस्टर्न ड्रेप, हैंडक्राफ्टेड सीक्विन्स और रिसेप्शन व संगीत के लिए परफेक्ट।',
    enNote: 'Indo-Western silhouette with handcrafted shimmer, ideal for Sangeet & Reception.',
    priceLabel: '₹14,500+',
    leadTime: '7 Days Alteration',
    tag: 'Trending Couture',
  },
  {
    id: 'pastel-rose-lehenga',
    category: 'bridal',
    hiName: 'पेस्टल रोज़ गोल्ड हेरिटेज लहंगा',
    enName: 'Pastel Rose Gold Heritage Lehenga',
    hiNote: 'डे-वेडिंग व रीसेंट ट्रेंड्स के लिए लाइटवेट रॉयल सिल्क व गोटा वर्क।',
    enNote: 'Lightweight royal silk & gota work designed for modern day-wedding ceremonies.',
    priceLabel: '₹22,000+',
    leadTime: '10 Days Custom',
    tag: 'Day Bride Edit',
  },
  {
    id: 'velvet-anarkali-suit',
    category: 'festive',
    hiName: 'रेशम एम्ब्रॉयडर्ड हेवी अनारकली सूट',
    enName: 'Resham Embroidered Heavy Anarkali Suit',
    hiNote: 'मुग़ल फ्लेयर, एंटीक ज़री बॉर्डर और 48 घंटे में रेडी-टू-अल्टर फिटिंग।',
    enNote: 'Royal Mughlai flare with antique zari borders; ready to alter in 48 hours.',
    priceLabel: '₹6,800',
    leadTime: 'Ready / 48h Alter',
    tag: 'Festive Favorite',
  },
  {
    id: 'bespoke-designer-blouse',
    category: 'bespoke',
    hiName: 'कस्टम डिज़ाइनर ब्लाउज़ व डोरी लटकन',
    enName: 'Bespoke Designer Blouse & Latkan Work',
    hiNote: 'ट्रेंडी बैक-नेक कट्स, मिरर वर्क, पैडेड कप्स व एक्यूरेट बॉडी फिटिंग।',
    enNote: 'Custom back-neck cuts, mirror accents, padded structuring & precision fitting.',
    priceLabel: '₹2,200+',
    leadTime: '5 Days Stitch',
    tag: 'Bespoke Tailoring',
  },
  {
    id: 'trousseau-curated-set',
    category: 'festive',
    hiName: 'ब्राइडल ट्रूसो व मेहंदी ट्विनिंग सेट',
    enName: 'Bridal Trousseau & Mehendi Coord Set',
    hiNote: 'हल्दी, मेहंदी और फेरों के लिए पूरा मैचिंग ब्राइडल वार्डरोब कलेक्शन।',
    enNote: 'Complete coordinated bridal wardrobe for Haldi, Mehendi & Ring Ceremony.',
    priceLabel: 'By Consult',
    leadTime: '7–12 Days',
    tag: 'Full Trousseau',
  },
];

export function AanchalBoutiqueDemoSite({
  onSubmitToBot,
}: AanchalBoutiqueDemoSiteProps) {
  const [siteLang, setSiteLang] = useState<SiteLang>('hi');
  const [filter, setFilter] = useState<BridalFilter>('all');
  const [selectedOutfit, setSelectedOutfit] = useState(BRIDAL_LOOKBOOK[0].enName);
  const [trialSlot, setTrialSlot] = useState('Evening (5:00 PM – 8:00 PM)');

  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [occasionNote, setOccasionNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [imgError, setImgError] = useState(false);

  const isHi = siteLang === 'hi';

  const filteredItems = useMemo(() => {
    if (filter === 'all') return BRIDAL_LOOKBOOK;
    return BRIDAL_LOOKBOOK.filter((item) => item.category === filter);
  }, [filter]);

  function handleSelectOutfit(outfitName: string) {
    setSelectedOutfit(outfitName);
    const el = document.getElementById('aanchal-booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = clientName.trim();
    const cleanPhone = phone.trim();

    if (!cleanName) {
      setFormError(isHi ? 'कृपया अपना नाम लिखें।' : 'Please enter your name.');
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(cleanPhone)) {
      setFormError(
        isHi
          ? 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें (6–9 से शुरू)।'
          : 'Please enter a valid 10-digit Indian mobile number.'
      );
      return;
    }

    setFormError('');
    const formatted = `AANCHAL - The Designer Bridal Gallery (Kashipur)\nClient: ${cleanName}\nMobile: ${cleanPhone}\nDesign Selection: ${selectedOutfit}\nVIP Trial Slot: ${trialSlot}${
      weddingDate ? `\nWedding/Function Date: ${weddingDate}` : ''
    }${occasionNote.trim() ? `\nColor/Preference: ${occasionNote.trim()}` : ''}`;

    setSubmittedMsg(formatted);
    onSubmitToBot(formatted, cleanName, selectedOutfit);
  }

  return (
    <div className="overflow-hidden bg-[#0a0b0e] text-[#f1f2f6]">
      {/* Top Luxe Accent Strip */}
      <div className="bg-gradient-to-r from-[#1f040b] via-[#3d0816] to-[#1f040b] border-b border-rose-500/30 py-1 px-4 text-center">
        <p className="text-[11px] sm:text-xs font-semibold text-rose-200 tracking-wider flex items-center justify-center gap-1.5">
          <Sparkles className="h-3 w-3 text-rose-400" />
          <span>Kashipur's Premier Destination for Bridal Lehengas &amp; Designer Gowns</span>
          <Sparkles className="h-3 w-3 text-rose-400" />
        </p>
      </div>

      {/* Main Luxury Storefront Navigation */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0f1015]/95 px-4 py-3.5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          {/* Stylized Magenta Flower Logo */}
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-pink-600 to-rose-700 text-white shadow-lg ring-1 ring-pink-400/50">
            <span className="text-xl">🌸</span>
          </div>

          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-2xl font-black lowercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-400 to-pink-300 drop-shadow-[0_0_12px_rgba(244,63,94,0.4)]">
                aanchal
              </span>
            </div>
            <p className="font-serif italic text-[11px] text-slate-200 tracking-wide">
              The Designer Bridal Gallery
            </p>
          </div>
        </div>

        <nav
          aria-label="Aanchal Gallery sections"
          className="hidden md:flex items-center gap-5 text-xs font-semibold text-slate-300"
        >
          <a href="#ag-storefront" className="hover:text-rose-400 transition-colors">
            {isHi ? 'गैलरी शोरूम' : 'Showroom'}
          </a>
          <a href="#ag-lookbook" className="hover:text-rose-400 transition-colors">
            {isHi ? 'ब्राइडल लुकबुक' : 'Bridal Lookbook'}
          </a>
          <a href="#ag-experience" className="hover:text-rose-400 transition-colors">
            {isHi ? 'VIP अनुभव' : 'VIP Experience'}
          </a>
          <a href="#aanchal-booking" className="hover:text-rose-400 transition-colors">
            {isHi ? 'ट्रायल स्लॉट बुक करें' : 'Book Trial Slot'}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSiteLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
            className="rounded-lg border border-rose-500/40 bg-rose-950/40 px-2.5 py-1.5 text-xs font-bold text-rose-300 hover:bg-rose-900/60 transition-colors"
          >
            {isHi ? 'English' : 'हिन्दी'}
          </button>
          <a
            href="#aanchal-booking"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-rose-600 to-pink-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-md hover:scale-105 active:scale-95 transition-all"
          >
            <Crown className="h-3.5 w-3.5" />
            <span>{isHi ? 'VIP ट्रायल' : 'VIP Trial'}</span>
          </a>
        </div>
      </header>

      {/* Hero Storefront Display Section */}
      <section id="ag-storefront" className="p-4 sm:p-6 bg-gradient-to-b from-[#0f1015] to-[#141520]">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/10 px-3 py-0.5 text-[10px] font-bold text-rose-300 uppercase tracking-widest">
                <Crown className="h-3 w-3 text-rose-400" />
                Couture · Bridal · Trousseau Gallery
              </span>
              <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-extrabold text-white">
                THE DESIGNER BRIDAL GALLERY
              </h1>
            </div>
            <div className="flex items-center gap-1 text-amber-400 text-xs">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 text-[11px] font-bold text-slate-200">5.0 Star Gallery</span>
            </div>
          </div>

          {/* Actual User Storefront Photo Embedded */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-rose-500/50 bg-black shadow-2xl group">
            {!imgError ? (
              <img
                src={STOREFRONT_IMG}
                alt="Aanchal The Designer Bridal Gallery Kashipur storefront with illuminated lehengas and chandeliers"
                onError={() => setImgError(true)}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.01]"
              />
            ) : (
              <div className="p-12 text-center bg-black border border-rose-500/30">
                <Crown className="h-12 w-12 mx-auto text-rose-400" />
                <h3 className="font-serif text-xl font-bold text-rose-300 mt-2">
                  aanchal — The Designer Bridal Gallery
                </h3>
                <p className="text-xs text-slate-400">Kashipur, Uttarakhand</p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-wrap items-end justify-between gap-3 text-white">
              <div>
                <p className="font-serif text-lg sm:text-xl font-bold text-rose-200">
                  Exclusive Grand Bridal Showroom
                </p>
                <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                  <MapPin className="h-3.5 w-3.5 text-rose-400" />
                  Main Market, Kashipur · Mon–Sun (10:30 AM – 8:30 PM)
                </p>
              </div>
              <a
                href="#aanchal-booking"
                className="rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                {isHi ? 'अपॉइंटमेंट व ट्रायल बुक करें →' : 'Book Fitting & Trial →'}
              </a>
            </div>
          </div>

          {/* 4 Feature Highlights */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: Crown, label: 'VIP Bridal Suite', sub: 'Chandelier Trial Room' },
              { icon: Sparkles, label: 'Handcrafted Zardozi', sub: 'Pure Silk & Velvet' },
              { icon: Scissors, label: 'Bespoke Alterations', sub: '48h Express Finishing' },
              { icon: Heart, label: '1-on-1 Stylist', sub: 'Trousseau Consultation' },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.label}
                  className="rounded-xl border border-white/10 bg-[#12131b] p-3 text-center shadow-md hover:border-rose-500/40 transition-colors"
                >
                  <Icon className="h-5 w-5 mx-auto text-rose-400" />
                  <p className="mt-1.5 text-xs font-bold text-white">{f.label}</p>
                  <p className="text-[10px] text-slate-400">{f.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lookbook Gallery */}
      <section id="ag-lookbook" className="px-4 py-8 sm:px-6 border-t border-white/10 bg-[#0c0d12]">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider">
                Exquisite Bridal &amp; Festive Silhouettes
              </span>
              <h2 className="mt-0.5 font-serif text-xl sm:text-2xl font-bold text-white">
                {isHi ? 'डिज़ाइनर ब्राइडल लुकबुक' : 'Curated Designer Lookbook'}
              </h2>
              <p className="text-xs text-slate-400">
                {isHi
                  ? 'अपनी पसंद का लहंगा या गाउन चुनें और सीधे ट्रायल व फिटिंग के लिए स्लॉट बुक करें'
                  : 'Select any bridal silhouette to reserve a dedicated trial slot with our stylist'}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Bridal lookbook categories"
              className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#141520] p-1 text-xs"
            >
              {(
                [
                  { id: 'all', hi: 'सभी', en: 'All' },
                  { id: 'bridal', hi: 'ब्राइडल', en: 'Bridal' },
                  { id: 'gowns', hi: 'गाउन', en: 'Gowns' },
                  { id: 'festive', hi: 'फेस्टिव', en: 'Festive' },
                  { id: 'bespoke', hi: 'कस्टम', en: 'Bespoke' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={filter === tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 font-semibold transition-colors ${
                    filter === tab.id
                      ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white font-bold shadow-xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isHi ? tab.hi : tab.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredItems.map((item) => {
              const isSelected = selectedOutfit === item.enName;
              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4.5 transition-all shadow-lg ${
                    isSelected
                      ? 'border-rose-500 bg-rose-950/20 ring-1 ring-rose-500/50'
                      : 'border-white/10 bg-[#12131b] hover:border-rose-500/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="rounded-full bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 text-[10px] font-bold text-rose-300">
                        {item.tag}
                      </span>
                      <span className="font-serif font-bold text-rose-300 tabular-nums">
                        {item.priceLabel}
                      </span>
                    </div>

                    <h3 className="font-serif text-sm font-bold text-white leading-snug">
                      {isHi ? item.hiName : item.enName}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed font-normal">
                      {isHi ? item.hiNote : item.enNote}
                    </p>

                    <div className="mt-3 flex items-center gap-1.5 text-[11px] text-amber-300 font-medium">
                      <Clock className="h-3 w-3" />
                      <span>{item.leadTime}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectOutfit(item.enName)}
                    className={`mt-4 w-full rounded-xl py-2.5 text-xs font-bold transition-all shadow-md ${
                      isSelected
                        ? 'bg-rose-600 text-white ring-2 ring-rose-400'
                        : 'bg-gradient-to-r from-pink-600/90 to-rose-600/90 text-white hover:from-pink-600 hover:to-rose-600'
                    }`}
                  >
                    {isSelected
                      ? isHi
                        ? 'चयनित ✓ · ट्रायल स्लॉट बुक करें'
                        : 'Selected ✓ · Book Trial'
                      : isHi
                        ? 'यह डिज़ाइन चुनें'
                        : 'Select Design'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VIP Booking Form */}
      <section
        id="aanchal-booking"
        className="px-4 py-8 sm:px-6 border-t border-white/10 bg-gradient-to-b from-[#0a0b0e] via-[#120a10] to-[#0a0b0e]"
      >
        <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Left Info Column */}
          <div className="md:col-span-5 rounded-2xl border border-rose-500/40 bg-gradient-to-b from-[#240812] to-[#120509] p-5 sm:p-6 flex flex-col justify-between shadow-xl">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-300 uppercase tracking-widest">
                <Crown className="h-3.5 w-3.5 text-rose-400" />
                Exclusive VIP Experience
              </span>
              <h3 className="mt-2 font-serif text-xl font-bold text-white leading-tight">
                {isHi
                  ? 'पर्सनल ब्राइडल स्टाइलिंग व ट्रायल सेशन'
                  : 'Personal Bridal Styling & Trial Session'}
              </h3>
              <p className="mt-2 text-xs text-rose-100/90 leading-relaxed">
                {isHi
                  ? 'हमारे काशीपुर शोरूम में 1-on-1 VIP ट्रायल रूम आरक्षित करें। मास्टर टेलर्स द्वारा सटीक मेज़रमेंट और तुरंत अल्टरेशन।'
                  : 'Reserve a private trial room at our Kashipur gallery with specialized bridal styling and express custom tailoring.'}
              </p>

              <div className="mt-5 space-y-3 text-xs text-rose-200">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                  <span>
                    <strong>Private Trial Suite:</strong> Chandelier ambiance, family seating
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                  <span>
                    <strong>Direct Designer Advice:</strong> Fabric, color matching &amp; dupattas
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                  <span>
                    <strong>WhatsApp Connected:</strong> Instant confirmation &amp; digital lookbook
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-rose-500/20 pt-4 text-xs text-rose-200/80">
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-rose-400" />
                Main Market, Kashipur, Uttarakhand
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="md:col-span-7 rounded-2xl border border-white/10 bg-[#12131b] p-5 sm:p-6 shadow-2xl">
            <h4 className="font-serif text-base font-bold text-white flex items-center justify-between">
              <span>{isHi ? 'ब्राइडल अपॉइंटमेंट फॉर्म' : 'Bridal Appointment Form'}</span>
              <span className="text-[11px] font-sans font-semibold text-rose-400">
                Fast Confirmation
              </span>
            </h4>

            <form onSubmit={handleFormSubmit} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Client / Bride Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Enter bride's name"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Selected Outfit / डिज़ाइन
                </label>
                <select
                  value={selectedOutfit}
                  onChange={(e) => setSelectedOutfit(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#171a24] px-3 py-2.5 text-xs text-white focus:border-rose-500 focus:outline-none"
                >
                  {BRIDAL_LOOKBOOK.map((item) => (
                    <option key={item.id} value={item.enName}>
                      {item.enName} ({item.priceLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    <Calendar className="inline h-3 w-3 mr-1 text-rose-400" />
                    Wedding / Function Date
                  </label>
                  <input
                    type="date"
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-xs text-white focus:border-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    <Clock className="inline h-3 w-3 mr-1 text-rose-400" />
                    Preferred Trial Slot
                  </label>
                  <select
                    value={trialSlot}
                    onChange={(e) => setTrialSlot(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#171a24] px-3 py-2.5 text-xs text-white focus:border-rose-500 focus:outline-none"
                  >
                    <option value="Morning (11:00 AM – 2:00 PM)">Morning (11:00 AM – 2:00 PM)</option>
                    <option value="Afternoon (2:00 PM – 5:00 PM)">Afternoon (2:00 PM – 5:00 PM)</option>
                    <option value="Evening (5:00 PM – 8:00 PM)">Evening (5:00 PM – 8:00 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Color Preference / Occasion Note
                </label>
                <input
                  type="text"
                  value={occasionNote}
                  onChange={(e) => setOccasionNote(e.target.value)}
                  placeholder="e.g. Need Maroon & Gold velvet for main wedding night, custom blouse"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-rose-500 focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-bold text-rose-400">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 via-rose-600 to-pink-500 py-3 text-xs sm:text-sm font-extrabold text-white shadow-xl hover:scale-[1.01] active:scale-95 transition-all"
              >
                <Send className="h-4 w-4" />
                <span>{isHi ? 'VIP ट्रायल अपॉइंटमेंट भेजें' : 'Confirm Trial via WhatsApp'}</span>
              </button>

              {submittedMsg && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-3.5 text-xs text-emerald-200">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Booking Sent to WhatsApp Bot Simulation!</span>
                  </div>
                  <a
                    href={buildWhatsAppUrl(submittedMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-bold text-rose-300 underline"
                  >
                    Open on Real WhatsApp to Gallery Manager →
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#07080b] px-4 py-6 text-center text-xs text-slate-400">
        <p className="font-serif text-sm font-bold text-rose-300">
          aanchal — The Designer Bridal Gallery · Kashipur
        </p>
        <p className="mt-1 text-[11px] text-slate-400">
          Bridal Lehengas · Indo-Western Cocktail Gowns · Bespoke Tailoring &amp; Trousseau
        </p>
        <p className="mt-3 text-[10px] text-slate-500">
          Powered by Shivay Growth Studio — Digital Growth &amp; Interactive Web Systems for Kashipur
        </p>
      </footer>
    </div>
  );
}
