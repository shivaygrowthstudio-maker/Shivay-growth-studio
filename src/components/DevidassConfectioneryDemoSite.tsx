import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Download,
  Lock,
  LogOut,
  Menu,
  MessageCircle,
  Minus,
  Moon,
  Plus,
  ShoppingCart,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { STUDIO_IMAGES } from '../data/demos';

interface DevidassConfectioneryDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'shop'
  | 'gallery'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'admin';

type LangCode = 'en' | 'hi' | 'hinglish';
type ProductCategory = 'All' | 'Cakes' | 'Pastries' | 'Cookies' | 'Bakery';

interface BakeryProduct {
  id: number;
  name: string;
  cat: Exclude<ProductCategory, 'All'>;
  price: number;
  img: string;
  desc: string;
}

interface CartItem {
  id: number;
  qty: number;
}

interface BakeryOrderRecord {
  type: string;
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
  details?: string;
  message?: string;
  total?: number;
  created: string;
}

const PRODUCTS: BakeryProduct[] = [
  {
    id: 1,
    name: 'Chocolate Cake',
    cat: 'Cakes',
    price: 550,
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500',
    desc: 'Rich chocolate cake',
  },
  {
    id: 2,
    name: 'Vanilla Cake',
    cat: 'Cakes',
    price: 450,
    img: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500',
    desc: 'Classic vanilla delight',
  },
  {
    id: 3,
    name: 'Strawberry Pastry',
    cat: 'Pastries',
    price: 80,
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500',
    desc: 'Fresh creamy pastry',
  },
  {
    id: 4,
    name: 'Cupcakes',
    cat: 'Pastries',
    price: 60,
    img: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500',
    desc: 'Delicious little treats',
  },
  {
    id: 5,
    name: 'Cookies',
    cat: 'Cookies',
    price: 120,
    img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500',
    desc: 'Crunchy sweet cookies',
  },
  {
    id: 6,
    name: 'Fresh Bread',
    cat: 'Bakery',
    price: 50,
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
    desc: 'Fresh bakery bread',
  },
  {
    id: 7,
    name: 'Donuts',
    cat: 'Pastries',
    price: 70,
    img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500',
    desc: 'Soft glazed donuts',
  },
  {
    id: 8,
    name: 'Photo Cake',
    cat: 'Cakes',
    price: 650,
    img: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=500',
    desc: 'Custom photo cake',
  },
];

const TRANSLATIONS: Record<
  LangCode,
  {
    home: string;
    about: string;
    services: string;
    shop: string;
    gallery: string;
    contact: string;
    heroBadge: string;
    heroTitle: string;
    heroDesc: string;
    explore: string;
    contactUs: string;
    specialTitle: string;
    specialDesc: string;
    promiseTitle: string;
    promiseDesc: string;
    readMore: string;
    customTitle: string;
    customDesc: string;
    sendEnquiry: string;
    aboutTitle: string;
    aboutSub: string;
    aboutText: string;
    serviceTitle: string;
    shopTitle: string;
    galleryTitle: string;
    contactTitle: string;
    namePlaceholder: string;
  }
> = {
  en: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    shop: 'Shop',
    gallery: 'Gallery',
    contact: 'Contact',
    heroBadge: 'BAKED WITH LOVE • SERVED WITH JOY',
    heroTitle: 'Freshly Baked Happiness, Every Day.',
    heroDesc:
      'Delicious cakes, delightful pastries and sweet memories made fresh for every celebration.',
    explore: 'Explore Products →',
    contactUs: 'Contact Us',
    specialTitle: 'Something Sweet for Everyone',
    specialDesc: 'Discover our delicious bakery collection.',
    promiseTitle: 'Every Bite Tells a Sweet Story.',
    promiseDesc:
      'We believe every celebration deserves something special. Our bakery brings together delicious flavours, beautiful designs and the joy of sharing.',
    readMore: 'Discover Our Story →',
    customTitle: 'Make Your Celebration Special',
    customDesc: "Tell us your dream cake design and we'll help you place an enquiry.",
    sendEnquiry: 'Send Order Enquiry via WhatsApp',
    aboutTitle: 'Our Story, Baked with Love.',
    aboutSub: 'More Than Just a Bakery',
    aboutText:
      'Devidass Confectionery & Bakers is built around the simple joy of delicious baked treats. From everyday snacks to special occasion cakes, our goal is to make every moment sweeter.',
    serviceTitle: 'Our Bakery Services',
    shopTitle: 'Shop Our Favourites',
    galleryTitle: 'A Gallery of Sweet Moments',
    contactTitle: "Let's Make Something Sweet!",
    namePlaceholder: 'Your Name',
  },
  hi: {
    home: 'होम',
    about: 'हमारे बारे में',
    services: 'सेवाएँ',
    shop: 'प्रोडक्ट',
    gallery: 'गैलरी',
    contact: 'संपर्क',
    heroBadge: 'प्यार से बेक किया • खुशी से परोसा',
    heroTitle: 'हर दिन ताज़गी और मिठास का आनंद।',
    heroDesc: 'हर उत्सव के लिए स्वादिष्ट केक, पेस्ट्री और मीठी यादें।',
    explore: 'प्रोडक्ट देखें →',
    contactUs: 'संपर्क करें',
    specialTitle: 'हर किसी के लिए कुछ मीठा',
    specialDesc: 'हमारे स्वादिष्ट बेकरी कलेक्शन को देखें।',
    promiseTitle: 'हर बाइट में मिठास की कहानी।',
    promiseDesc:
      'हमारा मानना है कि हर उत्सव खास होना चाहिए। स्वाद, सुंदर डिजाइन और खुशियाँ हमारा उद्देश्य हैं।',
    readMore: 'हमारी कहानी जानें →',
    customTitle: 'अपने उत्सव को खास बनाएं',
    customDesc: 'अपने पसंदीदा केक का डिजाइन बताएं और ऑर्डर पूछताछ करें।',
    sendEnquiry: 'WhatsApp पर ऑर्डर पूछताछ भेजें',
    aboutTitle: 'प्यार से बनी हमारी कहानी।',
    aboutSub: 'सिर्फ एक बेकरी से बढ़कर',
    aboutText:
      'Devidass Confectionery & Bakers स्वादिष्ट बेकरी उत्पादों की खुशी के लिए बनाया गया है। रोज़मर्रा के स्नैक्स से लेकर खास केक तक, हमारा लक्ष्य हर पल को मीठा बनाना है।',
    serviceTitle: 'हमारी बेकरी सेवाएँ',
    shopTitle: 'हमारे पसंदीदा प्रोडक्ट',
    galleryTitle: 'मीठे पलों की गैलरी',
    contactTitle: 'कुछ मीठा बनाते हैं!',
    namePlaceholder: 'आपका नाम',
  },
  hinglish: {
    home: 'Home',
    about: 'Hamare Baare Mein',
    services: 'Services',
    shop: 'Products',
    gallery: 'Gallery',
    contact: 'Contact',
    heroBadge: 'PYAAR SE BAKED • KHUSHI SE SERVED',
    heroTitle: 'Har Din Freshness Aur Happiness.',
    heroDesc: 'Delicious cakes, tasty pastries aur har celebration ke liye sweet memories.',
    explore: 'Products Dekhein →',
    contactUs: 'Contact Karein',
    specialTitle: 'Har Kisi Ke Liye Kuch Sweet',
    specialDesc: 'Hamari delicious bakery collection explore karein.',
    promiseTitle: 'Har Bite Mein Sweet Story.',
    promiseDesc:
      'Hamare liye har celebration special hai. Delicious flavours aur beautiful designs ke saath har moment ko sweet banayein.',
    readMore: 'Hamari Story Jaanein →',
    customTitle: 'Apni Celebration Special Banayein',
    customDesc: 'Apne dream cake ka design batayein aur enquiry bhejein.',
    sendEnquiry: 'WhatsApp Par Enquiry Bhejein',
    aboutTitle: 'Pyaar Se Bani Hamari Story.',
    aboutSub: 'Sirf Ek Bakery Se Badhkar',
    aboutText:
      'Devidass Confectionery & Bakers delicious baked treats ki khushi ke liye bana hai. Everyday snacks se lekar special cakes tak, hum har moment ko sweeter banate hain.',
    serviceTitle: 'Hamari Bakery Services',
    shopTitle: 'Hamare Favourite Products',
    galleryTitle: 'Sweet Moments Gallery',
    contactTitle: 'Kuch Sweet Banate Hain!',
    namePlaceholder: 'Aapka Naam',
  },
};

export function DevidassConfectioneryDemoSite({
  onSubmitToBot,
}: DevidassConfectioneryDemoSiteProps) {
  const [page, setPage] = useState<PageId>('home');
  const [lang, setLang] = useState<LangCode>(() => {
    try {
      const saved = localStorage.getItem('devidass_lang') as LangCode | null;
      return saved && ['en', 'hi', 'hinglish'].includes(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('devidass_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory>('All');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('devidass_cart') || '[]');
    } catch {
      return [];
    }
  });
  const [orders, setOrders] = useState<BakeryOrderRecord[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('devidass_orders') || '[]');
    } catch {
      return [];
    }
  });
  const [adminLogged, setAdminLogged] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('devidass_admin') === 'yes';
    } catch {
      return false;
    }
  });
  const [adminPin, setAdminPin] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Forms
  const [customForm, setCustomForm] = useState({
    name: '',
    phone: '',
    type: '',
    date: '',
    details: '',
  });
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    phone: '',
    note: '',
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    try {
      localStorage.setItem('devidass_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('devidass_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('devidass_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('devidass_orders', JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  function showToast(msg: string) {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  }

  function addToCart(id: number) {
    setCart((prev) => {
      const existing = prev.find((x) => x.id === id);
      if (existing) {
        return prev.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { id, qty: 1 }];
    });
    showToast('Added to cart!');
  }

  function changeQty(id: number, delta: number) {
    setCart((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  }

  function removeItem(id: number) {
    setCart((prev) => prev.filter((x) => x.id !== id));
  }

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cart.reduce((acc, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return acc + (product ? product.price * item.qty : 0);
  }, 0);

  const visibleProducts =
    categoryFilter === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.cat === categoryFilter);

  function saveOrderRecord(order: Omit<BakeryOrderRecord, 'created'>) {
    const record: BakeryOrderRecord = {
      ...order,
      created: new Date().toLocaleString('en-IN'),
    };
    setOrders((prev) => [...prev, record]);
  }

  function handleCheckout() {
    if (cart.length === 0) {
      showToast('Your cart is empty!');
      return;
    }
    const name = checkoutForm.name.trim();
    const phone = checkoutForm.phone.trim();
    const note = checkoutForm.note.trim();
    if (!name || !phone) {
      showToast('Please enter your name and phone.');
      return;
    }

    const lines = cart.map((x) => {
      const p = PRODUCTS.find((y) => y.id === x.id);
      return p ? `${p.name} x ${x.qty} = Rs.${p.price * x.qty}` : '';
    });

    const formatted = [
      'Hello Devidass Bakery!',
      `Order from: ${name}`,
      `Phone: ${phone}`,
      ...lines,
      `Total: Rs.${cartTotal}`,
      `Notes: ${note || 'Standard order'}`,
    ].join('\n');

    saveOrderRecord({
      type: 'Cart Order',
      name,
      phone,
      details: lines.join(', '),
      total: cartTotal,
    });

    setCart([]);
    setCheckoutForm({ name: '', phone: '', note: '' });
    setCartOpen(false);
    showToast('WhatsApp order message prepared!');
    onSubmitToBot(formatted, name, `Cart Order (${cartCount} items · ₹${cartTotal})`);
  }

  function handleCustomOrderSubmit(e: FormEvent) {
    e.preventDefault();
    if (!customForm.name.trim() || !customForm.phone.trim() || !customForm.type) {
      showToast('Please fill required details.');
      return;
    }

    saveOrderRecord({
      type: 'Custom Cake Enquiry',
      name: customForm.name.trim(),
      phone: customForm.phone.trim(),
      date: customForm.date || 'Not specified',
      details: `${customForm.type}${customForm.details ? ` · ${customForm.details}` : ''}`,
    });

    const formatted = [
      'Hello Devidass Bakery! Custom order enquiry:',
      `Name: ${customForm.name.trim()}`,
      `Phone: ${customForm.phone.trim()}`,
      `Product: ${customForm.type}`,
      `Date: ${customForm.date || 'Not specified'}`,
      `Details: ${customForm.details || 'Not specified'}`,
    ].join('\n');

    onSubmitToBot(formatted, customForm.name.trim(), customForm.type);
    setCustomForm({ name: '', phone: '', type: '', date: '', details: '' });
    showToast('Enquiry prepared on WhatsApp!');
  }

  function handleContactSubmit(e: FormEvent) {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.phone.trim() || !contactForm.message.trim()) {
      showToast('Please enter name, phone and message.');
      return;
    }

    saveOrderRecord({
      type: 'Contact Enquiry',
      name: contactForm.name.trim(),
      phone: contactForm.phone.trim(),
      email: contactForm.email.trim(),
      message: contactForm.message.trim(),
    });

    const formatted = [
      'Hello Devidass!',
      `Name: ${contactForm.name.trim()}`,
      `Phone: ${contactForm.phone.trim()}`,
      contactForm.email ? `Email: ${contactForm.email.trim()}` : null,
      `Message: ${contactForm.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    onSubmitToBot(formatted, contactForm.name.trim(), 'Bakery Contact Enquiry');
    setContactForm({ name: '', phone: '', email: '', message: '' });
    showToast('Contact enquiry sent!');
  }

  function loginAdmin() {
    if (adminPin === '1234') {
      setAdminLogged(true);
      try {
        sessionStorage.setItem('devidass_admin', 'yes');
      } catch {
        // ignore
      }
      setAdminPin('');
      showToast('Admin login successful');
    } else {
      showToast('Incorrect PIN (Use 1234)');
    }
  }

  function logoutAdmin() {
    setAdminLogged(false);
    try {
      sessionStorage.removeItem('devidass_admin');
    } catch {
      // ignore
    }
  }

  function exportOrders() {
    if (!orders.length) {
      showToast('No orders to export.');
      return;
    }
    const keys = [...new Set(orders.flatMap((o) => Object.keys(o)))];
    const csv = [
      keys.join(','),
      ...orders.map((o) =>
        keys
          .map(
            (k) =>
              `"${String((o as unknown as Record<string, unknown>)[k] ?? '').replace(/"/g, '""')}"`
          )
          .join(',')
      ),
    ].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'devidass-orders.csv';
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Orders CSV exported!');
  }

  // Theme tokens
  const bgStyle = darkMode ? 'bg-[#1c1210] text-[#fff4e8]' : 'bg-[#fff8ed] text-[#321b15]';
  const surfaceStyle = darkMode ? 'bg-[#2b1c17] border-[#49342a]' : 'bg-white border-[#eadccc]';
  const mutedStyle = darkMode ? 'text-[#c7ad9c]' : 'text-[#806c60]';
  const inputStyle = darkMode
    ? 'bg-[#1c1210] border-[#49342a] text-[#fff4e8] placeholder:text-[#a68d7d]'
    : 'bg-[#fff8ed] border-[#eadccc] text-[#321b15] placeholder:text-[#806c60]';

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'about', label: t.about },
    { id: 'services', label: t.services },
    { id: 'shop', label: t.shop },
    { id: 'gallery', label: t.gallery },
    { id: 'contact', label: t.contact },
  ];

  return (
    <div className={`relative min-h-[680px] font-sans transition-colors duration-200 ${bgStyle}`}>
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#321b15] px-5 py-2.5 text-xs font-semibold text-white shadow-xl">
          <Check className="h-3.5 w-3.5 text-[#d7a65b]" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Navbar */}
      <header className={`sticky top-0 z-30 border-b ${surfaceStyle}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => setPage('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#321b15] font-display text-lg font-bold text-[#d7a65b] shadow-sm">
              D
            </div>
            <div>
              <div className="font-display text-base font-bold leading-tight">DEVIDASS</div>
              <div className={`text-[9px] font-bold tracking-[2px] ${mutedStyle}`}>
                CONFECTIONERY & BAKERS
              </div>
            </div>
          </button>

          <nav className="hidden items-center gap-4 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPage(item.id)}
                className={`text-xs font-bold whitespace-nowrap transition-colors hover:text-[#d7a65b] ${
                  page === item.id ? 'text-[#d7a65b]' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <select
              aria-label="Select Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as LangCode)}
              className={`rounded-lg border px-2 py-1.5 text-xs font-bold outline-none ${inputStyle}`}
            >
              <option value="en">EN</option>
              <option value="hi">हिंदी</option>
              <option value="hinglish">Hinglish</option>
            </select>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle cocoa theme"
              className={`grid h-9 w-9 place-items-center rounded-full border ${surfaceStyle}`}
            >
              {darkMode ? (
                <Sun className="h-4 w-4 text-[#d7a65b]" />
              ) : (
                <Moon className="h-4 w-4 text-[#321b15]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open Cart"
              className="relative grid h-9 w-9 place-items-center rounded-full bg-[#321b15] text-white"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-[#d7a65b] text-[10px] font-extrabold text-[#28170f]">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-1.5 md:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className={`flex flex-col gap-2 border-t px-4 py-3 md:hidden ${surfaceStyle}`}>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPage(item.id);
                  setMobileOpen(false);
                }}
                className={`py-1.5 text-left text-xs font-bold ${
                  page === item.id ? 'text-[#d7a65b]' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        {/* HOME PAGE */}
        {page === 'home' && (
          <div>
            {/* Official Storefront Photo: Devidass Confectionery & Bakers */}
            <div className="relative m-0 w-full overflow-hidden border-b border-[#d7a65b]/30 p-0">
              <img
                src={STUDIO_IMAGES.devidassStorefront}
                alt="Devidass Confectionery & Bakers — Bake the world a better place storefront"
                loading="lazy"
                decoding="async"
                className="m-0 block h-auto w-full max-w-full p-0"
              />
            </div>

            {/* Hero */}
            <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-2 md:py-14">
              <div>
                <span className="inline-block rounded-full bg-[#d7a65b]/20 px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#d7a65b]">
                  {t.heroBadge}
                </span>
                <h1 className="mt-4 font-display text-3xl leading-tight font-bold md:text-5xl">
                  {t.heroTitle}
                </h1>
                <p className={`mt-4 text-sm leading-relaxed ${mutedStyle}`}>{t.heroDesc}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setPage('shop')}
                    className="rounded-full bg-[#d7a65b] px-5 py-2.5 text-xs font-extrabold text-[#28170f] transition-transform hover:-translate-y-0.5"
                  >
                    {t.explore}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPage('contact')}
                    className="rounded-full border border-[#d7a65b] px-5 py-2.5 text-xs font-bold transition-colors hover:bg-[#d7a65b]/10"
                  >
                    {t.contactUs}
                  </button>
                </div>
                <div className="mt-7 flex gap-6">
                  <div>
                    <div className="text-xl font-bold text-[#d7a65b]">100%</div>
                    <div className={`text-[11px] ${mutedStyle}`}>Love & Freshness</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-[#d7a65b]">Fresh</div>
                    <div className={`text-[11px] ${mutedStyle}`}>Daily Baked</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-[#d7a65b]">Custom</div>
                    <div className={`text-[11px] ${mutedStyle}`}>Cake Designs</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000"
                  alt="Beautiful chocolate celebration cake"
                  className="h-72 w-full rounded-[28px] object-cover shadow-xl md:h-96"
                />
                <div className={`absolute -bottom-3 -left-2 rounded-2xl border p-3.5 shadow-lg ${surfaceStyle}`}>
                  <div className="text-base text-[#d7a65b]">★★★★★</div>
                  <b className="text-xs">Made for your special moments</b>
                </div>
              </div>
            </section>

            {/* Specialities */}
            <section className={`border-y py-12 ${surfaceStyle}`}>
              <div className="mx-auto max-w-6xl px-5 text-center">
                <span className="inline-block rounded-full bg-[#d7a65b]/20 px-3 py-1 text-[10px] font-extrabold text-[#d7a65b]">
                  OUR SPECIALITIES
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold md:text-3xl">
                  {t.specialTitle}
                </h2>
                <p className={`mt-2 text-xs ${mutedStyle}`}>{t.specialDesc}</p>
                <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
                  {[
                    {
                      title: 'Celebration Cakes',
                      img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500',
                    },
                    {
                      title: 'Pastries',
                      img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500',
                    },
                    {
                      title: 'Cookies',
                      img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500',
                    },
                    {
                      title: 'Fresh Bakery',
                      img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
                    },
                  ].map((spec) => (
                    <button
                      key={spec.title}
                      type="button"
                      onClick={() => setPage('shop')}
                      className={`overflow-hidden rounded-2xl border p-2.5 text-center transition-transform hover:-translate-y-1 ${surfaceStyle}`}
                    >
                      <img
                        src={spec.img}
                        alt={spec.title}
                        className="h-32 w-full rounded-xl object-cover"
                      />
                      <h3 className="mt-2.5 text-xs font-bold">{spec.title}</h3>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Our Promise */}
            <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-2">
              <img
                src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=900"
                alt="Bakery chef preparing desserts"
                className="h-64 w-full rounded-3xl object-cover"
              />
              <div>
                <span className="inline-block rounded-full bg-[#d7a65b]/20 px-3 py-1 text-[10px] font-extrabold text-[#d7a65b]">
                  OUR PROMISE
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold md:text-3xl">
                  {t.promiseTitle}
                </h2>
                <p className={`mt-3 text-xs leading-relaxed ${mutedStyle}`}>{t.promiseDesc}</p>
                <button
                  type="button"
                  onClick={() => setPage('about')}
                  className="mt-5 rounded-full bg-[#d7a65b] px-5 py-2.5 text-xs font-extrabold text-[#28170f]"
                >
                  {t.readMore}
                </button>
              </div>
            </section>

            {/* Custom Orders Enquiry */}
            <section className={`border-y py-12 ${surfaceStyle}`}>
              <div className="mx-auto max-w-4xl px-5">
                <div className="text-center">
                  <span className="inline-block rounded-full bg-[#d7a65b]/20 px-3 py-1 text-[10px] font-extrabold text-[#d7a65b]">
                    CUSTOM ORDERS
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold md:text-3xl">
                    {t.customTitle}
                  </h2>
                  <p className={`mt-2 text-xs ${mutedStyle}`}>{t.customDesc}</p>
                </div>
                <form
                  onSubmit={handleCustomOrderSubmit}
                  className={`mx-auto mt-7 grid max-w-xl gap-3.5 rounded-2xl border p-5 md:grid-cols-2 ${surfaceStyle}`}
                >
                  <input
                    required
                    value={customForm.name}
                    onChange={(e) => setCustomForm({ ...customForm, name: e.target.value })}
                    placeholder={t.namePlaceholder}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs outline-none focus:border-[#d7a65b] ${inputStyle}`}
                  />
                  <input
                    required
                    type="tel"
                    value={customForm.phone}
                    onChange={(e) => setCustomForm({ ...customForm, phone: e.target.value })}
                    placeholder="Mobile Number"
                    className={`rounded-xl border px-3.5 py-2.5 text-xs outline-none focus:border-[#d7a65b] ${inputStyle}`}
                  />
                  <select
                    required
                    value={customForm.type}
                    onChange={(e) => setCustomForm({ ...customForm, type: e.target.value })}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs outline-none focus:border-[#d7a65b] ${inputStyle}`}
                  >
                    <option value="">Select Product</option>
                    <option>Birthday Cake</option>
                    <option>Wedding Cake</option>
                    <option>Photo Cake</option>
                    <option>Pastry</option>
                    <option>Other</option>
                  </select>
                  <input
                    type="date"
                    aria-label="Required date"
                    value={customForm.date}
                    onChange={(e) => setCustomForm({ ...customForm, date: e.target.value })}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs outline-none focus:border-[#d7a65b] ${inputStyle}`}
                  />
                  <textarea
                    rows={3}
                    value={customForm.details}
                    onChange={(e) => setCustomForm({ ...customForm, details: e.target.value })}
                    placeholder="Cake flavour, weight, design or other details"
                    className={`rounded-xl border px-3.5 py-2.5 text-xs outline-none focus:border-[#d7a65b] md:col-span-2 ${inputStyle}`}
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#d7a65b] px-5 py-3 text-xs font-extrabold text-[#28170f] md:col-span-2"
                  >
                    {t.sendEnquiry}
                  </button>
                </form>
              </div>
            </section>

            {/* Bakery Tips & Stories Blog */}
            <section className="mx-auto max-w-6xl px-5 py-12">
              <div className="text-center">
                <span className="inline-block rounded-full bg-[#d7a65b]/20 px-3 py-1 text-[10px] font-extrabold text-[#d7a65b]">
                  SWEET STORIES
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold md:text-3xl">
                  Bakery Tips & Stories
                </h2>
              </div>
              <div className="mt-7 grid gap-5 md:grid-cols-3">
                {[
                  {
                    title: 'How to Choose the Perfect Birthday Cake',
                    desc: 'Explore cake flavours, sizes and designs for your celebration.',
                    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
                  },
                  {
                    title: '5 Sweet Treats for Every Celebration',
                    desc: 'Make your parties memorable with delicious bakery favourites.',
                    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600',
                  },
                  {
                    title: 'Why Fresh Bakery Products Matter',
                    desc: 'Learn what makes fresh baked products special.',
                    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600',
                  },
                ].map((post) => (
                  <article key={post.title} className={`overflow-hidden rounded-2xl border ${surfaceStyle}`}>
                    <img src={post.img} alt={post.title} className="h-40 w-full object-cover" />
                    <div className="p-4">
                      <h3 className="font-display text-base font-bold">{post.title}</h3>
                      <p className={`mt-1.5 text-xs ${mutedStyle}`}>{post.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ABOUT */}
        {page === 'about' && (
          <section className="mx-auto max-w-5xl px-5 py-12">
            <span className="inline-block rounded-full bg-[#d7a65b]/20 px-3 py-1 text-[10px] font-extrabold text-[#d7a65b]">
              ABOUT DEVIDASS
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">{t.aboutTitle}</h1>
            <div className="mt-8 grid items-center gap-8 md:grid-cols-2">
              <img
                src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=900"
                alt="Bakery products"
                className="h-72 w-full rounded-3xl object-cover"
              />
              <div>
                <h2 className="font-display text-2xl font-bold">{t.aboutSub}</h2>
                <p className={`mt-3 text-xs leading-relaxed ${mutedStyle}`}>{t.aboutText}</p>
                <h3 className="mt-4 text-sm font-bold">Our Mission</h3>
                <p className={`mt-1 text-xs ${mutedStyle}`}>
                  To make every celebration memorable with delightful bakery products and friendly
                  service.
                </p>
                <h3 className="mt-4 text-sm font-bold">Our Values</h3>
                <p className={`mt-1 text-xs ${mutedStyle}`}>
                  Freshness • Quality • Creativity • Customer Happiness
                </p>
              </div>
            </div>
          </section>
        )}

        {/* SERVICES */}
        {page === 'services' && (
          <section className="mx-auto max-w-6xl px-5 py-12">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#d7a65b]/20 px-3 py-1 text-[10px] font-extrabold text-[#d7a65b]">
                WHAT WE OFFER
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">{t.serviceTitle}</h1>
              <p className={`mt-2 text-xs ${mutedStyle}`}>
                Fresh treats for everyday happiness and unforgettable occasions.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {[
                {
                  icon: '🎂',
                  title: 'Custom Cakes',
                  desc: 'Personalised birthday, anniversary and celebration cakes.',
                },
                {
                  icon: '🧁',
                  title: 'Pastries & Cupcakes',
                  desc: 'Delightful treats for your everyday sweet cravings.',
                },
                {
                  icon: '🍪',
                  title: 'Cookies & Biscuits',
                  desc: 'Crunchy, tasty snacks for every occasion.',
                },
                {
                  icon: '🍞',
                  title: 'Fresh Bakery',
                  desc: 'Fresh bakery essentials and baked favourites.',
                },
                {
                  icon: '💍',
                  title: 'Wedding Orders',
                  desc: 'Special cake enquiries for weddings and events.',
                },
                {
                  icon: '🎁',
                  title: 'Party Orders',
                  desc: 'Bulk sweet treats for parties and celebrations.',
                },
              ].map((srv) => (
                <div key={srv.title} className={`rounded-2xl border p-5 ${surfaceStyle}`}>
                  <div className="text-3xl">{srv.icon}</div>
                  <h3 className="mt-3 font-display text-lg font-bold">{srv.title}</h3>
                  <p className={`mt-2 text-xs ${mutedStyle}`}>{srv.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SHOP */}
        {page === 'shop' && (
          <section className="mx-auto max-w-6xl px-5 py-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-[#d7a65b]/20 px-3 py-1 text-[10px] font-extrabold text-[#d7a65b]">
                  OUR COLLECTION
                </span>
                <h1 className="mt-2 font-display text-3xl font-bold">{t.shopTitle}</h1>
                <p className={`mt-1 text-xs ${mutedStyle}`}>
                  Select your favourites and send your order on WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#d7a65b] px-4 py-2.5 text-xs font-extrabold text-[#28170f]"
              >
                <ShoppingCart className="h-3.5 w-3.5" />
                <span>View Cart ({cartCount})</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {(['All', 'Cakes', 'Pastries', 'Cookies', 'Bakery'] as ProductCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                      categoryFilter === cat
                        ? 'border-[#d7a65b] bg-[#d7a65b] text-[#28170f]'
                        : 'border-[#d7a65b] hover:bg-[#d7a65b]/15'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {visibleProducts.map((p) => (
                <article
                  key={p.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border ${surfaceStyle}`}
                >
                  <img src={p.img} alt={p.name} className="h-36 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-3.5">
                    <span className="w-fit rounded-full bg-[#d7a65b]/20 px-2.5 py-0.5 text-[10px] font-extrabold text-[#d7a65b]">
                      {p.cat}
                    </span>
                    <h3 className="mt-2 text-sm font-bold">{p.name}</h3>
                    <p className={`mt-1 flex-1 text-[11px] ${mutedStyle}`}>{p.desc}</p>
                    <div className="mt-3 flex items-center justify-between gap-1">
                      <b className="text-sm font-extrabold">₹{p.price}</b>
                      <button
                        type="button"
                        onClick={() => addToCart(p.id)}
                        className="rounded-full bg-[#d7a65b] px-3 py-1.5 text-[11px] font-extrabold text-[#28170f]"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* GALLERY */}
        {page === 'gallery' && (
          <section className="mx-auto max-w-6xl px-5 py-12">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#d7a65b]/20 px-3 py-1 text-[10px] font-extrabold text-[#d7a65b]">
                OUR CREATIONS
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold">{t.galleryTitle}</h1>
              <p className={`mt-2 text-xs ${mutedStyle}`}>
                Explore our bakery inspiration and delicious creations.
              </p>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3">
              {[
                {
                  src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700',
                  alt: 'Chocolate cake',
                },
                {
                  src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700',
                  alt: 'Dessert',
                },
                {
                  src: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=700',
                  alt: 'Cookies',
                },
                {
                  src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700',
                  alt: 'Bread',
                },
                {
                  src: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=700',
                  alt: 'Bakery',
                },
                {
                  src: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=700',
                  alt: 'Fresh baked food',
                },
              ].map((img) => (
                <img
                  key={img.alt}
                  src={img.src}
                  alt={img.alt}
                  className="h-44 w-full rounded-2xl object-cover shadow-md md:h-56"
                />
              ))}
            </div>
          </section>
        )}

        {/* CONTACT */}
        {page === 'contact' && (
          <section className="mx-auto max-w-5xl px-5 py-12">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#d7a65b]/20 px-3 py-1 text-[10px] font-extrabold text-[#d7a65b]">
                GET IN TOUCH
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold">{t.contactTitle}</h1>
              <p className={`mt-2 text-xs ${mutedStyle}`}>
                Have a question or a custom cake idea? Contact us.
              </p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className={`rounded-2xl border p-6 ${surfaceStyle}`}>
                <h2 className="font-display text-xl font-bold">Contact Information</h2>
                <p className={`mt-4 text-xs ${mutedStyle}`}>📱 WhatsApp: +91 92596 38078</p>
                <p className={`mt-3 text-xs ${mutedStyle}`}>📍 Kashipur, Uttarakhand, India</p>
                <p className={`mt-3 text-xs ${mutedStyle}`}>🎂 Custom Cake & Bakery Enquiries</p>
                <button
                  type="button"
                  onClick={() =>
                    onSubmitToBot(
                      'Hello Devidass Confectionery & Bakers! I want to enquire about bakery orders.',
                      'Guest Customer',
                      'Direct WhatsApp Chat'
                    )
                  }
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d7a65b] px-5 py-2.5 text-xs font-extrabold text-[#28170f]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </button>
              </div>
              <form
                onSubmit={handleContactSubmit}
                className={`space-y-3 rounded-2xl border p-6 ${surfaceStyle}`}
              >
                <h2 className="font-display text-xl font-bold">Send an Enquiry</h2>
                <input
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder={t.namePlaceholder}
                  className={`rounded-xl border px-3.5 py-2.5 text-xs outline-none ${inputStyle}`}
                />
                <input
                  required
                  type="tel"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  placeholder="Phone Number"
                  className={`rounded-xl border px-3.5 py-2.5 text-xs outline-none ${inputStyle}`}
                />
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="Email (Optional)"
                  className={`rounded-xl border px-3.5 py-2.5 text-xs outline-none ${inputStyle}`}
                />
                <textarea
                  required
                  rows={3}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Your Message"
                  className={`rounded-xl border px-3.5 py-2.5 text-xs outline-none ${inputStyle}`}
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#d7a65b] py-2.5 text-xs font-extrabold text-[#28170f]"
                >
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </section>
        )}

        {/* PRIVACY */}
        {page === 'privacy' && (
          <section className="mx-auto max-w-4xl px-5 py-12">
            <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>
            <p className={`mt-5 text-xs leading-7 ${mutedStyle}`}>
              Devidass Confectionery & Bakers respects your privacy. Information entered into enquiry
              forms is used to respond to your requests and process order enquiries. This demo
              website stores cart and locally submitted records in your browser. When you choose
              WhatsApp, your message is sent through WhatsApp under its own privacy policy. Do not
              submit payment details or sensitive personal information through this website.
            </p>
            <p className={`mt-3 text-xs ${mutedStyle}`}>Last updated: December 2026</p>
          </section>
        )}

        {/* TERMS */}
        {page === 'terms' && (
          <section className="mx-auto max-w-4xl px-5 py-12">
            <h1 className="font-display text-3xl font-bold">Terms & Conditions</h1>
            <div className={`mt-5 space-y-3 text-xs leading-7 ${mutedStyle}`}>
              <p>1. Product availability, prices and custom designs must be confirmed by the bakery.</p>
              <p>2. Submitting an enquiry does not automatically confirm an order.</p>
              <p>3. Final order details, delivery/pickup arrangements and payment terms will be confirmed directly.</p>
              <p>4. Product photos are illustrative and actual designs may vary.</p>
              <p>5. Customers should provide accurate contact details and order requirements.</p>
              <p>6. Any refund, cancellation or delivery policy must be confirmed with the bakery before ordering.</p>
            </div>
          </section>
        )}

        {/* ADMIN DASHBOARD */}
        {page === 'admin' && (
          <section className="mx-auto max-w-5xl px-5 py-12">
            <h1 className="font-display text-3xl font-bold">Local Admin Dashboard</h1>
            <p className={`mt-1 text-xs ${mutedStyle}`}>
              Demo dashboard: records are stored only in this browser.
            </p>

            {!adminLogged ? (
              <div className={`mt-6 max-w-xs rounded-2xl border p-5 ${surfaceStyle}`}>
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#d7a65b]" />
                  <h2 className="text-base font-bold">Admin Login</h2>
                </div>
                <input
                  type="password"
                  value={adminPin}
                  onChange={(e) => setAdminPin(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') loginAdmin();
                  }}
                  placeholder="Enter demo PIN"
                  className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs outline-none ${inputStyle}`}
                />
                <button
                  type="button"
                  onClick={loginAdmin}
                  className="mt-3 w-full rounded-full bg-[#d7a65b] py-2.5 text-xs font-extrabold text-[#28170f]"
                >
                  Login
                </button>
                <p className={`mt-2.5 text-[11px] ${mutedStyle}`}>
                  Demo PIN: 1234 (change this before publishing)
                </p>
              </div>
            ) : (
              <div className="mt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className={`rounded-2xl border p-4 ${surfaceStyle}`}>
                    <p className={`text-xs ${mutedStyle}`}>Saved Orders</p>
                    <h2 className="mt-1 text-2xl font-bold">{orders.length}</h2>
                  </div>
                  <div className={`rounded-2xl border p-4 ${surfaceStyle}`}>
                    <p className={`text-xs ${mutedStyle}`}>Cart Items</p>
                    <h2 className="mt-1 text-2xl font-bold">{cartCount}</h2>
                  </div>
                </div>

                <h2 className="mt-7 font-display text-xl font-bold">Local Enquiries</h2>
                <div className="mt-3 space-y-2.5">
                  {orders.length === 0 ? (
                    <p className={`text-xs ${mutedStyle}`}>No enquiries saved on this device.</p>
                  ) : (
                    orders
                      .slice()
                      .reverse()
                      .map((o, idx) => (
                        <div key={idx} className={`rounded-2xl border p-4 ${surfaceStyle}`}>
                          <div className="flex justify-between gap-2 text-xs">
                            <b>{o.type}</b>
                            <span className={mutedStyle}>{o.created}</span>
                          </div>
                          <p className="mt-1.5 text-xs font-semibold">
                            {o.name || 'Customer'} • {o.phone || ''}
                          </p>
                          <p className={`mt-1 text-xs ${mutedStyle}`}>
                            {o.details || o.message || o.type}
                          </p>
                          {o.total ? <b className="mt-1 block text-xs text-[#d7a65b]">₹{o.total}</b> : null}
                        </div>
                      ))
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={exportOrders}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#d7a65b] px-4 py-2 text-xs font-extrabold text-[#28170f]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export Orders CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={logoutAdmin}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#d7a65b] px-4 py-2 text-xs font-bold"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#24130f] pt-10 pb-6 text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#d7a65b]">DEVIDASS</h2>
            <p className="mt-2 text-xs leading-relaxed text-white/60">
              Confectionery & Bakers. Freshness, quality and happiness in every bite.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold">Quick Links</h3>
            <div className="mt-3 flex flex-col gap-2 text-xs text-white/65">
              <button type="button" onClick={() => setPage('home')} className="text-left hover:text-[#d7a65b]">
                Home
              </button>
              <button type="button" onClick={() => setPage('about')} className="text-left hover:text-[#d7a65b]">
                About Us
              </button>
              <button type="button" onClick={() => setPage('services')} className="text-left hover:text-[#d7a65b]">
                Services
              </button>
              <button type="button" onClick={() => setPage('shop')} className="text-left hover:text-[#d7a65b]">
                Shop
              </button>
              <button type="button" onClick={() => setPage('gallery')} className="text-left hover:text-[#d7a65b]">
                Gallery
              </button>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold">Information</h3>
            <div className="mt-3 flex flex-col gap-2 text-xs text-white/65">
              <button type="button" onClick={() => setPage('privacy')} className="text-left hover:text-[#d7a65b]">
                Privacy Policy
              </button>
              <button type="button" onClick={() => setPage('terms')} className="text-left hover:text-[#d7a65b]">
                Terms & Conditions
              </button>
              <button type="button" onClick={() => setPage('contact')} className="text-left hover:text-[#d7a65b]">
                Contact Us
              </button>
              <button type="button" onClick={() => setPage('admin')} className="text-left hover:text-[#d7a65b]">
                Admin Login (PIN: 1234)
              </button>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold">Let&apos;s Connect</h3>
            <p className="mt-2 text-xs text-white/65">Kashipur, Uttarakhand</p>
            <button
              type="button"
              onClick={() => setPage('contact')}
              className="mt-2 inline-block text-xs font-bold text-[#d7a65b]"
            >
              WhatsApp Us ↗
            </button>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl border-t border-white/15 px-5 pt-4 text-center text-[11px] text-white/50">
          © 2026 Devidass Confectionery & Bakers. All Rights Reserved.
        </div>
      </footer>

      {/* Cart Drawer Overlay */}
      {cartOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
        >
          <div className={`h-full w-full max-w-sm overflow-y-auto p-5 shadow-2xl ${bgStyle}`}>
            <div className="flex items-center justify-between border-b pb-3 border-[#d7a65b]/30">
              <h2 className="font-display text-2xl font-bold">Your Cart</h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-lg p-1.5 hover:bg-black/10"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {cart.length === 0 ? (
                <p className={`text-xs ${mutedStyle}`}>Your cart is empty.</p>
              ) : (
                cart.map((item) => {
                  const product = PRODUCTS.find((p) => p.id === item.id);
                  if (!product) return null;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 border-b border-[#eadccc]/40 pb-3"
                    >
                      <img
                        src={product.img}
                        alt={product.name}
                        className="h-14 w-14 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <b className="block truncate text-xs">{product.name}</b>
                        <p className={`text-[11px] ${mutedStyle}`}>
                          ₹{product.price} × {item.qty}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2 text-xs">
                          <button
                            type="button"
                            onClick={() => changeQty(item.id, -1)}
                            className="grid h-6 w-6 place-items-center rounded border border-[#d7a65b]/50"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => changeQty(item.id, 1)}
                            className="grid h-6 w-6 place-items-center rounded border border-[#d7a65b]/50"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="ml-1 inline-flex items-center gap-0.5 text-[11px] font-semibold text-rose-500"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                      <b className="text-xs font-extrabold">₹{product.price * item.qty}</b>
                    </div>
                  );
                })
              )}
            </div>

            <div className="mt-6 border-t border-[#d7a65b]/30 pt-4">
              <div className="flex items-center justify-between text-base font-bold">
                <span>Total</span>
                <span>₹{cartTotal}</span>
              </div>
              <input
                value={checkoutForm.name}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                placeholder="Your Name"
                className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs outline-none ${inputStyle}`}
              />
              <input
                type="tel"
                value={checkoutForm.phone}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                placeholder="Mobile Number"
                className={`mt-2.5 rounded-xl border px-3.5 py-2.5 text-xs outline-none ${inputStyle}`}
              />
              <textarea
                rows={2}
                value={checkoutForm.note}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, note: e.target.value })}
                placeholder="Address / Order Notes"
                className={`mt-2.5 rounded-xl border px-3.5 py-2.5 text-xs outline-none ${inputStyle}`}
              />
              <button
                type="button"
                onClick={handleCheckout}
                className="mt-3 w-full rounded-full bg-[#d7a65b] py-3 text-xs font-extrabold text-[#28170f]"
              >
                Place Order on WhatsApp
              </button>
              <p className={`mt-2 text-[11px] ${mutedStyle}`}>
                Order will be confirmed directly by the bakery.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
