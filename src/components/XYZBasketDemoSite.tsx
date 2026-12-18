import { FormEvent, useMemo, useState } from 'react';
import {
  Apple,
  ArrowRight,
  Carrot,
  CheckCircle2,
  Cookie,
  CreditCard,
  Croissant,
  Gift,
  Leaf,
  Milk,
  Minus,
  Plus,
  Search,
  Send,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Truck,
  Wheat,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface XYZBasketDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

type BasketCategory =
  | 'All'
  | 'Fruits'
  | 'Vegetables'
  | 'Grocery'
  | 'Dairy'
  | 'Bakery'
  | 'Snacks';

interface BasketProduct {
  id: number;
  name: string;
  hi: string;
  cat: Exclude<BasketCategory, 'All'>;
  price: number;
  old: number;
  unit: string;
}

const CATEGORIES: { id: BasketCategory; label: string }[] = [
  { id: 'All', label: 'सभी प्रोडक्ट' },
  { id: 'Fruits', label: 'फल' },
  { id: 'Vegetables', label: 'सब्ज़ियाँ' },
  { id: 'Grocery', label: 'किराना' },
  { id: 'Dairy', label: 'डेयरी' },
  { id: 'Bakery', label: 'बेकरी' },
  { id: 'Snacks', label: 'स्नैक्स' },
];

const PRODUCTS: BasketProduct[] = [
  { id: 1, name: 'Fresh Apples', hi: 'ताज़े सेब', cat: 'Fruits', price: 140, old: 170, unit: '1 Kg' },
  { id: 2, name: 'Banana', hi: 'केला', cat: 'Fruits', price: 50, old: 60, unit: '1 Dozen' },
  { id: 3, name: 'Fresh Mango', hi: 'आम', cat: 'Fruits', price: 100, old: 130, unit: '1 Kg' },
  { id: 4, name: 'Orange', hi: 'संतरा', cat: 'Fruits', price: 80, old: 100, unit: '1 Kg' },
  { id: 5, name: 'Fresh Tomato', hi: 'टमाटर', cat: 'Vegetables', price: 30, old: 40, unit: '1 Kg' },
  { id: 6, name: 'Potato', hi: 'आलू', cat: 'Vegetables', price: 25, old: 35, unit: '1 Kg' },
  { id: 7, name: 'Onion', hi: 'प्याज़', cat: 'Vegetables', price: 35, old: 45, unit: '1 Kg' },
  { id: 8, name: 'Green Capsicum', hi: 'शिमला मिर्च', cat: 'Vegetables', price: 60, old: 75, unit: '500 g' },
  { id: 9, name: 'Basmati Rice', hi: 'बासमती चावल', cat: 'Grocery', price: 90, old: 110, unit: '1 Kg' },
  { id: 10, name: 'Wheat Flour', hi: 'गेहूं का आटा', cat: 'Grocery', price: 45, old: 55, unit: '1 Kg' },
  { id: 11, name: 'Cooking Oil', hi: 'खाने का तेल', cat: 'Grocery', price: 145, old: 165, unit: '1 L' },
  { id: 12, name: 'Sugar', hi: 'चीनी', cat: 'Grocery', price: 45, old: 50, unit: '1 Kg' },
  { id: 13, name: 'Fresh Milk', hi: 'ताज़ा दूध', cat: 'Dairy', price: 60, old: 65, unit: '1 L' },
  { id: 14, name: 'Butter', hi: 'मक्खन', cat: 'Dairy', price: 55, old: 65, unit: '100 g' },
  { id: 15, name: 'Cheese', hi: 'चीज़', cat: 'Dairy', price: 110, old: 125, unit: '200 g' },
  { id: 16, name: 'Bread', hi: 'ब्रेड', cat: 'Bakery', price: 40, old: 50, unit: '1 Pack' },
  { id: 17, name: 'Cookies', hi: 'कुकीज़', cat: 'Bakery', price: 50, old: 60, unit: '1 Pack' },
  { id: 18, name: 'Potato Chips', hi: 'चिप्स', cat: 'Snacks', price: 20, old: 25, unit: '1 Pack' },
  { id: 19, name: 'Chocolate', hi: 'चॉकलेट', cat: 'Snacks', price: 40, old: 50, unit: '1 Pack' },
  { id: 20, name: 'Tea', hi: 'चाय', cat: 'Grocery', price: 120, old: 140, unit: '250 g' },
];

function getCategoryIcon(cat: BasketCategory) {
  switch (cat) {
    case 'Fruits':
      return Apple;
    case 'Vegetables':
      return Carrot;
    case 'Grocery':
      return Wheat;
    case 'Dairy':
      return Milk;
    case 'Bakery':
      return Croissant;
    case 'Snacks':
      return Cookie;
    default:
      return ShoppingBag;
  }
}

interface CompletedOrder {
  orderId: string;
  name: string;
  total: number;
  whatsappText: string;
}

export function XYZBasketDemoSite({ onSubmitToBot }: XYZBasketDemoSiteProps) {
  const [activeCat, setActiveCat] = useState<BasketCategory>('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'low' | 'high'>('default');
  const [cart, setCart] = useState<Record<number, number>>({ 1: 1, 13: 1 });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [cartNotice, setCartNotice] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryOption, setDeliveryOption] = useState('Home Delivery');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter(
      (p) =>
        (activeCat === 'All' || p.cat === activeCat) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.hi.toLowerCase().includes(q) ||
          p.cat.toLowerCase().includes(q))
    );
    if (sortBy === 'low') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'high') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCat, search, sortBy]);

  const cartItems = PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0);
  const totalCount = cartItems.reduce((sum, p) => sum + (cart[p.id] ?? 0), 0);
  const subtotal = cartItems.reduce(
    (sum, p) => sum + p.price * (cart[p.id] ?? 0),
    0
  );
  const deliveryCharge = subtotal === 0 || subtotal >= 499 ? 0 : 40;
  const grandTotal = subtotal + deliveryCharge;

  function changeQty(id: number, delta: number) {
    setCartNotice('');
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  }

  function handleProceedToCheckout() {
    if (totalCount === 0) {
      setCartNotice('पहले Basket में प्रोडक्ट जोड़ें!');
      return;
    }
    setCartNotice('');
    setDrawerOpen(false);
    setCheckoutOpen(true);
  }

  function handleConfirmOrder(e: FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanAddress = address.trim();

    if (totalCount === 0) {
      setFormError('आपका Basket खाली है। कृपया प्रोडक्ट जोड़ें।');
      return;
    }
    if (!cleanName || !/^[6-9]\d{9}$/.test(cleanPhone) || !cleanAddress) {
      setFormError('कृपया पूरा नाम, 10 अंकों का सही मोबाइल नंबर और पूरा पता भरें।');
      return;
    }

    setFormError('');
    const orderId = `XYZ${Date.now().toString().slice(-7)}`;
    const itemLines = cartItems.map(
      (p) => `${p.hi} (${p.name}) x ${cart[p.id]} = ₹${(p.price * cart[p.id]).toLocaleString('en-IN')}`
    );
    const formatted = `नया ऑर्डर - XYZ Basket (${orderId})\nग्राहक: ${cleanName}\nमोबाइल: ${cleanPhone}\nपता: ${cleanAddress}\nडिलीवरी: ${deliveryOption}\nपेमेंट: ${paymentMethod}${
      notes.trim() ? `\nनोट्स: ${notes.trim()}` : ''
    }\n\nप्रोडक्ट्स:\n${itemLines.join('\n')}\n\nSubtotal: ₹${subtotal.toLocaleString(
      'en-IN'
    )}\nDelivery: ${deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}\nTotal: ₹${grandTotal.toLocaleString(
      'en-IN'
    )}`;

    setCompletedOrder({
      orderId,
      name: cleanName,
      total: grandTotal,
      whatsappText: formatted,
    });
    setCheckoutOpen(false);
    setCart({});
    setName('');
    setPhone('');
    setAddress('');
    setNotes('');
    onSubmitToBot(
      formatted,
      cleanName,
      `${orderId} · ${totalCount} items (₹${grandTotal.toLocaleString('en-IN')})`
    );
  }

  return (
    <div className="relative overflow-hidden bg-[#f6f8f5] text-[#17231b]">
      {/* Top Promo Strip */}
      <div className="bg-[#14532d] px-3 py-2 text-center text-[11px] font-medium text-white">
        XYZ Basket पर ₹499 से अधिक की खरीदारी पर FREE DELIVERY
      </div>

      {/* Sticky Header with Search + Basket Counter */}
      <header className="sticky top-0 z-20 border-b border-[#e5ebe6] bg-white px-4 py-3 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="font-display text-lg font-black tracking-tight text-[#14532d]">
            XYZ <span className="text-[#f97316]">Basket</span>
          </div>

          <div className="order-3 flex w-full overflow-hidden rounded-xl border border-[#e5ebe6] bg-[#f2f5f2] sm:order-2 sm:w-auto sm:flex-1">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="प्रोडक्ट खोजें... जैसे दूध, चावल"
              aria-label="Search XYZ Basket products"
              className="w-full bg-transparent px-3 py-2 text-xs text-[#17231b] placeholder:text-[#718078] focus:outline-none"
            />
            <span className="grid place-items-center bg-[#14532d] px-3 text-white">
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="order-2 ml-auto inline-flex items-center gap-1.5 rounded-lg bg-[#f97316] px-3 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#ea580c] sm:order-3 sm:ml-0"
          >
            <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cart</span>
            <span className="tabular-nums">({totalCount})</span>
          </button>
        </div>
      </header>

      {/* Official XYZ Basket 16:9 Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#e5ebe6] bg-white p-0">
        <img
          src={STUDIO_IMAGES.xyzBasketBanner}
          alt="XYZ Basket — Everyday Fresh Deal Up to 50% Off · Order Now +91-95682 74189"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Hero Banner */}
      <div className="mx-3 mt-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#14532d] to-[#238449] p-5 text-white sm:mx-4">
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <h1 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              हर ज़रूरत,
              <br />
              एक ही Basket में!
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#e0f2e5]">
              ताज़ा फल, सब्ज़ियाँ, किराना और रोज़मर्रा का सामान। अब घर बैठे आसानी से ऑनलाइन शॉपिंग करें।
            </p>
            <a
              href="#xyz-shop"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#f97316] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#ea580c]"
            >
              <span>अभी खरीदारी करें</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="hidden overflow-hidden rounded-xl sm:col-span-4 sm:block">
            {!heroImgError ? (
              <img
                src={STUDIO_IMAGES.retail}
                alt="XYZ Basket fresh produce and grocery showcase"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-32 w-full rounded-xl object-cover"
              />
            ) : (
              <div className="grid h-32 place-items-center rounded-xl bg-white/10">
                <ShoppingBag className="h-12 w-12 text-[#fed7aa]" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4 Feature Strip */}
      <div className="mx-3 mt-3 grid grid-cols-2 gap-2 sm:mx-4 sm:grid-cols-4">
        {[
          { icon: Truck, title: 'Fast Delivery', sub: 'घर तक डिलीवरी' },
          { icon: Leaf, title: 'Fresh Products', sub: 'ताज़ा सामान' },
          { icon: CreditCard, title: 'Easy Payment', sub: 'आसान भुगतान' },
          { icon: Gift, title: 'Best Offers', sub: 'शानदार ऑफर' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center gap-2 rounded-xl border border-[#e5ebe6] bg-white p-2.5 shadow-2xs"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#edf7ef] text-[#14532d]">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-bold text-[#17231b]">
                  {item.title}
                </p>
                <p className="truncate text-[10px] text-[#718078]">{item.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Catalog Section */}
      <main id="xyz-shop" className="px-3 py-5 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-[#17231b]">
              हमारे प्रोडक्ट्स
            </h2>
            <p className="text-[11px] text-[#718078]">अपनी पसंद का सामान चुनें</p>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'default' | 'low' | 'high')}
            aria-label="Sort products by price"
            className="rounded-lg border border-[#e5ebe6] bg-white px-2.5 py-1.5 text-xs text-[#17231b] focus:border-[#14532d] focus:outline-none"
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => {
            const Icon = getCategoryIcon(cat.id);
            const isActive = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                  isActive
                    ? 'border-[#14532d] bg-[#14532d] text-white'
                    : 'border-[#e5ebe6] bg-white text-[#46544a] hover:border-[#14532d]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {filteredProducts.map((p) => {
              const Icon = getCategoryIcon(p.cat);
              const qty = cart[p.id] ?? 0;
              return (
                <div
                  key={p.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#e5ebe6] bg-white transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="grid h-20 place-items-center bg-[#f1f6f0] text-[#14532d]">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <div className="p-3">
                      <span className="text-[9px] font-bold tracking-wider text-[#16a34a]">
                        FRESH &amp; QUALITY
                      </span>
                      <h3 className="mt-0.5 text-xs font-bold text-[#17231b]">
                        {p.hi}
                      </h3>
                      <p className="text-[10px] text-[#718078]">
                        {p.name} · {p.unit}
                      </p>
                      <div className="mt-2 flex items-baseline gap-1.5">
                        <span className="font-display text-sm font-extrabold text-[#17231b] tabular-nums">
                          ₹{p.price}
                        </span>
                        <span className="text-[10px] text-[#999] line-through tabular-nums">
                          ₹{p.old}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-3 pb-3">
                    {qty > 0 ? (
                      <div className="flex items-center justify-between rounded-lg bg-[#edf7ef] p-1">
                        <button
                          type="button"
                          onClick={() => changeQty(p.id, -1)}
                          aria-label={`Remove one ${p.name}`}
                          className="grid h-7 w-7 place-items-center rounded-md bg-[#14532d] text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-xs font-bold tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => changeQty(p.id, 1)}
                          aria-label={`Add one ${p.name}`}
                          className="grid h-7 w-7 place-items-center rounded-md bg-[#14532d] text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => changeQty(p.id, 1)}
                        className="w-full rounded-lg bg-[#14532d] py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#16a34a]"
                      >
                        + Add to Basket
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-10 text-center text-xs text-[#718078]">
            कोई प्रोडक्ट नहीं मिला। दूसरा नाम खोजें।
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#102c1b] px-4 py-5 text-center text-[11px] text-[#b9c9be]">
        <div className="font-display text-base font-black text-white">
          XYZ <span className="text-[#f97316]">Basket</span>
        </div>
        <p className="mt-1">रोज़मर्रा की ज़रूरत का सामान — एक ही बास्केट में · 9 AM – 9 PM</p>
        <p className="mt-2 text-[#86efac]">
          © 2026 XYZ Basket · Demo Website by Shivay Growth Studio
        </p>
      </footer>

      {/* Cart Slide-Over Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
          className="fixed inset-0 z-40 flex justify-end bg-black/60"
        >
          <div className="h-full w-full max-w-sm overflow-y-auto bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e5ebe6] pb-3">
              <h2 className="font-display text-base font-bold text-[#17231b]">
                Your Basket ({totalCount})
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close basket"
                className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {cartItems.length > 0 ? (
              <>
                <div className="divide-y divide-[#e5ebe6]">
                  {cartItems.map((p) => {
                    const qty = cart[p.id] ?? 0;
                    const Icon = getCategoryIcon(p.cat);
                    return (
                      <div key={p.id} className="flex items-center gap-3 py-3 text-xs">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#f2f6f2] text-[#14532d]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold text-[#17231b]">{p.hi}</p>
                          <p className="text-[11px] text-[#718078] tabular-nums">
                            ₹{p.price} × {qty} = ₹{(p.price * qty).toLocaleString('en-IN')}
                          </p>
                          <div className="mt-1.5 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => changeQty(p.id, -1)}
                              className="grid h-6 w-6 place-items-center rounded bg-[#e8f4e9] font-bold text-[#14532d]"
                            >
                              −
                            </button>
                            <span className="font-bold tabular-nums">{qty}</span>
                            <button
                              type="button"
                              onClick={() => changeQty(p.id, 1)}
                              className="grid h-6 w-6 place-items-center rounded bg-[#e8f4e9] font-bold text-[#14532d]"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              onClick={() => changeQty(p.id, -qty)}
                              className="inline-flex items-center gap-0.5 text-[10px] text-rose-600"
                            >
                              <Trash2 className="h-3 w-3" aria-hidden="true" />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-xl border border-[#e5ebe6] bg-[#f6f8f5] p-3 text-xs">
                  <div className="flex justify-between py-1">
                    <span>Subtotal</span>
                    <strong className="tabular-nums">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Delivery</span>
                    <strong className="text-[#14532d] tabular-nums">
                      {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                    </strong>
                  </div>
                  <div className="mt-1 flex justify-between border-t border-[#e5ebe6] pt-2 text-sm font-black text-[#17231b]">
                    <span>Total</span>
                    <span className="tabular-nums">
                      ₹{grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {subtotal > 0 && subtotal < 499 && (
                    <p className="mt-1.5 text-[10px] font-medium text-[#f97316] tabular-nums">
                      FREE Delivery के लिए ₹{499 - subtotal} का सामान और जोड़ें।
                    </p>
                  )}
                </div>

                {cartNotice && (
                  <p role="alert" className="mt-2 text-xs text-rose-600">
                    {cartNotice}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleProceedToCheckout}
                  className="mt-3 w-full rounded-xl bg-[#f97316] py-3 text-xs font-bold text-white transition-colors hover:bg-[#ea580c]"
                >
                  Proceed to Checkout →
                </button>
              </>
            ) : (
              <div className="py-12 text-center text-xs text-[#718078]">
                <ShoppingCart className="mx-auto mb-2 h-8 w-8 text-[#14532d]/40" />
                आपका Basket खाली है। शॉपिंग शुरू करें!
                {cartNotice && (
                  <p role="alert" className="mt-2 font-semibold text-rose-600">
                    {cartNotice}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCheckoutOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e5ebe6] pb-3">
              <div>
                <h2 className="font-display text-base font-bold text-[#17231b]">
                  Checkout
                </h2>
                <p className="text-[11px] text-[#718078]">
                  अपनी डिलीवरी की जानकारी भरें। Total: ₹{grandTotal.toLocaleString('en-IN')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close checkout"
                className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmOrder} noValidate className="mt-3 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-bold text-[#17231b]">
                  पूरा नाम *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="अपना नाम लिखें"
                  className="w-full rounded-lg border border-[#e5ebe6] px-3 py-2 focus:border-[#16a34a] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#17231b]">
                  मोबाइल नंबर *
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10 अंकों का मोबाइल नंबर"
                  className="w-full rounded-lg border border-[#e5ebe6] px-3 py-2 focus:border-[#16a34a] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#17231b]">
                  पूरा पता *
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="मकान नंबर, गली, एरिया"
                  className="w-full rounded-lg border border-[#e5ebe6] px-3 py-2 focus:border-[#16a34a] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block font-bold text-[#17231b]">
                    Delivery Option
                  </label>
                  <select
                    value={deliveryOption}
                    onChange={(e) => setDeliveryOption(e.target.value)}
                    className="w-full rounded-lg border border-[#e5ebe6] bg-white px-2.5 py-2 focus:border-[#16a34a] focus:outline-none"
                  >
                    <option>Home Delivery</option>
                    <option>Store Pickup</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#17231b]">
                    Payment Method
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-lg border border-[#e5ebe6] bg-white px-2.5 py-2 focus:border-[#16a34a] focus:outline-none"
                  >
                    <option>Cash on Delivery</option>
                    <option>UPI (Demo Only)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#17231b]">
                  Order Notes (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="कोई विशेष निर्देश"
                  className="w-full rounded-lg border border-[#e5ebe6] px-3 py-2 focus:border-[#16a34a] focus:outline-none"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#14532d] py-3 font-bold text-white transition-colors hover:bg-[#16a34a]"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Confirm Demo Order &amp; Sync WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Confirmation Modal */}
      {completedOrder && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCompletedOrder(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
            <CheckCircle2
              className="mx-auto h-12 w-12 text-[#16a34a]"
              aria-hidden="true"
            />
            <h2 className="mt-3 font-display text-lg font-bold text-[#14532d]">
              Order Successful!
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#46544a]">
              धन्यवाद <strong>{completedOrder.name}</strong>!
              <br />
              Demo Order ID: <strong className="tabular-nums">{completedOrder.orderId}</strong>
              <br />
              Order Total:{' '}
              <strong className="tabular-nums">
                ₹{completedOrder.total.toLocaleString('en-IN')}
              </strong>
            </p>
            <p className="mt-2 text-[11px] text-[#718078]">
              यह वेबसाइट डेमो है और आपका ऑर्डर WhatsApp Bot simulator में भेज दिया गया है।
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={buildWhatsAppUrl(completedOrder.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#16a34a] py-2.5 text-xs font-bold text-white hover:bg-[#14532d]"
              >
                <span>असली WhatsApp पर भेजें →</span>
              </a>
              <button
                type="button"
                onClick={() => setCompletedOrder(null)}
                className="w-full rounded-xl bg-[#14532d] py-2.5 text-xs font-bold text-white hover:bg-[#102c1b]"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
