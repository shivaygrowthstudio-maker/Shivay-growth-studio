import { FormEvent, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Ruler,
  Scissors,
  Send,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface AanchalBoutiqueDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    clientName: string,
    outfit: string
  ) => void;
}

type SiteLang = 'hi' | 'en';
type BoutiqueFilter = 'all' | 'bridal' | 'festive' | 'custom';

interface LookbookItem {
  id: string;
  category: Exclude<BoutiqueFilter, 'all'>;
  hiName: string;
  enName: string;
  hiNote: string;
  enNote: string;
  priceLabel: string;
  leadTime: string;
}

const LOOKBOOK: LookbookItem[] = [
  {
    id: 'bridal-lehenga',
    category: 'bridal',
    hiName: 'हैंडक्राफ्टेड जरदोजी ब्राइडल लहंगा',
    enName: 'Handcrafted Zardosi Bridal Lehenga',
    hiNote: 'कस्टम ब्राइडल मेज़रमेंट, डबल दुपट्टा और 1-on-1 स्टाइलिंग।',
    enNote: 'Custom bridal measurements, double dupatta & 1-on-1 styling.',
    priceLabel: '₹18,500+',
    leadTime: '14 Days Custom',
  },
  {
    id: 'festive-anarkali',
    category: 'festive',
    hiName: 'रेशम एम्ब्रॉयडर्ड अनारकली सूट',
    enName: 'Resham Embroidered Anarkali',
    hiNote: 'संगीत, मेहंदी और रिसेप्शन के लिए परफेक्ट — 48 घंटे में अल्टरेशन।',
    enNote: 'Ideal for Sangeet & Mehndi · Ready-to-alter in 48 hours.',
    priceLabel: '₹4,800',
    leadTime: 'Ready / 48h Alter',
  },
  {
    id: 'designer-blouse',
    category: 'custom',
    hiName: 'कस्टम डिज़ाइनर ब्लाउज़ व साड़ी ड्रेप',
    enName: 'Custom Designer Blouse & Draping',
    hiNote: 'ट्रेंडी बैक-नेक, मिरर वर्क व परफेक्ट फिटिंग स्टिचिंग।',
    enNote: 'Bespoke back-neck patterns, mirror work & tailored fit.',
    priceLabel: '₹1,650+',
    leadTime: '5 Days Stitch',
  },
  {
    id: 'velvet-gown',
    category: 'bridal',
    hiName: 'इंडो-वेस्टर्न कॉकटेल गाउन',
    enName: 'Indo-Western Cocktail Gown',
    hiNote: 'रॉ सिल्क व वेलवेट फिनिश में कस्टम कलर विकल्प।',
    enNote: 'Custom shades available in raw silk & fine velvet finish.',
    priceLabel: '₹9,200',
    leadTime: '10 Days Custom',
  },
  {
    id: 'pastel-sharara',
    category: 'festive',
    hiName: 'पेस्टल गोटा-पट्टी शरारा सेट',
    enName: 'Pastel Gota-Patti Sharara Set',
    hiNote: 'हल्दी व डे-फंक्शन के लिए लाइटवेट और एलिगेंट डिज़ाइन।',
    enNote: 'Lightweight & festive silhouette for Haldi and day ceremonies.',
    priceLabel: '₹5,400',
    leadTime: 'Ready in Store',
  },
  {
    id: 'mother-daughter',
    category: 'custom',
    hiName: 'माँ-बेटी ट्विनिंग एथनिक सेट',
    enName: 'Mother–Daughter Custom Twinning',
    hiNote: 'फैब्रिक चॉइस से लेकर फाइनल ट्रायल तक पूरी कस्टमाइजेशन।',
    enNote: 'End-to-end fabric selection & coordinated custom tailoring.',
    priceLabel: 'By Consult',
    leadTime: '7–10 Days',
  },
];

export function AanchalBoutiqueDemoSite({
  onSubmitToBot,
}: AanchalBoutiqueDemoSiteProps) {
  const [siteLang, setSiteLang] = useState<SiteLang>('hi');
  const [heroImgError, setHeroImgError] = useState(false);
  const [filter, setFilter] = useState<BoutiqueFilter>('all');
  const [selectedOutfit, setSelectedOutfit] = useState(LOOKBOOK[0].enName);
  const [stitchMode, setStitchMode] = useState<'ready' | 'custom'>('custom');

  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [measurements, setMeasurements] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  const isHi = siteLang === 'hi';

  const filteredLookbook = useMemo(() => {
    if (filter === 'all') return LOOKBOOK;
    return LOOKBOOK.filter((item) => item.category === filter);
  }, [filter]);

  function handleSelectDesign(designName: string) {
    setSelectedOutfit(designName);
    const el = document.getElementById('ab-booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleBookingSubmit(e: FormEvent) {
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
    const stitchText =
      stitchMode === 'custom' ? 'Custom Measurements & Stitching' : 'Ready Size Alteration';
    const formatted = `Aanchal Designer Boutique - Fitting & Order\nClient: ${cleanName}\nMobile: ${cleanPhone}\nDesign: ${selectedOutfit}\nTailoring: ${stitchText}${
      visitDate ? `\nPreferred Date: ${visitDate}` : ''
    }${measurements.trim() ? `\nNotes: ${measurements.trim()}` : ''}`;

    setSubmittedMsg(formatted);
    onSubmitToBot(formatted, cleanName, selectedOutfit);
  }

  return (
    <div className="overflow-hidden bg-[#fdf9f6] text-[#3a1620]">
      {/* Sticky Boutique Header */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 bg-[#6b1224] px-4 py-3 text-white shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#fde68a]" aria-hidden="true" />
          <div>
            <p className="font-display text-sm font-extrabold tracking-wide text-[#fde68a]">
              AANCHAL BOUTIQUE
            </p>
            <p className="text-[10px] text-rose-100">
              {isHi ? 'ब्राइडल व कस्टम डिज़ाइनर स्टूडियो' : 'Bridal & Bespoke Tailoring Studio'}
            </p>
          </div>
        </div>

        <nav
          aria-label="Aanchal Boutique sections"
          className="hidden sm:flex items-center gap-4 text-xs text-rose-100"
        >
          <a href="#ab-lookbook" className="hover:text-[#fde68a]">
            {isHi ? 'लुकबुक' : 'Lookbook'}
          </a>
          <a href="#ab-stitching" className="hover:text-[#fde68a]">
            {isHi ? 'स्टिचिंग' : 'Tailoring'}
          </a>
          <a href="#ab-booking" className="hover:text-[#fde68a]">
            {isHi ? 'अपॉइंटमेंट' : 'Book Fitting'}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setSiteLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
          className="rounded-lg border border-[#fde68a]/60 px-2.5 py-1 text-xs font-semibold text-[#fde68a] transition-colors hover:bg-white/10"
        >
          {isHi ? 'EN' : 'हिंदी'}
        </button>
      </header>

      {/* Boutique Hero */}
      <section className="relative overflow-hidden bg-[#6b1224] px-4 py-8 text-white sm:px-6">
        {!heroImgError && (
          <img
            src={STUDIO_IMAGES.boutique}
            alt="Aanchal Designer Boutique bridal lehenga and Indian silk craftsmanship"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#500a19]/95 via-[#6b1224]/85 to-[#9f1239]/70"
        />

        <div className="relative z-10 max-w-lg">
          <p className="text-[11px] font-semibold tracking-wider text-[#fde68a]">
            {isHi ? 'ब्राइडल कलेक्शन · कस्टम फिटिंग' : 'BRIDAL ATELIER · BESPOKE FIT'}
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
            {isHi
              ? 'हर खास मौके के लिए परफेक्ट डिज़ाइनर फिट'
              : 'Handcrafted Elegance, Tailored to Your Fit'}
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-rose-100">
            {isHi
              ? 'लहंगा, अनारकली व कस्टम ब्लाउज़ डिज़ाइन चुनें और सीधे बुटीक ट्रायल व मेज़रमेंट अपॉइंटमेंट बुक करें।'
              : 'Explore bespoke lehengas, festive Anarkalis, and book a 1-on-1 designer fitting directly on WhatsApp.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href="#ab-booking"
              className="rounded-lg bg-[#fde68a] px-4 py-2 text-xs font-bold text-[#500a19] transition-colors hover:bg-[#fcd34d]"
            >
              {isHi ? '1-on-1 फिटिंग बुक करें' : 'Book Designer Fitting'}
            </a>
            <a
              href="#ab-lookbook"
              className="rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              {isHi ? 'लुकबुक देखें' : 'View Lookbook'}
            </a>
          </div>
        </div>
      </section>

      {/* Lookbook Gallery */}
      <section id="ab-lookbook" className="px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#6b1224]">
              {isHi ? 'डिज़ाइनर लुकबुक' : 'Curated Lookbook'}
            </h2>
            <p className="text-[11px] text-[#7a4b57]">
              {isHi
                ? 'किसी भी डिज़ाइन पर क्लिक करके फिटिंग बुक करें'
                : 'Select any silhouette to book a boutique trial or custom stitch'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Boutique lookbook categories"
            className="flex flex-wrap gap-1 rounded-lg border border-[#edd5dc] bg-white p-1"
          >
            {(
              [
                { id: 'all', hi: 'सभी', en: 'All' },
                { id: 'bridal', hi: 'ब्राइडल', en: 'Bridal' },
                { id: 'festive', hi: 'फेस्टिव', en: 'Festive' },
                { id: 'custom', hi: 'कस्टम', en: 'Custom' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={filter === tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  filter === tab.id
                    ? 'bg-[#6b1224] text-[#fde68a]'
                    : 'text-[#6b1224] hover:bg-rose-50'
                }`}
              >
                {isHi ? tab.hi : tab.en}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {filteredLookbook.map((item) => {
            const isSelected = selectedOutfit === item.enName;
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-xl border p-4 transition-all ${
                  isSelected
                    ? 'border-[#be123c] bg-rose-50/70 shadow-sm'
                    : 'border-[#edd5dc] bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#8f4c5d]">
                    <span className="font-semibold">{item.leadTime}</span>
                    <span className="font-display font-extrabold text-[#6b1224] tabular-nums">
                      {item.priceLabel}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-[#500a19]">
                    {isHi ? item.hiName : item.enName}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6b4852]">
                    {isHi ? item.hiNote : item.enNote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectDesign(item.enName)}
                  className={`mt-3.5 w-full rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    isSelected
                      ? 'bg-[#6b1224] text-[#fde68a]'
                      : 'bg-[#be123c] text-white hover:bg-[#9f1239]'
                  }`}
                >
                  {isSelected
                    ? isHi
                      ? 'चयनित ✓ · अपॉइंटमेंट लें'
                      : 'Selected ✓ · Book Slot'
                    : isHi
                      ? 'यह डिज़ाइन चुनें'
                      : 'Select Design'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stitching & Appointment Form */}
      <section
        id="ab-stitching"
        className="border-t border-[#edd5dc] bg-white px-4 py-6 sm:px-6"
      >
        <div id="ab-booking" className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl bg-[#6b1224] p-5 text-white md:col-span-5">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#fde68a]">
                {isHi ? 'कस्टम टेलरिंग प्रोसेस' : 'BESPOKE PROCESS'}
              </p>
              <h2 className="mt-1.5 font-display text-lg font-bold">
                {isHi
                  ? '3 आसान स्टेप्स में परफेक्ट फिटिंग'
                  : '3 Simple Steps to Your Perfect Fit'}
              </h2>

              <ul className="mt-4 space-y-3 text-xs text-rose-100">
                <li className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#fde68a]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">01. Fabric &amp; Silhouette:</strong>{' '}
                    {isHi
                      ? 'लुकबुक से डिज़ाइन व फैब्रिक चुनें।'
                      : 'Choose silhouette, shade & embroidery.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-[#fde68a]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">02. Exact Measurement:</strong>{' '}
                    {isHi
                      ? 'बुटीक में या WhatsApp पर नाप भेजें।'
                      : 'In-boutique measurement or share notes.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Scissors className="mt-0.5 h-4 w-4 shrink-0 text-[#fde68a]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">03. Trial &amp; Finishing:</strong>{' '}
                    {isHi
                      ? 'फाइनल ट्रायल के साथ समय पर डिलीवरी।'
                      : 'Dedicated fitting trial before final handover.'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-5 border-t border-white/15 pt-3 text-[11px] text-rose-100">
              <Check className="mr-1 inline h-3.5 w-3.5 text-[#fde68a]" aria-hidden="true" />
              Kashipur Studio · Mon–Sat, 11 AM – 7:30 PM
            </div>
          </div>

          <div className="rounded-2xl border border-[#edd5dc] bg-[#fdf9f6] p-5 md:col-span-7">
            <h3 className="font-display text-base font-bold text-[#500a19]">
              {isHi
                ? 'फिटिंग / कस्टम ऑर्डर बुक करें'
                : 'Book Fitting / Custom Order'}
            </h3>

            <form onSubmit={handleBookingSubmit} noValidate className="mt-3 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ab-name"
                    className="mb-1 block text-[11px] font-bold text-[#6b1224]"
                  >
                    {isHi ? 'आपका नाम *' : 'Your Name *'}
                  </label>
                  <input
                    id="ab-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder={isHi ? 'पूरा नाम लिखें' : 'Enter full name'}
                    className="w-full rounded-lg border border-[#edd5dc] bg-white px-3 py-2 text-xs focus:border-[#be123c] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ab-phone"
                    className="mb-1 block text-[11px] font-bold text-[#6b1224]"
                  >
                    {isHi ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    id="ab-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-lg border border-[#edd5dc] bg-white px-3 py-2 text-xs focus:border-[#be123c] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ab-outfit"
                    className="mb-1 block text-[11px] font-bold text-[#6b1224]"
                  >
                    {isHi ? 'चयनित डिज़ाइन' : 'Selected Design'}
                  </label>
                  <select
                    id="ab-outfit"
                    value={selectedOutfit}
                    onChange={(e) => setSelectedOutfit(e.target.value)}
                    className="w-full rounded-lg border border-[#edd5dc] bg-white px-3 py-2 text-xs focus:border-[#be123c] focus:outline-none"
                  >
                    {LOOKBOOK.map((item) => (
                      <option key={item.id} value={item.enName}>
                        {isHi ? item.hiName : item.enName} ({item.priceLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ab-date"
                    className="mb-1 block text-[11px] font-bold text-[#6b1224]"
                  >
                    <Calendar className="mr-1 inline h-3 w-3" aria-hidden="true" />
                    {isHi ? 'विज़िट की तारीख' : 'Preferred Visit Date'}
                  </label>
                  <input
                    id="ab-date"
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full rounded-lg border border-[#edd5dc] bg-white px-3 py-2 text-xs focus:border-[#be123c] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="mb-1 block text-[11px] font-bold text-[#6b1224]">
                  {isHi ? 'स्टिचिंग विकल्प' : 'Tailoring Option'}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setStitchMode('custom')}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      stitchMode === 'custom'
                        ? 'border-[#6b1224] bg-[#6b1224] text-[#fde68a]'
                        : 'border-[#edd5dc] bg-white text-[#6b1224]'
                    }`}
                  >
                    {isHi ? 'कस्टम मेज़रमेंट' : 'Custom Tailoring'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStitchMode('ready')}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      stitchMode === 'ready'
                        ? 'border-[#6b1224] bg-[#6b1224] text-[#fde68a]'
                        : 'border-[#edd5dc] bg-white text-[#6b1224]'
                    }`}
                  >
                    {isHi ? 'रेडी + अल्टरेशन' : 'Ready + Alteration'}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="ab-notes"
                  className="mb-1 block text-[11px] font-bold text-[#6b1224]"
                >
                  {isHi ? 'कलर / फंक्शन नोट्स' : 'Colour / Occasion Notes'}
                </label>
                <input
                  id="ab-notes"
                  type="text"
                  value={measurements}
                  onChange={(e) => setMeasurements(e.target.value)}
                  placeholder={
                    isHi
                      ? 'जैसे: मेहंदी के लिए, मरून या पेस्टल ग्रीन...'
                      : 'e.g. For Mehndi function, pastel shade preferred'
                  }
                  className="w-full rounded-lg border border-[#edd5dc] bg-white px-3 py-2 text-xs focus:border-[#be123c] focus:outline-none"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700"
                >
                  {formError}
                </p>
              )}

              {submittedMsg && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-xs text-emerald-900">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>
                      {isHi
                        ? 'अपॉइंटमेंट अनुरोध WhatsApp बॉट में भेज दिया गया!'
                        : 'Fitting request synced to WhatsApp Bot!'}
                    </span>
                  </div>
                  <a
                    href={buildWhatsAppUrl(submittedMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block font-bold text-[#6b1224] underline"
                  >
                    Open on Real WhatsApp →
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#be123c] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#9f1239]"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isHi ? 'WhatsApp पर अपॉइंटमेंट बुक करें' : 'Book Appointment via WhatsApp'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#500a19] px-4 py-4 text-center text-[11px] text-rose-200">
        Aanchal Designer Boutique · Kashipur · Demo by{' '}
        <strong className="text-[#fde68a]">Shivay Growth Studio</strong>
      </footer>
    </div>
  );
}
