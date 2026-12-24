import { FormEvent, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Info,
  Layers,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { BusinessDemo, buildWhatsAppUrl } from '../data/demos';

export type DemoPageId = 'home' | 'about' | 'services' | 'gallery' | 'faq' | 'contact';

export const DEMO_PAGES: { id: DemoPageId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: Info },
  { id: 'services', label: 'Services', icon: Layers },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'faq', label: 'FAQ', icon: HelpCircle },
  { id: 'contact', label: 'Contact', icon: Phone },
];

interface DemoPageNavProps {
  demo: BusinessDemo;
  activePage: DemoPageId;
  onSelectPage: (page: DemoPageId) => void;
}

export function DemoPageNav({ demo, activePage, onSelectPage }: DemoPageNavProps) {
  return (
    <nav
      aria-label={`${demo.business} website pages`}
      className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-black/10 px-2.5 py-2"
      style={{ backgroundColor: demo.brandTheme.headerBg }}
    >
      {DEMO_PAGES.map((page) => {
        const Icon = page.icon;
        const active = activePage === page.id;
        return (
          <button
            key={page.id}
            type="button"
            onClick={() => onSelectPage(page.id)}
            aria-current={active ? 'page' : undefined}
            className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors sm:px-3 sm:text-xs ${
              active
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-white/85 hover:bg-white/15 hover:text-white'
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{page.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

interface DemoSubPageViewProps {
  demo: BusinessDemo;
  activePage: Exclude<DemoPageId, 'home'>;
  onSelectPage: (page: DemoPageId) => void;
  onSendInquiry: (formattedMessage: string, customerName: string, summary: string) => void;
}

export function DemoSubPageView({
  demo,
  activePage,
  onSelectPage,
  onSendInquiry,
}: DemoSubPageViewProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formService, setFormService] = useState(demo.sampleItems[0]?.title || 'General Enquiry');
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSent, setFormSent] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  function goToPage(page: DemoPageId) {
    onSelectPage(page);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  const faqs = [
    {
      q: `${demo.business} में कौन-कौन सी मुख्य सेवाएँ / प्रोडक्ट्स उपलब्ध हैं?`,
      a: `${demo.business} (${demo.categoryLabel}) में ${demo.sampleItems.map((i) => i.title).join(', ')} जैसी लोकप्रिय सुविधाएँ उपलब्ध हैं। पूरा विवरण आप "Services" पेज पर देख सकते हैं।`,
    },
    {
      q: 'ऑनलाइन ऑर्डर, बुकिंग या अपॉइंटमेंट कैसे करें?',
      a: 'आप किसी भी पेज से सीधे अपनी पसंद का आइटम या सर्विस चुनकर "Contact" फॉर्म भर सकते हैं या एक टैप में प्री-फ़िल्ड WhatsApp मैसेज भेजकर तुरंत कन्फर्मेशन पा सकते हैं।',
    },
    {
      q: 'क्या कीमत और उपलब्धता तुरंत कन्फर्म होती है?',
      a: `जी हाँ, ${demo.business} का ऑटोमेटेड WhatsApp बॉट 24×7 तुरंत जवाब देता है। टीम फाइनल रेट, स्लॉट और डिलीवरी या विज़िट का समय WhatsApp पर कन्फर्म करती है।`,
    },
    {
      q: `${demo.business} कहाँ स्थित है और संपर्क का समय क्या है?`,
      a: `हमारा स्थान: ${demo.location}। सामान्य सेवा समय सुबह 9:00 AM से रात 8:00 PM तक है (बुकिंग और WhatsApp इन्क्वायरी 24×7 चालू रहती है)।`,
    },
    {
      q: 'क्या मुझे अपने बिज़नेस के लिए ऐसी ही पूरी मल्टी-पेज वेबसाइट मिल सकती है?',
      a: 'बिल्कुल! Shivay Growth Studio ऐसी ही मोबाइल-फ्रेंडली मल्टी-पेज वेबसाइट (Home, About, Services, Gallery, FAQ, Contact) और 24×7 WhatsApp ऑटोमेशन 0% कमीशन के साथ तैयार करती है।',
    },
  ];

  function handleInquirySubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = formName.trim();
    const cleanDigits = formPhone.replace(/[^\d]/g, '');
    if (!cleanName || cleanDigits.length < 10) {
      setFormError('कृपया सही नाम और कम-से-कम 10 अंकों का मोबाइल नंबर दर्ज करें।');
      return;
    }
    setFormError('');
    const summary = formService;
    const formatted = `नमस्ते ${demo.business}! मेरा नाम ${cleanName} है (मोबाइल: ${formPhone})। मुझे "${formService}" के बारे में जानकारी / बुकिंग चाहिए। ${formMessage.trim() ? `संदेश: ${formMessage.trim()}` : ''}`;
    setFormSent(true);
    onSendInquiry(formatted, cleanName, summary);
    window.setTimeout(() => setFormSent(false), 3000);
  }

  return (
    <div ref={topRef} className="bg-white text-slate-900">
      {/* Subpage Hero Header */}
      <div
        className="px-4 py-7 text-white sm:px-6 sm:py-9"
        style={{ backgroundColor: demo.brandTheme.headerBg }}
      >
        <div className="mx-auto max-w-4xl">
          <p
            className="text-[11px] font-bold uppercase tracking-widest"
            style={{ color: demo.brandTheme.accentText }}
          >
            {demo.business} · {activePage.toUpperCase()}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white sm:text-3xl">
            {activePage === 'about' && `About ${demo.name}`}
            {activePage === 'services' && 'Our Services & Catalogue'}
            {activePage === 'gallery' && 'Visual Showcase & Gallery'}
            {activePage === 'faq' && 'Frequently Asked Questions'}
            {activePage === 'contact' && `Contact ${demo.name}`}
          </h3>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
            {demo.tagline}
          </p>
        </div>
      </div>

      {/* Page Body */}
      <div className="mx-auto max-w-4xl px-4 py-7 sm:px-6 sm:py-9">
        {activePage === 'about' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
              <div className="space-y-3 md:col-span-7">
                <h4 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                  {demo.business} — Trusted {demo.categoryLabel}
                </h4>
                <p className="text-sm leading-relaxed text-slate-600">{demo.desc}</p>
                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" />
                    {demo.location}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                    <Clock className="h-3.5 w-3.5 text-slate-500" />
                    9:00 AM – 8:00 PM
                  </span>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 md:col-span-5">
                {!heroImgError ? (
                  <img
                    src={demo.imageSrc}
                    alt={`${demo.business} preview`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setHeroImgError(true)}
                    className="aspect-video w-full object-cover"
                  />
                ) : (
                  <div
                    className="flex aspect-video w-full items-center justify-center p-4 text-center text-sm font-bold text-white"
                    style={{ backgroundColor: demo.brandTheme.headerBg }}
                  >
                    {demo.business}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {demo.features.map((feat) => (
                <div
                  key={feat}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <CheckCircle2
                    className="h-5 w-5"
                    style={{ color: demo.brandTheme.buttonBg }}
                  />
                  <p className="mt-2 text-sm font-bold text-slate-900">{feat}</p>
                  <p className="mt-1 text-xs text-slate-600">
                    Fast, verified experience designed for mobile-first customers.
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-6 w-6 shrink-0" style={{ color: demo.brandTheme.buttonBg }} />
                <div>
                  <p className="text-sm font-bold text-slate-900">0% Commission Direct Experience</p>
                  <p className="text-xs text-slate-600">Direct enquiries &amp; orders go straight to WhatsApp.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => goToPage('services')}
                  className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: demo.brandTheme.buttonBg }}
                >
                  <span>View Services</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => goToPage('contact')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'services' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {demo.sampleItems.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-slate-900">{item.title}</h4>
                      <span
                        className="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                        style={{ backgroundColor: demo.brandTheme.buttonBg }}
                      >
                        {item.priceOrMeta}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const msg = `नमस्ते ${demo.business}! मुझे "${item.title}" (${item.priceOrMeta}) के बारे में जानकारी / बुकिंग करनी है।`;
                      onSendInquiry(msg, 'Customer', item.title);
                    }}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: demo.brandTheme.headerBg }}
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Enquire on WhatsApp</span>
                  </button>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <p className="text-xs font-semibold text-slate-700">
                Custom requirements or bulk enquiries for {demo.business}?
              </p>
              <button
                type="button"
                onClick={() => goToPage('contact')}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white"
                style={{ backgroundColor: demo.brandTheme.buttonBg }}
              >
                <span>Open Contact Form</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {activePage === 'gallery' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-left sm:col-span-2"
              >
                {!heroImgError ? (
                  <img
                    src={demo.imageSrc}
                    alt={`${demo.business} gallery showcase`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setHeroImgError(true)}
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div
                    className="flex aspect-video w-full items-center justify-center p-6 text-center font-display text-xl font-bold text-white"
                    style={{ backgroundColor: demo.brandTheme.headerBg }}
                  >
                    {demo.business}
                  </div>
                )}
                <div className="flex items-center justify-between bg-white px-4 py-2.5 text-xs">
                  <span className="font-bold text-slate-900">{demo.business} — Featured Banner</span>
                  <span className="font-semibold text-slate-500">Tap to view full</span>
                </div>
              </button>

              {demo.sampleItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Sparkles className="h-4 w-4" style={{ color: demo.brandTheme.buttonBg }} />
                    <span className="text-[11px] font-bold text-slate-600">{item.priceOrMeta}</span>
                  </div>
                  <p className="mt-2 font-display text-sm font-bold text-slate-900">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-600">{item.subtitle}</p>
                </div>
              ))}
            </div>

            {lightboxOpen && !heroImgError && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Gallery full preview"
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
              >
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close gallery preview"
                  className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <X className="h-5 w-5" />
                </button>
                <img
                  src={demo.imageSrc}
                  alt={demo.business}
                  className="max-h-[85dvh] max-w-full rounded-xl object-contain"
                />
              </div>
            )}
          </div>
        )}

        {activePage === 'faq' && (
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-xs font-bold text-slate-900 hover:bg-slate-50 sm:text-sm"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activePage === 'contact' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-5">
              <h4 className="font-display text-lg font-bold text-slate-900">Get in Touch</h4>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                Reach out to {demo.business} for instant quotes, orders, or bookings directly on WhatsApp.
              </p>
              <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: demo.brandTheme.buttonBg }} />
                  <span>{demo.location}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: demo.brandTheme.buttonBg }} />
                  <span>Mon – Sat: 9:00 AM – 8:00 PM (WhatsApp 24×7)</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0" style={{ color: demo.brandTheme.buttonBg }} />
                  <span>Instant automated reply via WhatsApp Desk</span>
                </div>
              </div>
              <a
                href={buildWhatsAppUrl(`Hello! I want a website like ${demo.business} (${demo.categoryLabel}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#128c4b] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0f7540]"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Direct WhatsApp Inquiry</span>
              </a>
            </div>

            <form
              onSubmit={handleInquirySubmit}
              className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 md:col-span-7"
            >
              <h4 className="font-display text-base font-bold text-slate-900">Quick Inquiry / Booking Form</h4>
              {formError && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {formError}
                </p>
              )}
              {formSent && (
                <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                  संदेश WhatsApp बॉट में भेज दिया गया है ✓
                </p>
              )}
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Full Name *</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-900 focus:border-slate-600 focus:outline-none sm:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Mobile Number *</label>
                <input
                  type="tel"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  maxLength={12}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-900 focus:border-slate-600 focus:outline-none sm:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Select Service / Item</label>
                <select
                  value={formService}
                  onChange={(e) => setFormService(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-slate-600 focus:outline-none sm:text-sm"
                >
                  {demo.sampleItems.map((item) => (
                    <option key={item.title} value={item.title}>
                      {item.title} ({item.priceOrMeta})
                    </option>
                  ))}
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Message</label>
                <textarea
                  rows={2}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder="Share preferred date, quantity, or question..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-900 focus:border-slate-600 focus:outline-none sm:text-sm"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: demo.brandTheme.buttonBg }}
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Inquiry to WhatsApp Bot</span>
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Consistent Branded Footer Across All Subpages */}
      <footer className="border-t border-slate-200 bg-slate-50 px-4 py-5 text-xs text-slate-600 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-bold text-slate-900">{demo.business}</p>
            <p className="text-[11px] text-slate-500">{demo.location}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {DEMO_PAGES.map((page) => (
              <button
                key={page.id}
                type="button"
                onClick={() => goToPage(page.id)}
                className={`text-[11px] font-semibold hover:underline ${
                  activePage === page.id ? 'text-slate-900 underline' : 'text-slate-600'
                }`}
              >
                {page.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
