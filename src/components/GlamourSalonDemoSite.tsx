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
import studioInteriorImg from '../assets/images/mens_studio_interior_clean_1798101847026.jpg';
import haircutFadeImg from '../assets/images/mens_haircut_fade_1798101817386.jpg';
import beardGroomingImg from '../assets/images/mens_beard_grooming_1798101817218.jpg';
import hairSpaColorImg from '../assets/images/mens_hair_spa_color_1798101818625.jpg';
import groomStylingImg from '../assets/images/mens_groom_styling_1798101820181.jpg';
import dtanFacialImg from '../assets/images/mens_dtan_facial_clean_1798101846394.jpg';
import hairWashSpaImg from '../assets/images/mens_hair_wash_spa_1798101847719.jpg';
import masterBarberImg from '../assets/images/mens_master_barber_1798101851044.jpg';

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
    name: 'Haircut & Skin Fade',
    price: 249,
    img: haircutFadeImg,
  },
  {
    name: 'Beard Trim & Line-Up',
    price: 149,
    img: beardGroomingImg,
  },
  {
    name: 'Hair Spa & Wash',
    price: 599,
    img: hairWashSpaImg,
  },
  {
    name: "D-Tan & Men's Facial",
    price: 799,
    img: dtanFacialImg,
  },
  {
    name: 'Groom Wedding Package',
    price: 3999,
    img: groomStylingImg,
  },
  {
    name: 'Hair Colour & Highlights',
    price: 899,
    img: hairSpaColorImg,
  },
  {
    name: 'Party & Event Styling',
    price: 499,
    img: masterBarberImg,
  },
  {
    name: 'Relaxing Head Massage',
    price: 299,
    img: studioInteriorImg,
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
      'Hello The Look Hair Studio!',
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
    a.download = 'the-look-hair-studio-bookings.csv';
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
    <div ref={topRef} className="relative bg-[#111013] font-sans text-[#fff9ee]">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#e5bd7c] px-5 py-2 text-xs font-bold text-[#19140e] shadow-xl">
          <Check className="h-3.5 w-3.5" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-white/15 bg-[#111013]/95 px-5 py-3 backdrop-blur-md">
        <div className="leading-tight">
          <div className="text-lg font-black text-[#e5bd7c]">The Look Hair Studio</div>
          <small className="block text-[8px] tracking-[3px] text-white/90">
            FOR MEN ONLY • HAIR • BEARD
          </small>
        </div>

        <nav className="hidden items-center gap-3 md:flex">
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => scrollToSection(item.ref)}
              className="text-[11px] font-medium text-white transition-colors hover:text-[#e5bd7c]"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setHindiHero((prev) => !prev)}
            className="rounded-full bg-[#e5bd7c] px-3 py-1.5 text-xs font-bold text-[#19140e]"
          >
            {hindiHero ? 'HI' : 'हिंदी'}
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setHindiHero((prev) => !prev)}
            className="rounded-full bg-[#e5bd7c] px-3 py-1.5 text-xs font-bold text-[#19140e]"
          >
            {hindiHero ? 'HI' : 'हिंदी'}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-full bg-[#e5bd7c] p-2 text-[#19140e]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <div className="flex flex-col gap-2 border-b border-white/15 bg-[#1b181d] px-5 py-4 md:hidden">
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => scrollToSection(item.ref)}
              className="py-1 text-left text-xs font-semibold text-white hover:text-[#e5bd7c]"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Official The Look Hair Studio Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-white/15 bg-[#0e0c0f] p-0">
        <img
          src={STUDIO_IMAGES.glamourStudioBanner}
          alt="The Look Hair Studio — For Men Only — Sharp Cut, Bold Style, True Confidence"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* HERO */}
      <div
        className="flex min-h-[440px] items-center px-6 py-14"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(17,16,19,0.96) 15%, rgba(17,16,19,0.58)), url('${studioInteriorImg}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-xl">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">
            LUXURY MEN&apos;S GROOMING STUDIO
          </div>
          <h1 className="mt-4 text-3xl leading-tight font-extrabold md:text-5xl">
            {hindiHero ? (
              <>
                अपना <span className="text-[#e5bd7c]">परफेक्ट लुक</span> पाएं।
                <br />
                शार्प कट, बोल्ड स्टाइल।
              </>
            ) : (
              <>
                Sharp Cut. <span className="text-[#e5bd7c]">Bold Style.</span>
                <br />
                Exclusively For Men.
              </>
            )}
          </h1>
          <p className="mt-4 text-sm text-[#cec3b4]">
            {hindiHero
              ? "Premium Men's Haircuts, Beard Sculpting, Hair Spa & Groom Packages — now with online booking."
              : "प्रीमियम Men's Haircut, Beard Styling, Hair Spa, D-Tan Facial और Groom Packages — अब ऑनलाइन बुकिंग के साथ।"}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToSection(bookingSectionRef)}
              className="rounded-full bg-gradient-to-r from-[#e5bd7c] to-[#c89242] px-5 py-2.5 text-xs font-bold text-[#19140e] shadow-lg transition-transform hover:-translate-y-0.5"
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
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">ABOUT OUR STUDIO</div>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">
            Grooming Built For <span className="text-[#e5bd7c]">Modern Men.</span>
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#cec3b4]">
            The Look Hair Studio (Only For Men) में आपका स्वागत है। यहां आपको Precision Haircut,
            Skin Fade, Beard Sculpting, Hair Spa, D-Tan Facial और Wedding Grooming की शानदार सेवाएं
            मिलती हैं। हमारा लक्ष्य है हर ग्राहक को शार्प लुक और पूरा आत्मविश्वास देना।
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {['✦ Master Barbers', '✦ Premium Products', '✦ Hygienic Chairs', '✦ Men Only Studio'].map(
              (feat) => (
                <div
                  key={feat}
                  className="rounded-xl border border-white/10 bg-[#1c191f] p-3 text-xs font-semibold text-[#e5bd7c]"
                >
                  {feat}
                </div>
              )
            )}
          </div>
          <button
            type="button"
            onClick={() => scrollToSection(bookingSectionRef)}
            className="mt-5 rounded-full bg-gradient-to-r from-[#e5bd7c] to-[#c89242] px-5 py-2.5 text-xs font-bold text-[#19140e]"
          >
            Book Your Chair
          </button>
        </div>
        <img
          src={studioInteriorImg}
          alt="The Look Hair Studio luxury men's salon interior"
          loading="lazy"
          decoding="async"
          className="h-64 w-full rounded-2xl object-cover"
        />
      </section>

      {/* SERVICES */}
      <section ref={servicesSectionRef} className="px-6 py-12">
        <div className="mb-7 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">MEN&apos;S SERVICES</div>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">
            Our <span className="text-[#e5bd7c]">Services</span>
          </h2>
          <p className="mt-1 text-xs text-[#cec3b4]">सिर्फ पुरुषों के लिए प्रीमियम हेयर और ग्रूमिंग सेवाएं।</p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {SALON_SERVICES.map((srv) => (
            <div
              key={srv.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1c191f] transition-transform hover:-translate-y-1 hover:border-[#e5bd7c]"
            >
              <img
                src={srv.img}
                alt={srv.name}
                loading="lazy"
                decoding="async"
                className="h-36 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-3.5">
                <h3 className="text-sm font-bold">{srv.name}</h3>
                <p className="mt-1 flex-1 text-[11px] text-[#cec3b4]">
                  Professional men&apos;s grooming with precision finish.
                </p>
                <div className="my-2 text-lg font-bold text-[#e5bd7c]">₹{srv.price}</div>
                <button
                  type="button"
                  onClick={() => selectService(srv.name)}
                  className="w-full rounded-full bg-gradient-to-r from-[#e5bd7c] to-[#c89242] py-2 text-xs font-bold text-[#19140e]"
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
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">GROOMING PACKAGES</div>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">
            Our <span className="text-[#e5bd7c]">Pricing</span>
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { name: 'Sharp Look Combo', price: '₹349', desc: 'Haircut + Beard Trim + Hair Wash' },
            { name: 'Signature Grooming', price: '₹899', desc: 'Fade Cut + Beard Sculpt + Hair Spa + Head Massage' },
            {
              name: 'Wedding Groom Package',
              price: '₹3999',
              desc: 'Pre-Wedding D-Tan, Facial, Haircut, Beard & Event Styling',
            },
          ].map((pkg) => (
            <div
              key={pkg.name}
              className="rounded-2xl border border-white/10 bg-[#1c191f] p-5"
            >
              <h3 className="text-base font-bold">{pkg.name}</h3>
              <div className="my-2 text-2xl font-bold text-[#e5bd7c]">{pkg.price}</div>
              <p className="text-xs text-[#cec3b4]">{pkg.desc}</p>
              <button
                type="button"
                onClick={() => choosePlan(pkg.name)}
                className="mt-4 w-full rounded-full bg-gradient-to-r from-[#e5bd7c] to-[#c89242] py-2 text-xs font-bold text-[#19140e]"
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-[11px] text-[#cec3b4]">*ये सभी कीमतें डेमो हैं।</p>
      </section>

      {/* TEAM */}
      <section ref={teamSectionRef} className="px-6 py-12">
        <div className="mb-7 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">MEET OUR EXPERTS</div>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">
            Our Master <span className="text-[#e5bd7c]">Stylists</span>
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: 'Master Hair Stylist',
              sub: 'Skin Fade & Modern Cut Expert',
              img: masterBarberImg,
            },
            {
              title: 'Beard Sculpting Artist',
              sub: 'Hot Towel Shave & Razor Line-Up',
              img: beardGroomingImg,
            },
            {
              title: 'Hair & Skin Specialist',
              sub: 'Hair Spa, Colour & D-Tan Facial',
              img: dtanFacialImg,
            },
          ].map((member) => (
            <div
              key={member.title}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#1c191f]"
            >
              <img
                src={member.img}
                alt={member.title}
                loading="lazy"
                decoding="async"
                className="h-44 w-full object-cover object-top"
              />
              <div className="p-4">
                <h3 className="text-sm font-bold">{member.title}</h3>
                <p className="mt-1 text-xs text-[#cec3b4]">{member.sub}</p>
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
            Style <span className="text-[#e5bd7c]">Gallery</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {[
            { src: haircutFadeImg, alt: 'Precision skin fade haircut for men' },
            { src: beardGroomingImg, alt: 'Luxury beard trim and razor line-up' },
            { src: hairSpaColorImg, alt: "Men's blow-dry styling and hair colour" },
            { src: groomStylingImg, alt: 'Indian wedding groom hair and beard styling' },
            { src: hairWashSpaImg, alt: "Relaxing men's hair wash and scalp spa" },
            { src: studioInteriorImg, alt: 'Dark and gold luxury barber studio interior' },
          ].map((item, idx) => (
            <img
              key={idx}
              src={item.src}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              className="h-40 w-full rounded-xl object-cover"
            />
          ))}
        </div>
      </section>

      {/* OFFERS */}
      <section ref={offersSectionRef} className="px-6 py-8">
        <div
          className="rounded-3xl border border-[#e5bd7c]/30 p-8 text-center"
          style={{
            background: 'linear-gradient(120deg, #2a2117, #171519, #4a351c)',
          }}
        >
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">
            LIMITED TIME OFFER
          </div>
          <h2 className="mt-2 text-2xl font-bold">Look Sharp, Spend Smart!</h2>
          <p className="mt-1 text-xs text-[#e6dccb]">
            अपने अगले Studio Visit पर Men&apos;s Special Combo ऑफर का लाभ उठाएं।
          </p>
          <h3 className="mt-3 text-xl font-extrabold text-[#e5bd7c]">
            SPECIAL MEN&apos;S GROOMING COMBO
          </h3>
          <p className="text-xs text-[#e6dccb]">Haircut + Beard Sculpt + D-Tan + Hair Spa</p>
          <button
            type="button"
            onClick={() => choosePlan("Special Men's Grooming Combo")}
            className="mt-5 rounded-full bg-gradient-to-r from-[#e5bd7c] to-[#c89242] px-6 py-2.5 text-xs font-bold text-[#19140e]"
          >
            BOOK YOUR OFFER
          </button>
        </div>
      </section>

      {/* BOOKING */}
      <section ref={bookingSectionRef} className="px-6 py-12">
        <div className="mb-7 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">RESERVE YOUR CHAIR</div>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">
            Book An <span className="text-[#e5bd7c]">Appointment</span>
          </h2>
          <p className="mt-1 text-xs text-[#cec3b4]">अपनी पसंद की सर्विस चुनें और बुकिंग करें।</p>
        </div>

        <form
          onSubmit={handleBookingSubmit}
          className="mx-auto max-w-xl space-y-3 rounded-2xl border border-white/15 bg-[#1c191f] p-6"
        >
          <label className="block text-xs text-[#cec3b4]">
            Your Name
            <input
              required
              maxLength={60}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="अपना नाम लिखें"
              className="mt-1 w-full rounded-lg border border-white/20 bg-[#111013] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e5bd7c]"
            />
          </label>

          <label className="block text-xs text-[#cec3b4]">
            Mobile Number
            <input
              required
              type="tel"
              maxLength={10}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="10 digit mobile"
              className="mt-1 w-full rounded-lg border border-white/20 bg-[#111013] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e5bd7c]"
            />
          </label>

          <label className="block text-xs text-[#cec3b4]">
            Select Service
            <select
              required
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="mt-1 w-full rounded-lg border border-white/20 bg-[#111013] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e5bd7c]"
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
            <label className="block text-xs text-[#cec3b4]">
              Appointment Date
              <input
                required
                type="date"
                min={getTodayDate()}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="mt-1 w-full rounded-lg border border-white/20 bg-[#111013] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e5bd7c]"
              />
            </label>

            <label className="block text-xs text-[#cec3b4]">
              Preferred Time
              <select
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="mt-1 w-full rounded-lg border border-white/20 bg-[#111013] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e5bd7c]"
              >
                {['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM', '07:00 PM'].map(
                  (tm) => (
                    <option key={tm}>{tm}</option>
                  )
                )}
              </select>
            </label>
          </div>

          <label className="block text-xs text-[#cec3b4]">
            Message
            <textarea
              rows={2}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="अपनी जरूरत बताएं"
              className="mt-1 w-full rounded-lg border border-white/20 bg-[#111013] px-3 py-2.5 text-xs text-white outline-none focus:border-[#e5bd7c]"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-r from-[#e5bd7c] to-[#c89242] py-3 text-xs font-bold text-[#19140e]"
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
            Customer <span className="text-[#e5bd7c]">Reviews</span>
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            '"Best skin fade and beard line-up in town!"',
            '"Clean studio, premium vibe and skilled barbers."',
            '"Booked my groom package here — loved the sharp finish."',
          ].map((quote, idx) => (
            <div key={idx} className="rounded-2xl border border-white/10 bg-[#1c191f] p-5">
              <div className="text-base text-[#e5bd7c]">★★★★★</div>
              <p className="mt-2 text-xs text-[#cec3b4]">{quote}</p>
              <b className="mt-2 block text-xs text-white">— Happy Client</b>
            </div>
          ))}
        </div>

        <div className="mt-10 space-y-2.5">
          {[
            {
              q: 'क्या यह सैलून सिर्फ पुरुषों (Men Only) के लिए है?',
              a: 'जी हाँ, The Look Hair Studio पूरी तरह से Only For Men हेयर और ग्रूमिंग स्टूडियो है।',
            },
            {
              q: 'क्या Groom Wedding Package उपलब्ध है?',
              a: 'हाँ, शादी के लिए Pre-Wedding D-Tan, Facial, Haircut, Beard Sculpting और Styling पैकेज उपलब्ध है।',
            },
            {
              q: 'क्या पहले से स्लॉट बुक करना जरूरी है?',
              a: 'वीकेंड और शाम के समय बिना इंतजार के सर्विस के लिए पहले से ऑनलाइन अपॉइंटमेंट बुक करना बेहतर रहेगा।',
            },
            {
              q: 'क्या कीमतें फाइनल हैं?',
              a: 'नहीं, यहां दी गई कीमतें डेमो हैं। वास्तविक कीमत Studio Owner से कन्फर्म करें।',
            },
          ].map((item) => (
            <details
              key={item.q}
              className="rounded-xl border border-white/10 bg-[#1c191f] p-4 text-xs"
            >
              <summary className="cursor-pointer font-bold">{item.q}</summary>
              <p className="pt-2 text-[#cec3b4]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section ref={contactSectionRef} className="px-6 py-10">
        <div className="mb-6 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">GET IN TOUCH</div>
          <h2 className="mt-1 text-2xl font-bold">
            Contact <span className="text-[#e5bd7c]">Us</span>
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#1c191f] p-5">
            <h3 className="text-sm font-bold">📍 Our Location</h3>
            <p className="mt-2 text-xs text-[#cec3b4]">Kashipur, Uttarakhand, India</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#1c191f] p-5">
            <h3 className="text-sm font-bold">📞 Phone / WhatsApp</h3>
            <p className="mt-2 text-xs text-[#cec3b4]">+91 72596 38078</p>
            <button
              type="button"
              onClick={() =>
                onSubmitToBot(
                  'Hello The Look Hair Studio! I would like to book a men\'s haircut / grooming appointment.',
                  'Studio Guest',
                  'WhatsApp Chat Inquiry'
                )
              }
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#e5bd7c] to-[#c89242] px-4 py-1.5 text-xs font-bold text-[#19140e]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Chat Now</span>
            </button>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#1c191f] p-5">
            <h3 className="text-sm font-bold">🕒 Opening Hours</h3>
            <p className="mt-2 text-xs text-[#cec3b4]">Monday – Sunday · 10 AM – 8 PM</p>
          </div>
        </div>
      </section>

      {/* ADMIN */}
      <section ref={adminSectionRef} className="px-6 py-10">
        <div className="mb-6 text-center">
          <div className="text-[11px] font-bold tracking-[3px] text-[#e5bd7c]">STUDIO MANAGEMENT</div>
          <h2 className="mt-1 text-2xl font-bold">
            Admin <span className="text-[#e5bd7c]">Dashboard</span>
          </h2>
          <p className="mt-1 text-xs text-[#cec3b4]">इस ब्राउज़र में सेव हुई डेमो बुकिंग देखें।</p>
        </div>

        <div className="mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#1c191f] p-6">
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
              <p className="text-xs text-[#cec3b4]">No bookings available.</p>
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
                    <div className="text-[#cec3b4]">
                      {b.service} | {b.date} | {b.time}
                    </div>
                    <div className="text-[#cec3b4]">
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
      <footer className="bg-[#0b0a0d] px-6 py-8 text-center text-xs text-[#cec3b4]">
        <div className="flex items-center justify-center gap-2 text-lg font-black text-[#e5bd7c]">
          <Scissors className="h-4 w-4 text-[#e5bd7c]" />
          <span>The Look Hair Studio</span>
        </div>
        <p className="mt-2">For Men Only · Sharp Cut. Bold Style. True Confidence.</p>
        <p className="mt-3 text-[11px] text-white/60">
          Website Demo by Shivay Growth Studio · © 2026 The Look Hair Studio
        </p>
      </footer>
    </div>
  );
}
