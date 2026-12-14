import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Milk,
  Minus,
  Package,
  Plus,
  Send,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Trash2,
  UtensilsCrossed,
  Wheat,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES, WHATSAPP_NUMBER } from '../data/demos';

interface WeekendKitchenDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

type StoreTab = 'Food' | 'Tiffin' | 'Grocery';

interface KitchenProduct {
  id: string;
  name: string;
  cat: string;
  price: number;
  desc: string;
}

interface AdminSettings {
  wa: string;
  charge: number;
  shop: string;
  mode: 'both' | 'delivery' | 'pickup';
}

const DATA: Record<StoreTab, KitchenProduct[]> = {
  Food: [
    { id: 'f1', name: 'पंजाबी छोले-कुलचे', cat: 'मेन कोर्स', price: 120, desc: 'मसालेदार छोले और सॉफ्ट कुलचे।' },
    { id: 'f2', name: 'घर वाली वेज थाली', cat: 'मेन कोर्स', price: 160, desc: 'दाल, सब्ज़ी, रोटी, चावल और सलाद।' },
    { id: 'f3', name: 'पनीर बटर मसाला', cat: 'मेन कोर्स', price: 220, desc: 'क्रीमी ग्रेवी में सॉफ्ट पनीर।' },
    { id: 'f4', name: 'वेज पुलाव', cat: 'मेन कोर्स', price: 130, desc: 'खुशबूदार चावल और ताज़ी सब्ज़ियां।' },
    { id: 'f5', name: 'क्रिस्पी समोसा', cat: 'स्नैक्स', price: 25, desc: 'कुरकुरा समोसा, चटनी के साथ।' },
    { id: 'f6', name: 'पनीर टिक्का', cat: 'स्नैक्स', price: 180, desc: 'मसालों में मैरिनेटेड पनीर।' },
    { id: 'f7', name: 'गुलाब जामुन', cat: 'मीठा', price: 40, desc: 'मुलायम देसी मिठास।' },
    { id: 'f8', name: 'वीकेंड फैमिली कॉम्बो', cat: 'वीकेंड स्पेशल', price: 499, desc: '4 लोगों के लिए स्पेशल फैमिली मील।' },
  ],
  Tiffin: [
    { id: 't1', name: 'मंथली वेज टिफ़िन', cat: 'रेगुलर टिफ़िन', price: 90, desc: 'दाल, सब्ज़ी, 4 रोटी और चावल। प्रति टिफ़िन।' },
    { id: 't2', name: 'मिनी लंच टिफ़िन', cat: 'रेगुलर टिफ़िन', price: 70, desc: 'हल्का और संतुलित घर जैसा भोजन।' },
    { id: 't3', name: 'स्पेशल पनीर टिफ़िन', cat: 'स्पेशल टिफ़िन', price: 130, desc: 'पनीर सब्ज़ी, दाल, रोटी और चावल।' },
    { id: 't4', name: 'वीकली टिफ़िन प्लान', cat: 'स्पेशल टिफ़िन', price: 599, desc: '7 मील का डेमो पैक।' },
  ],
  Grocery: [
    { id: 'g1', name: 'आटा 5 kg', cat: 'राशन', price: 220, desc: 'रोज़ाना उपयोग के लिए गेहूं का आटा।' },
    { id: 'g2', name: 'बासमती चावल 1 kg', cat: 'राशन', price: 110, desc: 'खुशबूदार चावल।' },
    { id: 'g3', name: 'सरसों तेल 1 L', cat: 'किचन', price: 160, desc: 'किचन की रोज़मर्रा की जरूरत।' },
    { id: 'g4', name: 'दूध 1 L', cat: 'डेयरी', price: 62, desc: 'डेमो डेयरी प्रोडक्ट।' },
    { id: 'g5', name: 'मिक्स दाल 1 kg', cat: 'राशन', price: 145, desc: 'रोज़ाना दाल के लिए।' },
    { id: 'g6', name: 'फ्रेश सब्ज़ी पैक', cat: 'सब्ज़ियां', price: 99, desc: 'सीज़नल सब्ज़ियों का डेमो पैक।' },
  ],
};

const ALL_PRODUCTS: KitchenProduct[] = [
  ...DATA.Food,
  ...DATA.Tiffin,
  ...DATA.Grocery,
];

function getItemIcon(tab: StoreTab, cat: string) {
  if (tab === 'Tiffin') return Package;
  if (tab === 'Grocery') {
    if (cat === 'डेयरी') return Milk;
    if (cat === 'राशन') return Wheat;
    return ShoppingBag;
  }
  if (cat === 'वीकेंड स्पेशल') return Sparkles;
  return UtensilsCrossed;
}

const DEFAULT_SETTINGS: AdminSettings = {
  wa: WHATSAPP_NUMBER,
  charge: 30,
  shop: 'Weekend Kitchen',
  mode: 'both',
};

export function WeekendKitchenDemoSite({ onSubmitToBot }: WeekendKitchenDemoSiteProps) {
  const [activeTab, setActiveTab] = useState<StoreTab>('Food');
  const [activeFilter, setActiveFilter] = useState('सभी');
  const [cart, setCart] = useState<Record<string, number>>({ f2: 1, t1: 1 });
  const [heroImgError, setHeroImgError] = useState(false);

  const [settings, setSettings] = useState<AdminSettings>(() => {
    try {
      const saved = window.localStorage.getItem('wk_demo_settings');
      if (saved) return { ...DEFAULT_SETTINGS, ...(JSON.parse(saved) as Partial<AdminSettings>) };
    } catch {
      // Ignore storage read issues
    }
    return DEFAULT_SETTINGS;
  });

  // Checkout state
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [fulfil, setFulfil] = useState<'Home Delivery' | 'Pickup'>('Home Delivery');
  const [date, setDate] = useState('');
  const [address, setAddress] = useState('');
  const [instructions, setInstructions] = useState('');
  const [agree, setAgree] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  // Admin draft state
  const [adminWa, setAdminWa] = useState(settings.wa);
  const [adminCharge, setAdminCharge] = useState(String(settings.charge));
  const [adminShop, setAdminShop] = useState(settings.shop);
  const [adminMode, setAdminMode] = useState<AdminSettings['mode']>(settings.mode);
  const [adminSavedMsg, setAdminSavedMsg] = useState('');

  useEffect(() => {
    if (settings.mode === 'delivery') setFulfil('Home Delivery');
    if (settings.mode === 'pickup') setFulfil('Pickup');
  }, [settings.mode]);

  const filterOptions = useMemo(() => {
    return ['सभी', ...Array.from(new Set(DATA[activeTab].map((x) => x.cat)))];
  }, [activeTab]);

  const visibleProducts = useMemo(() => {
    return DATA[activeTab].filter(
      (item) => activeFilter === 'सभी' || item.cat === activeFilter
    );
  }, [activeTab, activeFilter]);

  const cartLines = Object.entries(cart)
    .map(([id, qty]) => ({
      item: ALL_PRODUCTS.find((x) => x.id === id),
      qty,
    }))
    .filter((x): x is { item: KitchenProduct; qty: number } => Boolean(x.item && x.qty > 0));

  const totalCount = cartLines.reduce((sum, x) => sum + x.qty, 0);
  const subtotal = cartLines.reduce((sum, x) => sum + x.item.price * x.qty, 0);
  const deliveryFee =
    fulfil === 'Home Delivery' && totalCount > 0 ? Number(settings.charge) : 0;
  const grandTotal = subtotal + deliveryFee;

  function changeQty(id: string, delta: number) {
    setFormError('');
    setSubmittedMsg('');
    setCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  }

  function handleSendOrder(e: FormEvent) {
    e.preventDefault();
    if (cartLines.length === 0) {
      setFormError('पहले कार्ट में आइटम जोड़ें।');
      return;
    }
    const cleanName = name.trim();
    const cleanMobile = mobile.trim();
    const cleanAddress = address.trim();

    if (!cleanName || cleanMobile.replace(/\D/g, '').length < 10) {
      setFormError('नाम और 10 अंकों का मोबाइल नंबर भरें।');
      return;
    }
    if (fulfil === 'Home Delivery' && !cleanAddress) {
      setFormError('होम डिलीवरी के लिए पूरा पता भरें।');
      return;
    }
    if (!agree) {
      setFormError('कृपया डेमो ऑर्डर की शर्त स्वीकार करें।');
      return;
    }

    setFormError('');
    const formatted = `नमस्ते ${settings.shop}! मुझे ऑर्डर करना है।\n\nनाम: ${cleanName}\nमोबाइल: ${cleanMobile}\n\nऑर्डर:\n${cartLines
      .map((x) => `• ${x.item.name} × ${x.qty} = ₹${x.item.price * x.qty}`)
      .join(
        '\n'
      )}\n\nसबटोटल: ₹${subtotal}\nडिलीवरी चार्ज: ₹${deliveryFee}\nकुल अनुमानित राशि: ₹${grandTotal}\nडिलीवरी विकल्प: ${fulfil}\nतारीख: ${
      date || 'तय नहीं'
    }\nपता: ${cleanAddress || 'Pickup'}\nनोट्स: ${
      instructions.trim() || 'कोई नहीं'
    }\n\nकृपया ऑर्डर और उपलब्धता कन्फर्म करें।`;

    setSubmittedMsg(formatted);
    onSubmitToBot(
      formatted,
      cleanName,
      `${totalCount} items · ${fulfil} (₹${grandTotal})`
    );
  }

  function handleSaveSettings(e: FormEvent) {
    e.preventDefault();
    const next: AdminSettings = {
      wa: adminWa.replace(/\D/g, '') || WHATSAPP_NUMBER,
      charge: Math.max(0, Number(adminCharge) || 0),
      shop: adminShop.trim() || 'Weekend Kitchen',
      mode: adminMode,
    };
    setSettings(next);
    try {
      window.localStorage.setItem('wk_demo_settings', JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
    setAdminSavedMsg('डेमो सेटिंग इस ब्राउज़र में सेव हो गई।');
    window.setTimeout(() => setAdminSavedMsg(''), 2500);
  }

  return (
    <div className="bg-[#fffaf1] text-[#20251f]">
      {/* Top Banner */}
      <div className="bg-[#173b2b] px-3 py-2 text-center text-[11px] font-medium text-white">
        रोज़ाना पसंदीदा खाना • वीकेंड स्पेशल • टिफ़िन • ग्रोसरी
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#e6eadf] bg-[#fffdf8]/95 px-4 py-2.5 shadow-2xs backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#173b2b] text-white">
            <ChefHat className="h-5 w-5 text-[#f28b35]" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-sm font-extrabold leading-none text-[#173b2b]">
              {settings.shop}
            </p>
            <p className="mt-1 text-[9px] font-bold tracking-wider text-[#d87522]">
              FOOD • TIFFIN • GROCERY
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-4 text-xs font-medium text-[#405348] sm:flex">
          <a href="#wk-menu" className="hover:text-[#173b2b]">
            मेन्यू
          </a>
          <a href="#wk-how" className="hover:text-[#173b2b]">
            कैसे ऑर्डर करें
          </a>
          <a href="#wk-checkout" className="hover:text-[#173b2b]">
            चेकआउट
          </a>
        </nav>

        <a
          href="#wk-checkout"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#f28b35] px-3.5 py-1.5 text-xs font-extrabold text-[#281a0c] shadow-2xs transition-colors hover:bg-[#f59d52]"
        >
          <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="tabular-nums">{totalCount}</span>
        </a>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#173b2b] via-[#214c37] to-[#285b40] px-4 py-7 text-white sm:px-6">
        <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <p className="text-[10px] font-extrabold tracking-widest text-[#ffd49b]">
              FRESH • HOMEMADE • DELIVERED
            </p>
            <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              हर दिन का खाना,
              <br />
              वीकेंड का खास स्वाद!
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#edf2eb]">
              घर जैसा स्वादिष्ट खाना, रोज़ाना टिफ़िन और रोज़मर्रा की ग्रोसरी — अपनी पसंद चुनें और WhatsApp पर ऑर्डर करें।
            </p>
            <a
              href="#wk-menu"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#f28b35] px-4 py-2 text-xs font-extrabold text-[#281a0c] transition-colors hover:bg-[#f69c4f]"
            >
              <span>ऑनलाइन मेन्यू देखें</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex justify-center sm:col-span-5">
            <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-white/20 bg-gradient-to-br from-[#ffe0a9] to-[#f28b35] shadow-xl">
              {!heroImgError ? (
                <img
                  src={STUDIO_IMAGES.restaurant}
                  alt="Weekend Kitchen homemade food and tiffin thali"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full w-full place-items-center text-[#173b2b]">
                  <UtensilsCrossed className="h-12 w-12" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Weekend Special Promo Banner */}
      <div className="mx-3 mt-4 rounded-xl border border-[#f8d3a6] bg-[#fff0dd] px-3.5 py-2.5 text-center text-xs font-bold text-[#784117] sm:mx-5">
        Weekend Special: हर शनिवार और रविवार चुनिंदा स्पेशल डिश उपलब्ध • आज का मेन्यू देखें!
      </div>

      {/* Menu Section */}
      <section id="wk-menu" className="px-3 py-6 sm:px-5">
        <div className="text-center">
          <p className="text-[10px] font-extrabold tracking-widest text-[#d87522]">
            OUR ONLINE STORE
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-[#173b2b]">
            अपनी पसंद चुनें
          </h2>
          <p className="text-xs text-[#68736a]">Food, Tiffin और Grocery — सब एक जगह।</p>
        </div>

        {/* 3 Main Tabs */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {(['Food', 'Tiffin', 'Grocery'] as StoreTab[]).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setActiveFilter('सभी');
                }}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                  isActive
                    ? 'border-[#173b2b] bg-[#173b2b] text-white'
                    : 'border-[#dce5d8] bg-white text-[#173b2b] hover:border-[#173b2b]'
                }`}
              >
                {tab} ({DATA[tab].length})
              </button>
            );
          })}
        </div>

        {/* Dynamic Sub-filters */}
        <div className="mt-2.5 flex flex-wrap justify-center gap-1.5">
          {filterOptions.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                  isActive
                    ? 'border-[#f28b35] bg-[#f28b35] text-[#281a0c]'
                    : 'border-[#dce5d8] bg-white text-[#536156] hover:border-[#173b2b]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {visibleProducts.map((item) => {
            const Icon = getItemIcon(activeTab, item.cat);
            const qty = cart[item.id] ?? 0;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#edf0e9] bg-white shadow-2xs"
              >
                <div>
                  <div className="grid h-20 place-items-center bg-gradient-to-br from-[#ffe6c4] to-[#f6bd7e] text-[#173b2b]">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="p-3.5">
                    <span className="text-[10px] font-bold text-[#d87522]">
                      {item.cat}
                    </span>
                    <h3 className="mt-0.5 font-display text-sm font-bold text-[#173b2b]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#68736a]">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 px-3.5 pb-3.5">
                  <span className="font-display text-base font-extrabold text-[#b85d17] tabular-nums">
                    ₹{item.price}
                  </span>
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => changeQty(item.id, 1)}
                      className="rounded-full bg-[#173b2b] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#285b40]"
                    >
                      + जोड़ें
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 rounded-full bg-[#eaf4ed] px-2 py-1">
                      <button
                        type="button"
                        onClick={() => changeQty(item.id, -1)}
                        aria-label={`Remove one ${item.name}`}
                        className="grid h-6 w-6 place-items-center rounded-full bg-[#173b2b] text-white"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-extrabold text-[#173b2b] tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeQty(item.id, 1)}
                        aria-label={`Add one ${item.name}`}
                        className="grid h-6 w-6 place-items-center rounded-full bg-[#173b2b] text-white"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Simple Ordering 3 Steps */}
      <section id="wk-how" className="bg-[#f0f5ed] px-3 py-6 sm:px-5">
        <div className="text-center">
          <p className="text-[10px] font-extrabold tracking-widest text-[#d87522]">
            SIMPLE ORDERING
          </p>
          <h2 className="mt-1 font-display text-lg font-bold text-[#173b2b]">
            ऑर्डर करना आसान
          </h2>
          <p className="text-xs text-[#68736a]">कोई ऐप डाउनलोड नहीं — सीधे WhatsApp पर।</p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { num: '1', title: 'प्रोडक्ट चुनें', desc: 'Food, Tiffin या Grocery में से पसंदीदा आइटम कार्ट में जोड़ें।' },
            { num: '2', title: 'डिटेल भरें', desc: 'नाम, मोबाइल, डिलीवरी विकल्प और पता दर्ज करें।' },
            { num: '3', title: 'WhatsApp पर भेजें', desc: 'आपका पूरा ऑर्डर और अनुमानित बिल मैसेज में तैयार होगा।' },
          ].map((step) => (
            <div
              key={step.num}
              className="rounded-xl bg-white p-3.5 text-center shadow-2xs"
            >
              <span className="mx-auto grid h-8 w-8 place-items-center rounded-full bg-[#ffead4] text-xs font-extrabold text-[#b85d17] tabular-nums">
                {step.num}
              </span>
              <h3 className="mt-2 font-display text-sm font-bold text-[#173b2b]">
                {step.title}
              </h3>
              <p className="mt-1 text-[11px] leading-relaxed text-[#68736a]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WhatsApp Checkout & Demo Admin */}
      <section id="wk-checkout" className="px-3 py-6 sm:px-5">
        <div className="text-center">
          <p className="text-[10px] font-extrabold tracking-widest text-[#d87522]">
            WHATSAPP CHECKOUT
          </p>
          <h2 className="mt-1 font-display text-lg font-bold text-[#173b2b]">
            आपका ऑर्डर
          </h2>
        </div>

        <div className="mx-auto mt-4 max-w-2xl rounded-2xl border border-[#e6eadf] bg-white p-4 shadow-xs">
          <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#173b2b]">
            <ShoppingCart className="h-4 w-4 text-[#f28b35]" aria-hidden="true" />
            <span>कार्ट की जानकारी ({totalCount})</span>
          </h3>

          {cartLines.length > 0 ? (
            <div className="mt-2 divide-y divide-[#e6eadf]">
              {cartLines.map(({ item, qty }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#173b2b]">{item.name}</p>
                    <p className="text-[11px] font-semibold text-[#b85d17] tabular-nums">
                      ₹{item.price * qty}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => changeQty(item.id, -1)}
                      aria-label={`Remove ${item.name}`}
                      className="grid h-6 w-6 place-items-center rounded-full border border-[#e6eadf] bg-[#f7f9f5]"
                    >
                      −
                    </button>
                    <span className="font-bold tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => changeQty(item.id, 1)}
                      aria-label={`Add ${item.name}`}
                      className="grid h-6 w-6 place-items-center rounded-full border border-[#e6eadf] bg-[#f7f9f5]"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => changeQty(item.id, -qty)}
                      aria-label={`Delete ${item.name}`}
                      className="text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-4 text-center text-xs text-[#68736a]">
              कार्ट खाली है। मेन्यू से आइटम जोड़ें।
            </p>
          )}

          {/* Totals */}
          <div className="mt-3 space-y-1 border-t border-[#e6eadf] pt-3 text-xs">
            <div className="flex justify-between text-[#59635a]">
              <span>आइटम सबटोटल</span>
              <strong className="tabular-nums">₹{subtotal}</strong>
            </div>
            <div className="flex justify-between text-[#59635a]">
              <span>डिलीवरी चार्ज</span>
              <strong className="tabular-nums">₹{deliveryFee}</strong>
            </div>
            <div className="flex justify-between border-t border-[#e6eadf] pt-2 text-sm font-extrabold text-[#173b2b]">
              <span>कुल अनुमानित राशि</span>
              <span className="tabular-nums">₹{grandTotal}</span>
            </div>
          </div>

          {/* Checkout Form */}
          <form onSubmit={handleSendOrder} noValidate className="mt-4 space-y-2.5 text-xs">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="आपका नाम *"
                className="rounded-lg border border-[#dce4d9] px-3 py-2 focus:border-[#173b2b] focus:outline-none"
              />
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="मोबाइल नंबर *"
                className="rounded-lg border border-[#dce4d9] px-3 py-2 focus:border-[#173b2b] focus:outline-none"
              />
              <select
                value={fulfil}
                onChange={(e) =>
                  setFulfil(e.target.value as 'Home Delivery' | 'Pickup')
                }
                disabled={settings.mode !== 'both'}
                className="rounded-lg border border-[#dce4d9] bg-white px-3 py-2 focus:border-[#173b2b] focus:outline-none"
              >
                {settings.mode !== 'pickup' && (
                  <option value="Home Delivery">होम डिलीवरी</option>
                )}
                {settings.mode !== 'delivery' && (
                  <option value="Pickup">खुद आकर पिकअप</option>
                )}
              </select>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-lg border border-[#dce4d9] px-3 py-2 focus:border-[#173b2b] focus:outline-none"
              />
            </div>
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="पूरा पता / डिलीवरी निर्देश"
              className="w-full rounded-lg border border-[#dce4d9] px-3 py-2 focus:border-[#173b2b] focus:outline-none"
            />
            <textarea
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="ऑर्डर नोट्स: कम मसाला, बिना प्याज आदि"
              className="w-full rounded-lg border border-[#dce4d9] px-3 py-2 focus:border-[#173b2b] focus:outline-none"
            />

            <label className="flex items-start gap-2 text-[11px] text-[#58645b]">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                मैं समझता/समझती हूं कि यह डेमो ऑर्डर है और कीमत/डिलीवरी दुकान से कन्फर्म होगी।
              </span>
            </label>

            {formError && (
              <p
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
              >
                {formError}
              </p>
            )}

            {submittedMsg && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                <div className="flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="h-4 w-4 text-[#20a85a]" aria-hidden="true" />
                  <span>ऑर्डर WhatsApp Bot simulator में भेज दिया गया है!</span>
                </div>
                <a
                  href={buildWhatsAppUrl(submittedMsg, settings.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-block font-bold text-[#173b2b] underline"
                >
                  असली WhatsApp पर भेजें →
                </a>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#20a85a] py-3 text-xs font-extrabold text-white transition-colors hover:bg-[#198c4a]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp पर ऑर्डर भेजें</span>
            </button>

            <p className="text-[11px] text-[#68736a]">
              डेमो नोट: मेन्यू, कीमतें और डिलीवरी चार्ज उदाहरण के लिए हैं।
            </p>
          </form>
        </div>

        {/* Collapsible Demo Admin Settings */}
        <details className="mx-auto mt-4 max-w-2xl rounded-xl border border-dashed border-[#b9c8b8] bg-[#f8faf6] p-3.5 text-xs">
          <summary className="flex cursor-pointer items-center gap-1.5 font-extrabold text-[#173b2b]">
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Demo Admin Settings – दुकान की जानकारी बदलें</span>
          </summary>
          <form onSubmit={handleSaveSettings} className="mt-3 space-y-2">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={adminWa}
                onChange={(e) => setAdminWa(e.target.value)}
                placeholder="WhatsApp नंबर: 91XXXXXXXXXX"
                className="rounded-lg border border-[#dce4d9] bg-white px-3 py-2 focus:border-[#173b2b] focus:outline-none"
              />
              <input
                type="number"
                min={0}
                value={adminCharge}
                onChange={(e) => setAdminCharge(e.target.value)}
                placeholder="डिलीवरी चार्ज (₹)"
                className="rounded-lg border border-[#dce4d9] bg-white px-3 py-2 tabular-nums focus:border-[#173b2b] focus:outline-none"
              />
              <input
                type="text"
                value={adminShop}
                onChange={(e) => setAdminShop(e.target.value)}
                placeholder="दुकान का नाम"
                className="rounded-lg border border-[#dce4d9] bg-white px-3 py-2 focus:border-[#173b2b] focus:outline-none"
              />
              <select
                value={adminMode}
                onChange={(e) =>
                  setAdminMode(e.target.value as AdminSettings['mode'])
                }
                className="rounded-lg border border-[#dce4d9] bg-white px-3 py-2 focus:border-[#173b2b] focus:outline-none"
              >
                <option value="both">Delivery + Pickup</option>
                <option value="delivery">केवल Delivery</option>
                <option value="pickup">केवल Pickup</option>
              </select>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="rounded-full bg-[#173b2b] px-4 py-2 font-bold text-white hover:bg-[#285b40]"
              >
                सेटिंग सेव करें
              </button>
              {adminSavedMsg && (
                <span className="font-semibold text-[#173b2b]">{adminSavedMsg}</span>
              )}
            </div>
          </form>
        </details>
      </section>

      {/* Footer */}
      <footer className="bg-[#173b2b] px-4 py-5 text-center text-[11px] text-[#d6e0d6]">
        <p className="font-display text-base font-extrabold text-white">
          {settings.shop}
        </p>
        <p className="mt-1">
          सिर्फ़ वीकेंड पर खास स्वाद — और हर दिन की ज़रूरत, सीधे आपके घर तक।
        </p>
        <p className="mt-1 text-[#ffd49b]">
          © {new Date().getFullYear()} {settings.shop} | Demo by Shivay Growth Studio
        </p>
      </footer>
    </div>
  );
}
