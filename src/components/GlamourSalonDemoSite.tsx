import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Check,
  Download,
  Menu,
  MessageCircle,
  Scissors,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { STUDIO_IMAGES } from '../data/demos';

interface GlamourSalonDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

interface SalonService {
  name: string;
  price: number;
  img: string;
}

interface SalonBooking {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

const SALON_SERVICES: SalonService[] = [
  {
    name: 'Haircut & Styling',
    price: 299,
    img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=700',
  },
  {
    name: 'Hair Spa',
    price: 699,
    img: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=700',
  },
  {
    name: 'Premium Facial',
    price: 799,
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700',
  },
  {
    name: 'Bridal Makeup',
    price: 4999,
    img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=700',
  },
  {
    name: 'Manicure & Pedicure',
    price: 599,
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700',
  },
  {
    name: 'Hair Colour',
    price: 1299,
    img: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=700',
  },
  {
    name: 'Party Makeup',
    price: 1999,
    img: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=700',
  },
  {
    name: 'Head Massage',
    price: 399,
    img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700',
  },
];

function getTodayDate(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export function GlamourSalonDemoSite({ onSubmitToBot }: GlamourSalonDemoSiteProps) {
  const [hindiHero, setHindiHero] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookings, setBookings] = useState<SalonBooking[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('glamourBookings') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [confirmClear, setConfirmClear] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: getTodayDate(),
    time: '10:00 AM',
    message: '',
  });

  const bookingSectionRef = useRef<HTMLElement>(null);
  const servicesSectionRef = useRef<HTMLElement>(null);
  const adminSectionRef = useRef<HTMLElement>(null);
  const aboutSectionRef = useRef<HTMLElement>(null);
  const pricingSectionRef = useRef<HTMLElement>(null);
  const teamSectionRef = useRef<HTMLElement>(null);
  const gallerySectionRef = useRef<HTMLElement>(null);
  const offersSectionRef = useRef<HTMLElement>(null);
  const reviewsSectionRef = useRef<HTMLElement>(null);
  const contactSectionRef = useRef<HTMLElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem('glamourBookings', JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }
  }, [bookings]);

  function notify(msg: string) {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }

  function scrollToSection(ref: { current: HTMLElement | null }) {
    setMobileMenuOpen(false);
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function selectService(serviceName: string) {
    setForm((prev) => ({ ...prev, service: serviceName }));
    scrollToSection(bookingSectionRef);
  }

  function choosePlan(plan: string) {
    setForm((prev) => ({ ...prev, message: `Interested in ${plan}` }));
    scrollToSection(bookingSectionRef);
  }

  function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanedPhone = form.phone.trim();
    if (!/^[0-9]{10}$/.test(cleanedPhone)) {
      notify('कृपया सही 10 अंकों का मोबाइल नंबर डालें');
      return;
    }
    if (!form.service || !form.date) {
      notify('कृपया सर्विस और तारीख चुनें');
      return;
    }
    if (form.date < getTodayDate()) {
      notify('पुरानी तारीख के लिए बुकिंग नहीं हो सकती');
      return;
    }

    const record: SalonBooking = {
      name: form.name.trim(),
      phone: cleanedPhone,
      service: form.service,
      date: form.date,
      time: form.time,
      message: form.message.trim(),
    };

    setBookings((prev) => [...prev, record]);
    setBookingStatus('बुकिंग इस डिवाइस में सेव हुई। WhatsApp पर भेजकर पुष्टि करें।');

    const msg = [
      'Hello GLAMOUR STUDIO!',
      'Appointment Request:',
      `Name: ${record.name}`,
      `Phone: ${record.phone}`,
      `Service: ${record.service}`,
      `Date: ${record.date}`,
      `Time: ${record.time}`,
      `Message: ${record.message || 'None'}`,
    ].join('\n');

    onSubmitToBot(msg, record.name, `${record.service} · ${record.date} (${record.time})`);
    setForm({
      name: '',
      phone: '',
      service: '',
      date: getTodayDate(),
      time: '10:00 AM',
      message: '',
    });
    notify('Salon booking saved & dispatched!');
  }

  function removeBooking(idx: number) {
    setBookings((prev) => prev.filter((_, i) => i !== idx));
    notify('Booking deleted');
  }

  function exportBookingsCSV() {
    if (!bookings.length) {
      notify('कोई बुकिंग उपलब्ध नहीं है');
      return;
    }
    const rows = [
      ['Name', 'Phone', 'Service', 'Date', 'Time', 'Message'],
      ...bookings.map((b) => [b.name, b.phone, b.service, b.date, b.time, b.message]),
    ];
    const csv = rows
      .map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\r\n');
    const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'glamour-bookings.csv';
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify('Bookings CSV exported');
  }

  const navLinks = [
    { label: 'Home', ref: topRef },
    { label: 'About', ref: aboutSectionRef },
    { label: 'Services', ref: servicesSectionRef },
    { label: 'Pricing', ref: pricingSectionRef },
    { label: 'Team', ref: teamSectionRef },
    { label: 'Gallery', ref: gallerySectionRef },
    { label: 'Offers', ref: offersSectionRef },
    { label: 'Booking', ref: bookingSectionRef },
    { label: 'Reviews', ref: reviewsSectionRef },
    { label: 'Contact', ref: contactSectionRef },
    { label: 'Admin', ref: adminSectionRef },
  ];

  return (
    <div ref={topRef} className="relative bg-[#17111d] font-sans text-[#fff7fb]">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#e68eb9] px-5 py-2 text-xs font-bold text-[#241421] shadow-xl">
          <Check className="h-3.5 w-3.5" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-white/15 bg-[#17111d]/95 px-5 py-3 backdrop-blur-md">
        <div className="leading-tight">
          <div className="text-lg font-black text-[#e5bd7c]">GLAMOUR STUDIO</div>
          <small className="block text-[8px] tracking-[3px] text-white">
            BEAUTY • STYLE • CONFIDENCE
          </small>
        </div>

        <nav className="hidden items-center gap-3 md:flex">
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => scrollToSection(item.ref)}
              className="text-[11px] font-medium text-white transition-colors hover:text-[#e68eb9]"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setHindiHero((prev) => !prev)}
            className="rounded-full bg-[#e68eb9] px-3 py-1.5 text-xs font-bold text-[#241421]"
          >
            {hindiHero ? 'HI' : 'हिंदी'}
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setHindiHero((prev) => !prev)}
            className="rounded-full bg-[#e68eb9] px-3 py-1.5 text-xs font-bold text-[#241421]"
          >
            {hindiHero ? 'HI' : 'हिंदी'}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-full bg-[#e68eb9] p-2 text-[#241421]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <div className="flex flex-col gap-2 border-b border-white/15 bg-[#21172a] px-5 py-4 md:hidden">
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => scrollToSection(item.ref)}
              className="py-1 text-left text-xs font-semibold text-white hover:text-[#e68eb9]"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Official GLAMOUR STUDIO Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-white/15 bg-[#120d17] p-0">
        <img
          src={STUDIO_IMAGES.glamourStudioBanner}
          alt="Glamour Studio — Be Bold, Be You, Be Glamorous"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* HERO */}
      <div
        className="flex min-h-[440px] items-center px-6 py-14"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(23,17,29,0.96) 10%, rgba(23,17,29,0.55)), url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1400')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-xl">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">
            LUXURY BEAUTY EXPERIENCE
          </div>
          <h1 className="mt-4 text-3xl leading-tight font-extrabold md:text-5xl">
            {hindiHero ? (
              <>
                अपनी <span className="text-[#e68eb9]">खूबसूरती</span> पहचानें।
                <br />
                अपना स्टाइल बनाएं।
              </>
            ) : (
              <>
                Discover Your <span className="text-[#e68eb9]">Beauty.</span>
                <br />
                Define Your Style.
              </>
            )}
          </h1>
          <p className="mt-4 text-sm text-[#c5b4c3]">
            {hindiHero
              ? 'Premium Hair, Skin, Makeup and Grooming Services — now with online booking.'
              : 'प्रीमियम Hair, Skin, Makeup और Grooming Services — अब ऑनलाइन बुकिंग के साथ।'}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToSection(bookingSectionRef)}
              className="rounded-full bg-gradient-to-r from-[#e68eb9] to-[#e5bd7c] px-5 py-2.5 text-xs font-bold text-[#211522] shadow-lg transition-transform hover:-translate-y-0.5"
            >
              {hindiHero ? 'अपॉइंटमेंट बुक करें' : 'BOOK APPOINTMENT'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection(servicesSectionRef)}
              className="rounded-full border border-[#e5bd7c] px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
            >
              EXPLORE SERVICES
            </button>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <section ref={aboutSectionRef} className="grid items-center gap-7 px-6 py-12 md:grid-cols-2">
        <div>
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">ABOUT OUR SALON</div>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">
            Beauty Begins With <span className="text-[#e68eb9]">You.</span>
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#c5b4c3]">
            GLAMOUR STUDIO में आपका स्वागत है। यहां आपको Hair Styling, Skin Care, Bridal Makeup और
            Grooming की शानदार सेवाएं मिलती हैं। हमारा लक्ष्य है हर ग्राहक को बेहतरीन अनुभव और
            आत्मविश्वास देना।
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {['✦ Expert Stylists', '✦ Premium Products', '✦ Hygienic Space', '✦ Personal Care'].map(
              (feat) => (
                <div
                  key={feat}
                  className="rounded-xl bg-[#251b2b] p-3 text-xs font-semibold text-[#e5bd7c]"
                >
                  {feat}
                </div>
              )
            )}
          </div>
          <button
            type="button"
            onClick={() => scrollToSection(bookingSectionRef)}
            className="mt-5 rounded-full bg-gradient-to-r from-[#e68eb9] to-[#e5bd7c] px-5 py-2.5 text-xs font-bold text-[#211522]"
          >
            Visit Our Salon
          </button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900"
          alt="Luxury salon interior"
          className="h-64 w-full rounded-2xl object-cover"
        />
      </section>

      {/* SERVICES */}
      <section ref={servicesSectionRef} className="px-6 py-12">
        <div className="mb-7 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">WHAT WE OFFER</div>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">
            Our <span className="text-[#e68eb9]">Services</span>
          </h2>
          <p className="mt-1 text-xs text-[#c5b4c3]">आपकी खूबसूरती के लिए पूरी देखभाल।</p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {SALON_SERVICES.map((srv) => (
            <div
              key={srv.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#251b2b] transition-transform hover:-translate-y-1 hover:border-[#e68eb9]"
            >
              <img src={srv.img} alt={srv.name} className="h-36 w-full object-cover" />
              <div className="flex flex-1 flex-col p-3.5">
                <h3 className="text-sm font-bold">{srv.name}</h3>
                <p className="mt-1 flex-1 text-[11px] text-[#c5b4c3]">
                  Professional salon service with premium care.
                </p>
                <div className="my-2 text-lg font-bold text-[#e5bd7c]">₹{srv.price}</div>
                <button
                  type="button"
                  onClick={() => selectService(srv.name)}
                  className="w-full rounded-full bg-gradient-to-r from-[#e68eb9] to-[#e5bd7c] py-2 text-xs font-bold text-[#211522]"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section ref={pricingSectionRef} className="px-6 py-12">
        <div className="mb-7 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">BEAUTY PACKAGES</div>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">
            Our <span className="text-[#e68eb9]">Pricing</span>
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { name: 'Basic Glow', price: '₹499', desc: 'Basic Facial + Hair Wash' },
            { name: 'Premium Style', price: '₹999', desc: 'Hair Spa + Styling + Cleanup' },
            {
              name: 'Bridal Package',
              price: '₹4999',
              desc: 'Bridal Makeup + Hair Styling Consultation',
            },
          ].map((pkg) => (
            <div
              key={pkg.name}
              className="rounded-2xl border border-white/10 bg-[#251b2b] p-5"
            >
              <h3 className="text-base font-bold">{pkg.name}</h3>
              <div className="my-2 text-2xl font-bold text-[#e5bd7c]">{pkg.price}</div>
              <p className="text-xs text-[#c5b4c3]">{pkg.desc}</p>
              <button
                type="button"
                onClick={() => choosePlan(pkg.name)}
                className="mt-4 w-full rounded-full bg-gradient-to-r from-[#e68eb9] to-[#e5bd7c] py-2 text-xs font-bold text-[#211522]"
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-[11px] text-[#c5b4c3]">*ये सभी कीमतें डेमो हैं।</p>
      </section>

      {/* TEAM */}
      <section ref={teamSectionRef} className="px-6 py-12">
        <div className="mb-7 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">MEET OUR EXPERTS</div>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">
            Our Beauty <span className="text-[#e68eb9]">Experts</span>
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: 'Senior Hair Stylist',
              sub: 'Hair Cut & Styling Expert',
              img: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=700',
            },
            {
              title: 'Makeup Artist',
              sub: 'Bridal & Party Makeup',
              img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=700',
            },
            {
              title: 'Skin Specialist',
              sub: 'Facial & Skin Care',
              img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700',
            },
          ].map((member) => (
            <div
              key={member.title}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#251b2b]"
            >
              <img src={member.img} alt={member.title} className="h-44 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-bold">{member.title}</h3>
                <p className="mt-1 text-xs text-[#c5b4c3]">{member.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section ref={gallerySectionRef} className="px-6 py-12">
        <div className="mb-7 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">OUR WORK</div>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">
            Beauty <span className="text-[#e68eb9]">Gallery</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {[
            'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700',
            'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=700',
            'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=700',
            'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700',
            'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=700',
            'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=700',
          ].map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt="Salon work showcase"
              className="h-40 w-full rounded-xl object-cover"
            />
          ))}
        </div>
      </section>

      {/* OFFERS */}
      <section ref={offersSectionRef} className="px-6 py-8">
        <div
          className="rounded-3xl p-8 text-center"
          style={{
            background: 'linear-gradient(120deg, #6d315a, #30203c, #7e573d)',
          }}
        >
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">
            LIMITED TIME OFFER
          </div>
          <h2 className="mt-2 text-2xl font-bold">Glow More, Spend Less!</h2>
          <p className="mt-1 text-xs text-[#e8d9e8]">
            अपने अगले Salon Visit पर विशेष पैकेज ऑफर का लाभ उठाएं।
          </p>
          <h3 className="mt-3 text-xl font-extrabold text-[#e5bd7c]">SPECIAL BEAUTY COMBO</h3>
          <p className="text-xs text-[#e8d9e8]">Facial + Hair Spa + Hair Styling</p>
          <button
            type="button"
            onClick={() => choosePlan('Special Beauty Combo')}
            className="mt-5 rounded-full bg-gradient-to-r from-[#e68eb9] to-[#e5bd7c] px-6 py-2.5 text-xs font-bold text-[#211522]"
          >
            BOOK YOUR OFFER
          </button>
        </div>
      </section>

      {/* BOOKING */}
      <section ref={bookingSectionRef} className="px-6 py-12">
        <div className="mb-7 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">RESERVE YOUR SLOT</div>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">
            Book An <span className="text-[#e68eb9]">Appointment</span>
          </h2>
          <p className="mt-1 text-xs text-[#c5b4c3]">अपनी पसंद की सर्विस चुनें और बुकिंग करें।</p>
        </div>

        <form
          onSubmit={handleBookingSubmit}
          className="mx-auto max-w-xl space-y-3 rounded-2xl border border-white/15 bg-[#251b2b] p-6"
        >
          <label className="block text-xs text-[#c5b4c3]">
            Your Name
            <input
              required
              maxLength={60}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="अपना नाम लिखें"
              className="mt-1 w-full rounded-lg border border-white/20 bg-[#17111d] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e68eb9]"
            />
          </label>

          <label className="block text-xs text-[#c5b4c3]">
            Mobile Number
            <input
              required
              type="tel"
              maxLength={10}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="10 digit mobile"
              className="mt-1 w-full rounded-lg border border-white/20 bg-[#17111d] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e68eb9]"
            />
          </label>

          <label className="block text-xs text-[#c5b4c3]">
            Select Service
            <select
              required
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="mt-1 w-full rounded-lg border border-white/20 bg-[#17111d] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e68eb9]"
            >
              <option value="">Choose Service</option>
              {SALON_SERVICES.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name} - ₹{s.price}
                </option>
              ))}
            </select>
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs text-[#c5b4c3]">
              Appointment Date
              <input
                required
                type="date"
                min={getTodayDate()}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="mt-1 w-full rounded-lg border border-white/20 bg-[#17111d] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e68eb9]"
              />
            </label>

            <label className="block text-xs text-[#c5b4c3]">
              Preferred Time
              <select
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="mt-1 w-full rounded-lg border border-white/20 bg-[#17111d] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e68eb9]"
              >
                {['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM', '07:00 PM'].map(
                  (tm) => (
                    <option key={tm}>{tm}</option>
                  )
                )}
              </select>
            </label>
          </div>

          <label className="block text-xs text-[#c5b4c3]">
            Message
            <textarea
              rows={2}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="अपनी जरूरत बताएं"
              className="mt-1 w-full rounded-lg border border-white/20 bg-[#17111d] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e68eb9]"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-r from-[#e68eb9] to-[#e5bd7c] py-3 text-xs font-bold text-[#211522]"
          >
            CONFIRM ON WHATSAPP
          </button>

          {bookingStatus && (
            <p className="text-center text-xs text-[#e5bd7c]">{bookingStatus}</p>
          )}
        </form>
      </section>

      {/* REVIEWS & FAQ */}
      <section ref={reviewsSectionRef} className="px-6 py-10">
        <div className="mb-6 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">CLIENT LOVE</div>
          <h2 className="mt-1 text-2xl font-bold">
            Customer <span className="text-[#e68eb9]">Reviews</span>
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            '"Amazing experience! Loved my new hairstyle."',
            '"Beautiful salon and professional service."',
            '"Best makeup experience. Highly recommended."',
          ].map((quote, idx) => (
            <div key={idx} className="rounded-2xl border border-white/10 bg-[#251b2b] p-5">
              <div className="text-base text-[#e5bd7c]">★★★★★</div>
              <p className="mt-2 text-xs text-[#c5b4c3]">{quote}</p>
              <b className="mt-2 block text-xs text-white">— Happy Customer</b>
            </div>
          ))}
        </div>

        <div className="mt-10 space-y-2.5">
          {[
            {
              q: 'क्या ऑनलाइन अपॉइंटमेंट बुक कर सकते हैं?',
              a: 'हां, Booking Form भरकर WhatsApp पर अपॉइंटमेंट रिक्वेस्ट भेज सकते हैं।',
            },
            {
              q: 'क्या Bridal Makeup उपलब्ध है?',
              a: 'हां, Bridal Makeup और Party Makeup की डेमो सेवाएं उपलब्ध हैं।',
            },
            {
              q: 'क्या पहले से स्लॉट बुक करना जरूरी है?',
              a: 'बेहतर अनुभव के लिए पहले से अपॉइंटमेंट लेना अच्छा रहेगा।',
            },
            {
              q: 'क्या कीमतें फाइनल हैं?',
              a: 'नहीं, यहां दी गई कीमतें डेमो हैं। वास्तविक कीमत Salon Owner से कन्फर्म करें।',
            },
          ].map((item) => (
            <details
              key={item.q}
              className="rounded-xl border border-white/10 bg-[#251b2b] p-4 text-xs"
            >
              <summary className="cursor-pointer font-bold">{item.q}</summary>
              <p className="pt-2 text-[#c5b4c3]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section ref={contactSectionRef} className="px-6 py-10">
        <div className="mb-6 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">GET IN TOUCH</div>
          <h2 className="mt-1 text-2xl font-bold">
            Contact <span className="text-[#e68eb9]">Us</span>
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-[#251b2b] p-5">
            <h3 className="text-sm font-bold">📍 Our Location</h3>
            <p className="mt-2 text-xs text-[#c5b4c3]">Kashipur, Uttarakhand, India</p>
          </div>
          <div className="rounded-2xl bg-[#251b2b] p-5">
            <h3 className="text-sm font-bold">📞 Phone / WhatsApp</h3>
            <p className="mt-2 text-xs text-[#c5b4c3]">+91 72596 38078</p>
            <button
              type="button"
              onClick={() =>
                onSubmitToBot(
                  'Hello GLAMOUR STUDIO! I would like to book a salon appointment.',
                  'Salon Guest',
                  'WhatsApp Chat Inquiry'
                )
              }
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#e68eb9] to-[#e5bd7c] px-4 py-1.5 text-xs font-bold text-[#211522]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Chat Now</span>
            </button>
          </div>
          <div className="rounded-2xl bg-[#251b2b] p-5">
            <h3 className="text-sm font-bold">🕒 Opening Hours</h3>
            <p className="mt-2 text-xs text-[#c5b4c3]">Monday – Sunday · 10 AM – 8 PM</p>
          </div>
        </div>
      </section>

      {/* ADMIN */}
      <section ref={adminSectionRef} className="px-6 py-10">
        <div className="mb-6 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">SALON MANAGEMENT</div>
          <h2 className="mt-1 text-2xl font-bold">
            Admin <span className="text-[#e68eb9]">Dashboard</span>
          </h2>
          <p className="mt-1 text-xs text-[#c5b4c3]">इस ब्राउज़र में सेव हुई डेमो बुकिंग देखें।</p>
        </div>

        <div className="mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#251b2b] p-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold">
              <Sparkles className="h-4 w-4 text-[#e5bd7c]" />
              <span>📊 Booking Management</span>
            </h3>
            <span className="text-xs font-semibold text-[#e5bd7c]">
              Total Bookings: {bookings.length}
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {bookings.length === 0 ? (
              <p className="text-xs text-[#c5b4c3]">No bookings available.</p>
            ) : (
              bookings.map((b, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3 text-xs"
                >
                  <div>
                    <b>
                      {idx + 1}. {b.name}
                    </b>
                    <div className="text-[#c5b4c3]">
                      {b.service} | {b.date} | {b.time}
                    </div>
                    <div className="text-[#c5b4c3]">
                      Mobile: {b.phone} · Message: {b.message || '-'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeBooking(idx)}
                    className="inline-flex items-center gap-1 rounded-full bg-rose-600/80 px-3 py-1.5 text-[11px] font-bold text-white"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Delete</span>
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportBookingsCSV}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e5bd7c] px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Bookings CSV</span>
            </button>
            {confirmClear ? (
              <button
                type="button"
                onClick={() => {
                  setBookings([]);
                  setConfirmClear(false);
                  notify('All bookings cleared');
                }}
                className="rounded-full bg-rose-600 px-4 py-2 text-xs font-bold text-white"
              >
                Confirm Clear All?
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="rounded-full border border-rose-400/60 px-4 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/10"
              >
                Clear All Bookings
              </button>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#100c14] px-6 py-8 text-center text-xs text-[#c5b4c3]">
        <div className="flex items-center justify-center gap-2 text-lg font-black text-[#e5bd7c]">
          <Scissors className="h-4 w-4 text-[#e68eb9]" />
          <span>GLAMOUR STUDIO</span>
        </div>
        <p className="mt-2">Your Beauty. Your Style. Your Confidence.</p>
        <p className="mt-3 text-[11px] text-white/60">
          Website Demo by Shivay Growth Studio · © 2026 GLAMOUR STUDIO
        </p>
      </footer>
    </div>
  );
}
