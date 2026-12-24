import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Youtube,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_DEMOS,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_SEARCH_URL,
  Language,
  PricingPlan,
  STUDIO_ADDRESS_LINE1,
  STUDIO_ADDRESS_LINE2,
  STUDIO_ADDRESS_LINE3,
  STUDIO_EMAIL,
  STUDIO_HOURS,
  STUDIO_INSTAGRAM,
  STUDIO_INSTAGRAM_HANDLE,
  STUDIO_LOCATION,
  STUDIO_PHONE_ALT,
  STUDIO_PHONE_DISPLAY,
  STUDIO_YOUTUBE,
  STUDIO_YOUTUBE_HANDLE,
  WHATSAPP_BUSINESS,
  WHATSAPP_PERSONAL,
} from '../data/demos';

interface ContactSectionProps {
  language: Language;
  preselectedDemoName: string;
  preselectedPlan: PricingPlan | null;
}

interface FormErrors {
  ownerName?: string;
  businessName?: string;
  phone?: string;
  service?: string;
}

const BUSINESS_TYPES = [
  'Restaurant / Dhaba',
  'Retail / Shop',
  'Clinic / Hospital',
  'Coaching / Education',
  'Real Estate',
  'Service Business',
  'Other',
] as const;

const SERVICE_OPTIONS = [
  'Business Website',
  'E-commerce Website',
  'Restaurant Website',
  'Bakery Website',
  'Dental Clinic Website',
  'Pharmacy Website',
  'Coaching Website',
  'Gym Website',
  'Real Estate Website',
  'Landing Page',
  'WhatsApp Automation',
  'AI Chatbot',
  'Social Media Marketing',
  'Digital Marketing',
  'Website + Automation',
  'Other',
] as const;

function mapDemoToService(demoName: string): string {
  const lower = demoName.toLowerCase();
  if (lower.includes('bakery') || lower.includes('cake') || lower.includes('crumb') || lower.includes('partypilot')) {
    return 'Bakery Website';
  }
  if (
    lower.includes('restaurant') ||
    lower.includes('cafe') ||
    lower.includes('kitchen') ||
    lower.includes('food') ||
    lower.includes('tiffin') ||
    lower.includes('shivay since')
  ) {
    return 'Restaurant Website';
  }
  if (lower.includes('dental') || lower.includes('smilecare')) return 'Dental Clinic Website';
  if (lower.includes('pharmacy') || lower.includes('medical') || lower.includes('medicose')) {
    return 'Pharmacy Website';
  }
  if (lower.includes('hospital')) return 'Business Website';
  if (lower.includes('gym') || lower.includes('fitness') || lower.includes('herculis')) {
    return 'Gym Website';
  }
  if (lower.includes('real estate') || lower.includes('property') || lower.includes('plot')) {
    return 'Real Estate Website';
  }
  if (
    lower.includes('coaching') ||
    lower.includes('tuition') ||
    lower.includes('exam') ||
    lower.includes('school') ||
    lower.includes('academy') ||
    lower.includes('computer') ||
    lower.includes('learning') ||
    lower.includes('ias') ||
    lower.includes('civils') ||
    lower.includes('education') ||
    lower.includes('institute')
  ) {
    return 'Coaching Website';
  }
  if (
    lower.includes('grocery') ||
    lower.includes('clothing') ||
    lower.includes('cloth') ||
    lower.includes('boutique') ||
    lower.includes('jewellery') ||
    lower.includes('saree') ||
    lower.includes('basket') ||
    lower.includes('mobile') ||
    lower.includes('vegetable') ||
    lower.includes('fashion') ||
    lower.includes('mart')
  ) {
    return 'E-commerce Website';
  }
  if (lower.includes('salon') || lower.includes('hair studio') || lower.includes('home')) {
    return 'Business Website';
  }
  return 'Business Website';
}

export function ContactSection({
  language,
  preselectedDemoName,
  preselectedPlan,
}: ContactSectionProps) {
  const [ownerName, setOwnerName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessType, setBusinessType] = useState<string>(BUSINESS_TYPES[0]);
  const [service, setService] = useState('');
  const [referenceDemo, setReferenceDemo] = useState(preselectedDemoName || '');
  const [selectedPlanName, setSelectedPlanName] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [locationCopied, setLocationCopied] = useState(false);
  const [formCopied, setFormCopied] = useState(false);

  useEffect(() => {
    if (preselectedDemoName) {
      setReferenceDemo(preselectedDemoName);
      setService(mapDemoToService(preselectedDemoName));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmittedMessage(null);
    }
  }, [preselectedDemoName]);

  useEffect(() => {
    if (preselectedPlan) {
      setSelectedPlanName(preselectedPlan.name);
      setService(preselectedPlan.recommendedService);
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmittedMessage(null);
    }
  }, [preselectedPlan]);

  function validate(): boolean {
    const nextErrors: FormErrors = {};
    if (ownerName.trim().length < 2) {
      nextErrors.ownerName = 'Please enter your name.';
    }
    if (businessName.trim().length < 2) {
      nextErrors.businessName = 'Please enter your business or brand name.';
    }
    const digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Enter a valid 10-digit WhatsApp or mobile number.';
    }
    if (!service) {
      nextErrors.service = 'कृपया अपनी आवश्यक सर्विस चुनें (Please select a service).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleServiceChange(value: string) {
    setService(value);
    if (value) {
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const summary = [
      `New Enquiry — Shivay Growth Studio`,
      `Name: ${ownerName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Business: ${businessName.trim()}`,
      `Business Type: ${businessType}`,
      `Service Needed: ${service}`,
      selectedPlanName ? `Selected Plan: ${selectedPlanName}` : '',
      referenceDemo ? `Reference Demo: ${referenceDemo}` : '',
      notes.trim() ? `Message: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedMessage(summary);
    setFormCopied(false);
  }

  async function handleCopy() {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setFormCopied(true);
      setTimeout(() => setFormCopied(false), 2000);
    } catch {
      setFormCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-[#e6d8bd] bg-[#f1e8d7] py-16 sm:py-24 dark:border-white/10 dark:bg-transparent"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
            Get In Touch
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#35100f] sm:text-4xl dark:text-white">
            {language === 'hi'
              ? 'आइए, आपके बिज़नेस पर बात करें'
              : "Let's Discuss Your Business Growth"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#473933] sm:text-base dark:text-slate-300">
            {language === 'hi'
              ? 'फ़ॉर्म भरें या सीधे WhatsApp / कॉल करें — हमारी टीम जल्दी रिप्लाई करेगी।'
              : 'Submit your consultation request below or connect directly on WhatsApp.'}
          </p>
        </div>

        <div className="card-3d-slab grid grid-cols-1 items-stretch gap-8 rounded-3xl border border-[#d9c39b] bg-white p-6 sm:p-10 lg:grid-cols-12 shadow-2xl dark:border-white/15 dark:bg-[#0d1426]">
          {/* Left Column: Direct Studio Details */}
          <div className="flex flex-col justify-between lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#35100f] text-sm font-extrabold text-[#f1d89b] dark:bg-blue-600 dark:text-white">
                  S
                </span>
                <h3 className="font-display text-2xl font-bold text-[#35100f] dark:text-white">
                  Shivay Growth Studio
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                Digital Marketing, Websites, Local SEO &amp; WhatsApp Automation for Kashipur and Uttarakhand businesses.
              </p>

              <div className="mt-6 divide-y divide-[#e6d8bd] border-t border-b border-[#e6d8bd] text-sm dark:divide-white/10 dark:border-white/10">
                {/* Location with Copy Button */}
                <div className="py-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-1 h-4 w-4 shrink-0 text-[#8a6016] dark:text-sky-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#8a6016] dark:text-sky-400">
                          Studio Location &amp; Landmark
                        </p>
                        <p className="font-bold text-[#211715] dark:text-white text-sm">
                          {STUDIO_ADDRESS_LINE1}
                        </p>
                        <p className="text-xs text-[#473933] dark:text-slate-300 mt-0.5">
                          {STUDIO_ADDRESS_LINE2}
                        </p>
                        <p className="text-xs text-[#6b5d50] dark:text-slate-400 mt-0.5">
                          {STUDIO_ADDRESS_LINE3}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(STUDIO_LOCATION);
                          setLocationCopied(true);
                          setTimeout(() => setLocationCopied(false), 2000);
                        } catch {
                          // Clipboard unavailable in restricted browser contexts
                        }
                      }}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg border border-[#e6d8bd] bg-[#faf5ec] px-2.5 py-1 text-[11px] font-semibold text-[#8a6016] hover:underline dark:border-white/10 dark:bg-white/5 dark:text-sky-400"
                    >
                      <Copy className="h-3 w-3" />
                      <span>{locationCopied ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* WhatsApp Business */}
                <div className="flex items-start gap-3 py-3.5">
                  <MessageSquare
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      WhatsApp Business · Primary
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <a
                        href={`tel:+${WHATSAPP_BUSINESS}`}
                        className="font-bold text-[#211715] tabular-nums hover:text-[#8a6016] dark:text-white dark:hover:text-sky-400 text-sm"
                      >
                        {STUDIO_PHONE_DISPLAY}
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          'Hello Shivay Growth Studio! I want to discuss a digital solution for my business.',
                          WHATSAPP_BUSINESS
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg bg-[#128c4b] px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-[#0f7540]"
                      >
                        <span>Chat Business</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Personal / Direct WhatsApp */}
                <div className="flex items-start gap-3 py-3.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6016] dark:text-sky-400"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="text-xs text-[#6b5d50] dark:text-slate-400">Direct WhatsApp &amp; Calling</p>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <a
                        href={`tel:+${WHATSAPP_PERSONAL}`}
                        className="font-bold text-[#211715] tabular-nums hover:text-[#8a6016] dark:text-white dark:hover:text-sky-400 text-sm"
                      >
                        {STUDIO_PHONE_ALT}
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          'Hello! I want to connect regarding digital marketing / website consultation.',
                          WHATSAPP_PERSONAL
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#128c4b] hover:underline dark:text-emerald-400"
                      >
                        <span>Chat Direct</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 py-3.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6016] dark:text-sky-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-[#6b5d50] dark:text-slate-400">Official Studio Email</p>
                    <a
                      href={`mailto:${STUDIO_EMAIL}`}
                      className="break-all font-medium text-[#211715] hover:text-[#8a6016] dark:text-white dark:hover:text-sky-400"
                    >
                      {STUDIO_EMAIL}
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3 py-3.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6016] dark:text-sky-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#6b5d50] dark:text-slate-400">Studio Hours</p>
                    <p className="font-medium text-[#211715] dark:text-white">
                      {STUDIO_HOURS}
                    </p>
                  </div>
                </div>

                {/* Social Channels: YouTube & Instagram */}
                <div className="py-3.5 space-y-2">
                  <p className="text-xs font-semibold text-[#8a6016] dark:text-sky-400">
                    Official Social Channels
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <a
                      href={STUDIO_YOUTUBE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg border border-[#e6d8bd] bg-[#faf5ec] p-2 text-xs font-semibold text-[#b91c1c] hover:bg-rose-50 transition-colors dark:border-white/10 dark:bg-white/5 dark:text-rose-400 dark:hover:bg-white/10"
                    >
                      <Youtube className="h-4 w-4 text-red-600" />
                      <div className="min-w-0">
                        <span className="block text-[10px] text-[#6b5d50] dark:text-slate-400">YouTube</span>
                        <span className="truncate block font-bold">{STUDIO_YOUTUBE_HANDLE}</span>
                      </div>
                    </a>

                    <a
                      href={STUDIO_INSTAGRAM}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg border border-[#e6d8bd] bg-[#faf5ec] p-2 text-xs font-semibold text-[#db2777] hover:bg-pink-50 transition-colors dark:border-white/10 dark:bg-white/5 dark:text-pink-400 dark:hover:bg-white/10"
                    >
                      <Instagram className="h-4 w-4 text-pink-600" />
                      <div className="min-w-0">
                        <span className="block text-[10px] text-[#6b5d50] dark:text-slate-400">Instagram</span>
                        <span className="truncate block font-bold">{STUDIO_INSTAGRAM_HANDLE}</span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map Location: Yash Cloth House */}
            <div className="rounded-xl overflow-hidden border border-[#e6d8bd] shadow-sm dark:border-white/10 bg-[#faf5ec] dark:bg-[#070b14]">
              <div className="p-3 border-b border-[#e6d8bd] dark:border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#8a6016] dark:text-sky-400" />
                  <span className="text-xs font-bold text-[#35100f] dark:text-white">
                    Google Maps: Yash Cloth House
                  </span>
                </div>
                <a
                  href={GOOGLE_MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-[#8a6016] hover:underline dark:text-sky-400 inline-flex items-center gap-0.5"
                >
                  <span>Open Full Map</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <div className="h-48 w-full bg-slate-100 dark:bg-slate-900">
                <iframe
                  title="Shivay Growth Studio - Yash Cloth House Location Map"
                  src={GOOGLE_MAPS_EMBED_URL}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Free Consultation Request Form */}
          <div className="rounded-xl border border-[#e6d8bd] bg-[#faf5ec] p-5 sm:p-7 lg:col-span-7 dark:border-white/10 dark:bg-[#070b14]">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#e6d8bd] pb-4 dark:border-white/10">
              <h3 className="font-display text-lg font-bold text-[#35100f] dark:text-white">
                Free Consultation Request
              </h3>
              {selectedPlanName && (
                <span className="text-xs font-semibold text-[#8a6016] dark:text-sky-400">
                  Plan: {selectedPlanName}
                </span>
              )}
            </div>

            {submittedMessage ? (
              <div className="flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2.5 text-[#12733e] dark:text-emerald-400">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h4 className="font-display text-xl font-bold text-[#35100f] dark:text-white">
                      Consultation Request Ready
                    </h4>
                  </div>
                  <p className="mt-2 text-sm text-[#473933] dark:text-slate-300">
                    आपकी बिज़नेस डिटेल्स तैयार हैं। नीचे दिए बटन से सीधे WhatsApp पर भेजें या
                    कॉपी करें।
                  </p>

                  <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-[#e6d8bd] bg-white p-4 font-sans text-xs leading-relaxed text-[#211715] dark:border-white/10 dark:bg-[#0d1426] dark:text-slate-200">
                    {submittedMessage}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#128c4b] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f7540] dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    <span>WhatsApp पर Request भेजें</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-[#d9c7a3] bg-white px-4 py-2.5 text-sm font-medium text-[#35100f] hover:bg-[#efe6d4] dark:border-white/15 dark:bg-transparent dark:text-slate-200 dark:hover:bg-white/5"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{formCopied ? 'Copied' : 'Copy Details'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="inline-flex min-h-11 items-center px-3 py-2.5 text-xs font-medium text-[#6b5d50] hover:text-[#35100f] dark:text-slate-400 dark:hover:text-white"
                  >
                    Edit Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ownerName"
                      className="block text-xs font-semibold text-[#473933] dark:text-slate-300"
                    >
                      आपका नाम (Your Name)
                    </label>
                    <input
                      id="ownerName"
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Full Name"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#dfd0b2] bg-white px-3.5 text-base text-[#211715] placeholder:text-[#8d7d6e] focus:border-[#8a6016] focus:outline-none sm:text-sm dark:border-white/15 dark:bg-[#0d1426] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                    />
                    {errors.ownerName && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {errors.ownerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#473933] dark:text-slate-300"
                    >
                      मोबाइल नंबर (WhatsApp / Phone)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit number"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#dfd0b2] bg-white px-3.5 text-base text-[#211715] tabular-nums placeholder:text-[#8d7d6e] focus:border-[#8a6016] focus:outline-none sm:text-sm dark:border-white/15 dark:bg-[#0d1426] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-xs font-semibold text-[#473933] dark:text-slate-300"
                    >
                      बिज़नेस का नाम (Business Name)
                    </label>
                    <input
                      id="businessName"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Business / Brand Name"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#dfd0b2] bg-white px-3.5 text-base text-[#211715] placeholder:text-[#8d7d6e] focus:border-[#8a6016] focus:outline-none sm:text-sm dark:border-white/15 dark:bg-[#0d1426] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                    />
                    {errors.businessName && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {errors.businessName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="businessType"
                      className="block text-xs font-semibold text-[#473933] dark:text-slate-300"
                    >
                      बिज़नेस टाइप (Business Type)
                    </label>
                    <select
                      id="businessType"
                      name="type"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="mt-1.5 h-11 w-full cursor-pointer rounded-lg border border-[#dfd0b2] bg-white px-3.5 text-base text-[#211715] focus:border-[#8a6016] focus:outline-none sm:text-sm dark:border-white/15 dark:bg-[#0d1426] dark:text-white dark:focus:border-blue-500"
                    >
                      {BUSINESS_TYPES.map((typeOption) => (
                        <option key={typeOption} value={typeOption}>
                          {typeOption}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="referenceDemo"
                      className="block text-xs font-semibold text-[#473933] dark:text-slate-300"
                    >
                      Reference Demo (Optional)
                    </label>
                    <select
                      id="referenceDemo"
                      value={referenceDemo}
                      onChange={(e) => setReferenceDemo(e.target.value)}
                      className="mt-1.5 h-11 w-full cursor-pointer rounded-lg border border-[#dfd0b2] bg-white px-3.5 text-base text-[#211715] focus:border-[#8a6016] focus:outline-none sm:text-sm dark:border-white/15 dark:bg-[#0d1426] dark:text-white dark:focus:border-blue-500"
                    >
                      <option value="">None / Custom Layout</option>
                      {BUSINESS_DEMOS.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name} ({d.business})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="selectedPlan"
                      className="block text-xs font-semibold text-[#473933] dark:text-slate-300"
                    >
                      Package Preference (Optional)
                    </label>
                    <select
                      id="selectedPlan"
                      value={selectedPlanName}
                      onChange={(e) => setSelectedPlanName(e.target.value)}
                      className="mt-1.5 h-11 w-full cursor-pointer rounded-lg border border-[#dfd0b2] bg-white px-3.5 text-base text-[#211715] focus:border-[#8a6016] focus:outline-none sm:text-sm dark:border-white/15 dark:bg-[#0d1426] dark:text-white dark:focus:border-blue-500"
                    >
                      <option value="">Decide on Consultation Call</option>
                      <option value="Starter">Starter Plan</option>
                      <option value="Growth">Growth Plan (Most Popular)</option>
                      <option value="Premium">Premium Plan</option>
                    </select>
                  </div>
                </div>

                {/* Required Service Selector */}
                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-semibold text-[#473933] dark:text-slate-300"
                  >
                    आपको कौन-सी सर्विस चाहिए?
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={service}
                    onChange={(e) => handleServiceChange(e.target.value)}
                    className="mt-1.5 block h-11 w-full cursor-pointer rounded-lg border border-[#dfd0b2] bg-white px-3.5 text-base font-medium text-[#211715] transition-colors focus:border-[#8a6016] focus:outline-none sm:text-sm dark:border-white/15 dark:bg-[#0d1426] dark:text-white dark:focus:border-blue-500"
                  >
                    <option value="">Select Your Service</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold text-[#473933] dark:text-slate-300"
                  >
                    संदेश (Optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="अपनी requirement संक्षेप में लिखें (e.g. Meta Ads, digital menu, admission form)..."
                    className="mt-1.5 w-full rounded-lg border border-[#dfd0b2] bg-white p-3.5 text-base text-[#211715] placeholder:text-[#8d7d6e] focus:border-[#8a6016] focus:outline-none sm:text-sm dark:border-white/15 dark:bg-[#0d1426] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-3d-tactile inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-6 py-3.5 text-sm font-bold text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <span>WhatsApp पर Request तैयार करें</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
