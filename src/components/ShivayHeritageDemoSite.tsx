import { FormEvent, useState } from 'react';
import {
  Award,
  Camera,
  CheckCircle2,
  Clock,
  Coffee,
  Flame,
  Globe,
  MapPin,
  Megaphone,
  MessageCircle,
  Send,
  Soup,
  Star,
  TrendingUp,
  UtensilsCrossed,
  Video,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface ShivayHeritageDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

const MENU_ITEMS = [
  {
    id: 'thali',
    title: 'Royal Indian Thali',
    desc: 'पारंपरिक भारतीय भोजन का शानदार अनुभव।',
    descEn: 'An authentic royal Indian dining platter.',
    tag: 'Signature Heritage',
    img: STUDIO_IMAGES.restaurant,
    icon: UtensilsCrossed,
  },
  {
    id: 'curry',
    title: 'Special Curry',
    desc: 'मसालों और भारतीय जायके से प्रेरित।',
    descEn: 'Slow-simmered traditional aromatic curry.',
    tag: 'Chef Special',
    img: STUDIO_IMAGES.restaurant,
    icon: Soup,
  },
  {
    id: 'paneer',
    title: 'Paneer Special',
    desc: 'भारतीय रसोई की लोकप्रिय पसंद।',
    descEn: 'Rich cottage cheese delicacy with heritage spices.',
    tag: 'Family Favourite',
    img: STUDIO_IMAGES.restaurant,
    icon: Flame,
  },
  {
    id: 'snacks',
    title: 'Traditional Snacks',
    desc: 'चाय के साथ कुछ खास और स्वादिष्ट।',
    descEn: 'Crispy evening delights paired with masala chai.',
    tag: 'Tea Time',
    img: STUDIO_IMAGES.retail,
    icon: Coffee,
  },
  {
    id: 'dal',
    title: 'Dal Special',
    desc: 'पारंपरिक स्वाद से प्रेरित खास डिश।',
    descEn: 'Slow-cooked creamy lentils tempered with desi ghee.',
    tag: '1964 Classic',
    img: STUDIO_IMAGES.restaurant,
    icon: Soup,
  },
  {
    id: 'breads',
    title: 'Fresh Breads',
    desc: 'भारतीय भोजन के साथ परोसी जाने वाली ब्रेड।',
    descEn: 'Tandoor-baked crisp rotis & buttered naans.',
    tag: 'Tandoor Fresh',
    img: STUDIO_IMAGES.retail,
    icon: Award,
  },
];

const MARKETING_CARDS = [
  {
    icon: Video,
    title: 'Instagram Reels',
    desc: 'Food videos, kitchen moments और local storytelling के जरिए नए दर्शकों तक पहुंच।',
  },
  {
    icon: Megaphone,
    title: 'Facebook & Instagram Ads',
    desc: 'Kashipur और आसपास के क्षेत्र के लिए targeted local advertising campaigns।',
  },
  {
    icon: MapPin,
    title: 'Google Business Profile',
    desc: 'Google Search और Maps पर बिजनेस की ऑनलाइन पहचान को बेहतर बनाना।',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Marketing',
    desc: 'Offers, enquiries और customer communication के लिए WhatsApp integration।',
  },
  {
    icon: Globe,
    title: 'Business Website',
    desc: 'एक आधुनिक वेबसाइट जिसमें menu, gallery, contact और brand story मौजूद हो।',
  },
  {
    icon: TrendingUp,
    title: 'Brand Growth',
    desc: 'Content planning, promotional campaigns और digital brand positioning।',
  },
];

export function ShivayHeritageDemoSite({
  onSubmitToBot,
}: ShivayHeritageDemoSiteProps) {
  const [lang, setLang] = useState<'hi' | 'en'>('hi');
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [storyImgErr, setStoryImgErr] = useState(false);

  const [guestName, setGuestName] = useState('');
  const [guestsCount, setGuestsCount] = useState('4');
  const [selectedDish, setSelectedDish] = useState('Royal Indian Thali');
  const [bookingNote, setBookingNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  const isHi = lang === 'hi';

  function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = guestName.trim();
    if (!cleanName) {
      setFormError(
        isHi ? 'कृपया अपना नाम दर्ज करें।' : 'Please enter your name.'
      );
      return;
    }
    setFormError('');
    const formatted = `नमस्ते Shivay Since 1964! टेबल / हेरिटेज डाइनिंग बुकिंग अनुरोध:\nनाम: ${cleanName}\nमेहमान: ${guestsCount} Guests\nपसंदीदा व्यंजन: ${selectedDish}\nनोट: ${
      bookingNote.trim() || 'Family Dining'
    }\nस्थान: Kashipur, Uttarakhand`;

    setSubmittedMsg(formatted);
    onSubmitToBot(
      formatted,
      cleanName,
      `${guestsCount} Guests · ${selectedDish}`
    );
  }

  return (
    <div className="bg-[#fff8e9] text-[#211715]">
      {/* Announcement Topbar */}
      <div className="bg-[#210b0a] px-3 py-2 text-center text-[10px] font-semibold tracking-widest text-[#f1d89b]">
        HERITAGE • TRADITION • TASTE &nbsp;|&nbsp; KASHIPUR, UTTARAKHAND
      </div>

      {/* Sticky Maroon Header */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 bg-[#35100f]/95 px-4 py-3 text-white shadow-md backdrop-blur-xs">
        <div>
          <p className="font-display text-lg font-extrabold tracking-widest text-[#c9a45c]">
            SHIVAY
          </p>
          <p className="text-[9px] tracking-[0.25em] text-[#fff8e9]">SINCE 1964</p>
        </div>

        <nav className="hidden items-center gap-3.5 text-[11px] font-medium text-white/90 sm:flex">
          <a href="#sh-story" className="hover:text-[#c9a45c]">
            {isHi ? 'हमारी कहानी' : 'Our Story'}
          </a>
          <a href="#sh-menu" className="hover:text-[#c9a45c]">
            {isHi ? 'मेन्यू' : 'Menu'}
          </a>
          <a href="#sh-gallery" className="hover:text-[#c9a45c]">
            {isHi ? 'गैलरी' : 'Gallery'}
          </a>
          <a href="#sh-contact" className="hover:text-[#c9a45c]">
            {isHi ? 'संपर्क' : 'Contact'}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
            className="border border-[#c9a45c] px-2.5 py-1 text-[11px] font-bold text-[#c9a45c] transition-colors hover:bg-[#c9a45c] hover:text-[#35100f]"
          >
            {isHi ? 'EN' : 'HI'}
          </button>
          <a
            href="#sh-contact"
            className="bg-[#c9a45c] px-3 py-1.5 text-[11px] font-bold text-[#35100f] transition-colors hover:bg-[#f1d89b]"
          >
            {isHi ? 'संपर्क' : 'Contact'}
          </a>
        </div>
      </header>

      {/* Official Shivay Since 1964 Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#c9a45c]/30 bg-[#0d0706] p-0">
        <img
          src={STUDIO_IMAGES.shivayHeritageBanner}
          alt="Shivay Since 1964 Heritage Restaurant Emblem"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#190706] px-5 py-12 text-white sm:py-16">
        {!heroImgErr ? (
          <img
            src={STUDIO_IMAGES.restaurant}
            alt="Shivay Since 1964 Heritage Restaurant Kashipur"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgErr(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#190706]/95 via-[#190706]/75 to-[#35100f]/45"
        />

        <div className="relative z-10 max-w-xl">
          <p className="text-[11px] font-semibold tracking-[0.25em] text-[#f1d89b]">
            A LEGACY OF TASTE • 1964–2026
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
            {isHi ? (
              <>
                हर स्वाद में <span className="text-[#c9a45c]">एक विरासत</span>
              </>
            ) : (
              <>
                A Legacy in <span className="text-[#c9a45c]">Every Bite</span>
              </>
            )}
          </h1>
          <p className="mt-3 text-xs leading-relaxed text-[#eee] sm:text-sm">
            {isHi
              ? '1964 से भरोसे और स्वाद की विरासत — अब डिजिटल दुनिया में। परंपरा की गर्माहट और आधुनिक अंदाज़ का एक खास अनुभव।'
              : 'A timeless legacy of authentic Indian taste and warm hospitality from Kashipur since 1964 — now crafted for the digital era.'}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href="#sh-menu"
              className="bg-[#c9a45c] px-4 py-2 text-xs font-bold text-[#35100f] transition-colors hover:bg-[#f1d89b]"
            >
              {isHi ? 'हमारा मेन्यू देखें' : 'Explore Menu'}
            </a>
            <a
              href="#sh-story"
              className="border border-[#c9a45c] px-4 py-2 text-xs font-bold text-[#c9a45c] transition-colors hover:bg-[#c9a45c] hover:text-[#35100f]"
            >
              {isHi ? 'हमारी कहानी' : 'Our Story'}
            </a>
          </div>
          <p className="mt-5 text-[11px] tracking-widest text-[#f1d89b]">
            TRADITION IN EVERY BITE
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section id="sh-story" className="px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
          <div className="relative sm:col-span-5">
            {!storyImgErr ? (
              <img
                src={STUDIO_IMAGES.heroAgency}
                alt="Heritage hospitality and craft"
                referrerPolicy="no-referrer"
                onError={() => setStoryImgErr(true)}
                className="h-56 w-full rounded object-cover shadow-md sm:h-64"
              />
            ) : (
              <div className="grid h-56 place-items-center rounded bg-gradient-to-br from-[#35100f] to-[#551b19] text-[#c9a45c] shadow-md">
                <UtensilsCrossed className="h-12 w-12" aria-hidden="true" />
              </div>
            )}
            <div className="absolute right-2 bottom-2 bg-[#c9a45c] px-3 py-2 text-center text-[#35100f] shadow">
              <strong className="block font-display text-lg font-extrabold leading-none tabular-nums">
                1964
              </strong>
              <span className="text-[9px] font-bold tracking-wider">THE LEGACY</span>
            </div>
          </div>

          <div className="sm:col-span-7">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#a77c32]">
              OUR HERITAGE • OUR PRIDE
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#35100f]">
              {isHi
                ? 'एक कहानी, जो स्वाद से शुरू होती है'
                : 'A Story That Begins With Flavour'}
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#786b5e]">
              {isHi
                ? 'Shivay Since 1964 एक Heritage Restaurant का कॉन्सेप्ट है, जो भारतीय खाने की परंपरा, अपनापन और स्वाद को एक साथ पेश करता है।'
                : 'Shivay Since 1964 represents a heritage dining experience celebrating traditional Indian cuisine, warm hospitality, and modern convenience.'}
            </p>
            <a
              href="#sh-memories"
              className="mt-4 inline-block bg-[#c9a45c] px-4 py-2 text-xs font-bold text-[#35100f] hover:bg-[#f1d89b]"
            >
              {isHi ? 'यादों का सफर देखें' : 'View Timeline'}
            </a>
          </div>
        </div>
      </section>

      {/* Timeline 1964 - 2026 */}
      <section id="sh-memories" className="bg-[#fffdf8] px-4 py-9 sm:px-6">
        <div className="text-center">
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#a77c32]">
            THE JOURNEY
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#35100f]">
            हमारी कहानी (1964–2026)
          </h2>
          <p className="mt-1 text-xs text-[#786b5e]">
            एक Heritage Concept की तीन पीढ़ियों का डिजिटल सफर
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              year: '1964',
              title: 'परंपरा की शुरुआत',
              desc: 'एक विरासत की कल्पना और पारंपरिक भारतीय स्वाद का प्रतीकात्मक आरंभ।',
            },
            {
              year: '1990s',
              title: 'यादों का दौर',
              desc: 'परिवार, दोस्तों और खाने के साथ जुड़ी पुरानी यादों का प्रतिनिधित्व।',
            },
            {
              year: '2026',
              title: 'नई डिजिटल पहचान',
              desc: 'वेबसाइट, सोशल मीडिया और डिजिटल मार्केटिंग के साथ आधुनिक पहचान।',
            },
          ].map((item) => (
            <div
              key={item.year}
              className="border border-[#e6d8bd] bg-[#fffdf8] p-4 text-center"
            >
              <strong className="font-display text-2xl font-bold text-[#a77c32] tabular-nums">
                {item.year}
              </strong>
              <h3 className="mt-1.5 font-display text-sm font-bold text-[#35100f]">
                {item.title}
              </h3>
              <p className="mt-1 text-[11px] leading-relaxed text-[#786b5e]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Royal Menu */}
      <section id="sh-menu" className="bg-[#f1e8d7] px-4 py-10 sm:px-6">
        <div className="text-center">
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#a77c32]">
            OUR SPECIALITIES
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#35100f]">
            स्वाद का शाही अंदाज़
          </h2>
          <p className="mt-1 text-xs text-[#786b5e]">
            हमारे Demo Menu के कुछ खास व्यंजन — किसी भी डिश से टेबल या ऑर्डर बुक करें
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
          {MENU_ITEMS.map((dish) => {
            const Icon = dish.icon;
            return (
              <article
                key={dish.id}
                className="flex flex-col justify-between overflow-hidden rounded bg-white shadow-sm"
              >
                <div>
                  <div className="relative h-28 overflow-hidden bg-gradient-to-br from-[#35100f] to-[#551b19]">
                    <img
                      src={dish.img}
                      alt={dish.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover opacity-50"
                    />
                    <div className="absolute inset-0 flex items-center justify-between p-3 text-white">
                      <span className="bg-[#210b0a]/80 px-2 py-0.5 text-[10px] font-bold text-[#f1d89b]">
                        {dish.tag}
                      </span>
                      <Icon className="h-5 w-5 text-[#f1d89b]" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-3.5">
                    <h3 className="font-display text-base font-bold text-[#35100f]">
                      {dish.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#786b5e]">
                      {isHi ? dish.desc : dish.descEn}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#f3ead8] px-3.5 py-2.5">
                  <span className="text-[11px] font-bold text-[#a77c32]">
                    Heritage Menu
                  </span>
                  <a
                    href="#sh-contact"
                    onClick={() => setSelectedDish(dish.title)}
                    className="bg-[#35100f] px-2.5 py-1 text-[10px] font-bold text-[#f1d89b] transition-colors hover:bg-[#551b19]"
                  >
                    {isHi ? 'बुक करें' : 'Reserve'}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Gallery */}
      <section id="sh-gallery" className="px-4 py-9 sm:px-6">
        <div className="text-center">
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#a77c32]">
            MEMORIES &amp; MOMENTS
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#35100f]">
            यादों की गैलरी
          </h2>
          <p className="mt-1 text-xs text-[#786b5e]">
            परंपरा, भोजन और मेहमाननवाजी की झलक
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { src: STUDIO_IMAGES.restaurant, label: 'Heritage Dining Hall' },
            { src: STUDIO_IMAGES.retail, label: 'Traditional Thali Craft' },
            { src: STUDIO_IMAGES.heroAgency, label: 'Hospitality Since 1964' },
            { src: STUDIO_IMAGES.restaurant, label: 'Family Celebrations' },
          ].map((g) => (
            <div
              key={g.label}
              className="group relative h-28 overflow-hidden rounded bg-[#35100f]"
            >
              <img
                src={g.src}
                alt={g.label}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-gradient-to-t from-black/80 to-transparent p-2 text-[10px] font-semibold text-white">
                <Camera className="h-3 w-3 text-[#c9a45c]" aria-hidden="true" />
                <span className="truncate">{g.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Invitation Offer Strip */}
      <div className="bg-gradient-to-r from-[#290c0b] to-[#64211b] px-4 py-8 text-center text-white">
        <p className="text-[10px] font-bold tracking-[0.25em] text-[#c9a45c]">
          A SPECIAL INVITATION
        </p>
        <h2 className="mt-1.5 font-display text-2xl font-bold text-[#c9a45c]">
          हर मुलाकात बने एक यादगार पल
        </h2>
        <p className="mx-auto mt-2 max-w-md text-xs text-[#f3e9d8]">
          अपने परिवार और दोस्तों के साथ भारतीय खाने की परंपरा का अनुभव कीजिए।
        </p>
        <a
          href="#sh-contact"
          className="mt-4 inline-block bg-[#c9a45c] px-5 py-2 text-xs font-bold text-[#35100f] hover:bg-[#f1d89b]"
        >
          हमसे संपर्क करें
        </a>
      </div>

      {/* Digital Experience Cards */}
      <section className="px-4 py-9 sm:px-6">
        <div className="text-center">
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#a77c32]">
            THE DIGITAL EXPERIENCE
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-[#35100f]">
            विरासत से डिजिटल दुनिया तक
          </h2>
          <p className="mt-1 text-xs text-[#786b5e]">
            Shivay Growth Studio द्वारा तैयार Digital Marketing Demo
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {MARKETING_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="border-b-2 border-[#c9a45c] bg-white p-4 shadow-2xs"
              >
                <Icon className="h-5 w-5 text-[#a77c32]" aria-hidden="true" />
                <h3 className="mt-2 font-display text-sm font-bold text-[#35100f]">
                  {card.title}
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-[#786b5e]">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Guest Reviews */}
      <section className="bg-[#fffdf8] px-4 py-8 sm:px-6">
        <div className="text-center">
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#a77c32]">
            GUEST EXPERIENCES
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-[#35100f]">
            मेहमानों की पसंद
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              quote: '“यहाँ का माहौल और पारंपरिक अंदाज़ बहुत शानदार है।”',
              author: 'Demo Customer 01',
            },
            {
              quote: '“परिवार के साथ भोजन का अच्छा अनुभव।”',
              author: 'Demo Customer 02',
            },
            {
              quote: '“भारतीय भोजन और मेहमाननवाजी का सुंदर कॉन्सेप्ट।”',
              author: 'Demo Customer 03',
            },
          ].map((rev) => (
            <div key={rev.author} className="border border-[#eadfc9] bg-white p-4">
              <div className="flex gap-0.5 text-[#c18c2e]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-2 text-xs text-[#786b5e]">{rev.quote}</p>
              <p className="mt-2 text-[11px] font-bold text-[#35100f]">
                {rev.author}
              </p>
              <span className="text-[10px] text-[#9b7a48]">काल्पनिक समीक्षा</span>
            </div>
          ))}
        </div>
      </section>

      {/* Contact & Interactive Dining Enquiry */}
      <section id="sh-contact" className="bg-[#f1e8d7] px-4 py-9 sm:px-6">
        <div className="text-center">
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#a77c32]">
            GET IN TOUCH
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#35100f]">
            आइए, मिलते हैं!
          </h2>
          <p className="mt-1 text-xs text-[#786b5e]">
            आपका स्वागत है – Kashipur, Uttarakhand
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="bg-white p-4 shadow-2xs">
            <h3 className="font-display text-base font-bold text-[#35100f]">
              Shivay Since 1964
            </h3>
            <div className="mt-3 space-y-2 text-xs text-[#211715]">
              <p className="flex items-center gap-2 border-b border-[#eee] pb-2">
                <MapPin className="h-3.5 w-3.5 text-[#a77c32]" aria-hidden="true" />
                <span>Location: Kashipur, Uttarakhand</span>
              </p>
              <p className="flex items-center gap-2 border-b border-[#eee] pb-2">
                <Clock className="h-3.5 w-3.5 text-[#a77c32]" aria-hidden="true" />
                <span>Category: Heritage Restaurant &amp; Dhaba</span>
              </p>
            </div>
            <p className="mt-3 text-[11px] text-[#786b5e]">
              वास्तविक फोन नंबर, समय और पता व्यवसाय की पुष्टि के बाद जोड़े जाएंगे।
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Restaurants+in+Kashipur+Uttarakhand"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block bg-[#c9a45c] px-4 py-2 text-xs font-bold text-[#35100f] hover:bg-[#f1d89b]"
            >
              Google Maps पर देखें →
            </a>
          </div>

          <form
            onSubmit={handleBookingSubmit}
            noValidate
            className="space-y-2.5 bg-white p-4 text-xs shadow-2xs"
          >
            <h3 className="font-display text-base font-bold text-[#35100f]">
              टेबल / डाइनिंग बुकिंग
            </h3>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="आपका नाम *"
              className="w-full border border-[#e6d8bd] px-3 py-2 focus:border-[#a77c32] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={guestsCount}
                onChange={(e) => setGuestsCount(e.target.value)}
                aria-label="Number of guests"
                className="border border-[#e6d8bd] bg-white px-2.5 py-2 focus:border-[#a77c32] focus:outline-none"
              >
                <option value="2">2 Guests</option>
                <option value="4">4 Guests</option>
                <option value="6">6 Guests</option>
                <option value="10+">10+ Family Group</option>
              </select>
              <select
                value={selectedDish}
                onChange={(e) => setSelectedDish(e.target.value)}
                aria-label="Preferred menu dish"
                className="border border-[#e6d8bd] bg-white px-2.5 py-2 focus:border-[#a77c32] focus:outline-none"
              >
                {MENU_ITEMS.map((m) => (
                  <option key={m.id} value={m.title}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={bookingNote}
              onChange={(e) => setBookingNote(e.target.value)}
              placeholder="समय या विशेष अवसर (जैसे Family Dinner)"
              className="w-full border border-[#e6d8bd] px-3 py-2 focus:border-[#a77c32] focus:outline-none"
            />

            {formError && (
              <p
                role="alert"
                className="border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs text-rose-700"
              >
                {formError}
              </p>
            )}

            {submittedMsg && (
              <div className="border border-emerald-200 bg-emerald-50 p-2.5 text-emerald-900">
                <div className="flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="h-4 w-4 text-[#128c4b]" aria-hidden="true" />
                  <span>बुकिंग अनुरोध WhatsApp बॉट में भेज दिया गया!</span>
                </div>
                <a
                  href={buildWhatsAppUrl(submittedMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block font-bold text-[#35100f] underline"
                >
                  असली WhatsApp पर भेजें →
                </a>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 bg-[#35100f] py-2.5 font-bold text-[#f1d89b] transition-colors hover:bg-[#551b19]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp पर टेबल बुक करें</span>
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#210b0a] px-4 py-6 text-center text-[11px] text-[#d3c5b6]">
        <p className="font-display text-base font-bold text-[#c9a45c]">
          SHIVAY SINCE 1964
        </p>
        <p className="mt-1">1964 से भरोसे और स्वाद की विरासत — अब डिजिटल दुनिया में।</p>
        <p className="mt-2">
          © 2026 Shivay Since 1964 · Designed &amp; Developed by{' '}
          <span className="text-[#c9a45c]">Shivay Growth Studio</span>
        </p>
      </footer>
    </div>
  );
}
