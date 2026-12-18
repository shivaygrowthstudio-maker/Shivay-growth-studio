import { FormEvent, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Droplets,
  Flame,
  Gift,
  Milk,
  Minus,
  Package,
  Plus,
  Search,
  Send,
  ShoppingBasket,
  ShoppingCart,
  Trash2,
  Wheat,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface PrakashMartDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

interface GroceryProduct {
  id: number;
  name: string;
  cat: string;
  price: number;
  old: number;
  unit: string;
}

interface GroceryCombo {
  id: string;
  name: string;
  desc: string;
  price: number;
  old: number;
  items: number[];
}

const CATEGORIES = [
  'सभी',
  'आटा और चावल',
  'दालें',
  'तेल और घी',
  'मसाले',
  'स्नैक्स',
  'डेयरी',
  'ड्रिंक्स',
];

const PRODUCTS: GroceryProduct[] = [
  { id: 1, name: 'आटा (5 KG)', cat: 'आटा और चावल', price: 220, old: 250, unit: '5 KG' },
  { id: 2, name: 'बासमती चावल', cat: 'आटा और चावल', price: 180, old: 210, unit: '1 KG' },
  { id: 3, name: 'तूर दाल', cat: 'दालें', price: 145, old: 160, unit: '1 KG' },
  { id: 4, name: 'मूंग दाल', cat: 'दालें', price: 125, old: 140, unit: '1 KG' },
  { id: 5, name: 'रिफाइंड तेल', cat: 'तेल और घी', price: 145, old: 160, unit: '1 L' },
  { id: 6, name: 'देसी घी', cat: 'तेल और घी', price: 290, old: 320, unit: '500 ML' },
  { id: 7, name: 'हल्दी पाउडर', cat: 'मसाले', price: 45, old: 55, unit: '200 G' },
  { id: 8, name: 'लाल मिर्च', cat: 'मसाले', price: 55, old: 65, unit: '200 G' },
  { id: 9, name: 'नमकीन', cat: 'स्नैक्स', price: 35, old: 40, unit: '1 Pack' },
  { id: 10, name: 'बिस्किट', cat: 'स्नैक्स', price: 25, old: 30, unit: '1 Pack' },
  { id: 11, name: 'दूध', cat: 'डेयरी', price: 32, old: 35, unit: '500 ML' },
  { id: 12, name: 'जूस', cat: 'ड्रिंक्स', price: 45, old: 50, unit: '1 Pack' },
];

const COMBOS: GroceryCombo[] = [
  {
    id: 'c1',
    name: 'Basic Monthly Combo',
    desc: 'आटा 5 KG, चावल 5 KG, दाल 1 KG, तेल 1 L',
    price: 799,
    old: 899,
    items: [1, 2, 3, 5],
  },
  {
    id: 'c2',
    name: 'Family Grocery Combo',
    desc: 'आटा 10 KG, चावल 5 KG, दाल 2 KG, तेल 2 L',
    price: 1399,
    old: 1550,
    items: [1, 1, 2, 3, 3, 5, 5],
  },
  {
    id: 'c3',
    name: 'Kitchen Masala Combo',
    desc: 'हल्दी, लाल मिर्च, नमकीन और बिस्किट',
    price: 149,
    old: 180,
    items: [7, 8, 9, 10],
  },
  {
    id: 'c4',
    name: 'Smart Savings Pack',
    desc: 'आटा 5 KG, चावल 1 KG, तेल 1 L और घी 500 ML',
    price: 599,
    old: 675,
    items: [1, 2, 5, 6],
  },
];

function getProductIcon(cat: string) {
  switch (cat) {
    case 'आटा और चावल':
      return Wheat;
    case 'तेल और घी':
    case 'ड्रिंक्स':
      return Droplets;
    case 'मसाले':
      return Flame;
    case 'डेयरी':
      return Milk;
    case 'स्नैक्स':
      return Package;
    default:
      return ShoppingBasket;
  }
}

export function PrakashMartDemoSite({ onSubmitToBot }: PrakashMartDemoSiteProps) {
  const [activeCategory, setActiveCategory] = useState('सभी');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({ 1: 1, 3: 1 });
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [heroImgError, setHeroImgError] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (activeCategory === 'सभी' || p.cat === activeCategory) &&
        (!q || p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q))
    );
  }, [activeCategory, search]);

  const totalCount = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const selectedProducts = PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0);
  const subtotal = selectedProducts.reduce(
    (sum, p) => sum + p.price * (cart[p.id] ?? 0),
    0
  );
  const deliveryCharge = subtotal === 0 ? 0 : subtotal >= 499 ? 0 : 30;
  const grandTotal = subtotal + deliveryCharge;

  function showToast(msg: string) {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(''), 2000);
  }

  function addToCart(id: number) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    const item = PRODUCTS.find((p) => p.id === id);
    if (item) showToast(`${item.name} कार्ट में जोड़ा गया`);
  }

  function addCombo(combo: GroceryCombo) {
    setCart((prev) => {
      const next = { ...prev };
      combo.items.forEach((pid) => {
        next[pid] = (next[pid] ?? 0) + 1;
      });
      return next;
    });
    showToast(`${combo.name} कार्ट में जोड़ा गया!`);
  }

  function changeQty(id: number, delta: number) {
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

  function handlePlaceOrder(e: FormEvent) {
    e.preventDefault();
    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.trim();
    const cleanAddress = customerAddress.trim();

    if (totalCount === 0) {
      setFormError('पहले कार्ट में सामान जोड़ें।');
      return;
    }
    if (!cleanName || !/^[6-9]\d{9}$/.test(cleanPhone) || !cleanAddress) {
      setFormError('कृपया नाम, सही 10 अंकों का मोबाइल नंबर और पूरा पता भरें।');
      return;
    }

    setFormError('');
    const lines = selectedProducts.map(
      (p) => `${p.name} x ${cart[p.id]} = ₹${(p.price * cart[p.id]).toLocaleString('en-IN')}`
    );
    const formatted = `नया ऑर्डर - PRAKASH MART\nग्राहक: ${cleanName}\nमोबाइल: ${cleanPhone}\nपता: ${cleanAddress}\n\nऑर्डर:\n${lines.join(
      '\n'
    )}\n\nSubtotal: ₹${subtotal.toLocaleString('en-IN')}\nDelivery: ${
      deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`
    }\nTotal: ₹${grandTotal.toLocaleString('en-IN')}`;

    setSubmittedMsg(formatted);
    onSubmitToBot(formatted, cleanName, `${totalCount} items (₹${grandTotal.toLocaleString('en-IN')})`);
  }

  return (
    <div className="relative overflow-hidden bg-[#f6f8f5] text-[#17251b]">
      {/* Sticky Green Store Header */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 bg-[#146b3a] px-4 py-3 text-white shadow-xs">
        <div>
          <p className="font-display text-base font-extrabold tracking-tight">
            PRAKASH <span className="text-[#ffd166]">MART</span>
          </p>
          <p className="text-[10px] text-[#e0f4e5]">
            आपका भरोसेमंद ऑनलाइन किराना और जनरल स्टोर
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#146b3a] shadow-xs transition-colors hover:bg-[#eaf7ee]"
        >
          <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Cart</span>
          <span className="tabular-nums">({totalCount})</span>
        </button>
      </header>

      {/* Official Prakash Mart Grocery Storefront Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#dce8de] bg-white p-0">
        <img
          src={STUDIO_IMAGES.prakashMartBanner}
          alt="Prakash Mart Grocery — Quality, Variety, Value Neighborhood Store"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Hero Banner */}
      <div className="mx-3 mt-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#12572f] to-[#279b58] p-5 text-white sm:mx-4">
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <h1 className="font-display text-2xl font-extrabold leading-tight">
              हर दिन की खरीदारी अब होगी आसान!
            </h1>
            <p className="mt-1.5 text-xs text-[#e0f4e5]">
              ताज़ा किराना · शानदार कीमतें · ₹499+ पर फ्री होम डिलीवरी
            </p>
            <a
              href="#pm-products"
              className="mt-4 inline-flex items-center rounded-full bg-[#ffb52e] px-4 py-2 text-xs font-bold text-[#263322] transition-colors hover:bg-[#ffc34d]"
            >
              अभी खरीदारी करें →
            </a>
          </div>
          <div className="hidden overflow-hidden rounded-xl sm:col-span-4 sm:block">
            {!heroImgError ? (
              <img
                src={STUDIO_IMAGES.retail}
                alt="Prakash Mart grocery and daily staples store"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-28 w-full rounded-xl object-cover"
              />
            ) : (
              <div className="grid h-28 place-items-center rounded-xl bg-white/15">
                <ShoppingBasket className="h-10 w-10 text-[#ffd166]" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mx-3 mt-3 sm:mx-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#68766c]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="सामान खोजें... जैसे आटा, चावल, तेल"
            aria-label="Search grocery items"
            className="w-full rounded-xl border border-[#dce5dc] bg-white py-2.5 pr-3 pl-9 text-xs text-[#17251b] focus:border-[#146b3a] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="px-3 pt-4 sm:px-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-[#17251b]">
            Shop By Category
          </h2>
          {toastMsg && (
            <span className="text-[11px] font-bold text-[#146b3a]">{toastMsg}</span>
          )}
        </div>

        <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                activeCategory === cat
                  ? 'border-[#146b3a] bg-[#146b3a] text-white'
                  : 'border-[#dce8de] bg-white text-[#304735] hover:border-[#146b3a]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Monthly Savings Offer Card */}
      <div className="mx-3 mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#fff3dc] p-3.5 sm:mx-4">
        <div>
          <h3 className="flex items-center gap-1.5 font-display text-xs font-bold text-[#754500]">
            <Gift className="h-4 w-4 text-[#ff9f1c]" aria-hidden="true" />
            <span>Monthly Savings Combo</span>
          </h3>
          <p className="mt-0.5 text-[11px] text-[#745e3b]">
            महीने भर का राशन एक साथ खरीदें और समय व पैसे दोनों बचाएं!
          </p>
        </div>
        <a
          href="#pm-combos"
          className="rounded-lg bg-[#ff9f1c] px-3 py-1.5 text-xs font-bold text-[#263322] hover:bg-[#f09310]"
        >
          देखें →
        </a>
      </div>

      {/* Best Sellers Products Grid */}
      <section id="pm-products" className="px-3 py-4 sm:px-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-[#17251b]">
            Best Sellers
          </h2>
          <span className="text-[11px] font-medium text-[#146b3a]">
            लोकप्रिय प्रोडक्ट
          </span>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {filteredProducts.map((p) => {
              const Icon = getProductIcon(p.cat);
              const qtyInCart = cart[p.id] ?? 0;
              return (
                <div
                  key={p.id}
                  className="flex flex-col justify-between rounded-xl border border-[#e3ece4] bg-white p-3 shadow-2xs"
                >
                  <div>
                    <div className="grid h-14 place-items-center rounded-lg bg-[#eaf7ee] text-[#146b3a]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-2 text-xs font-bold text-[#17251b]">
                      {p.name}
                    </h3>
                    <p className="mt-0.5 text-[10px] text-[#68766c]">
                      {p.unit} · {p.cat}
                    </p>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="font-display text-sm font-extrabold text-[#146b3a] tabular-nums">
                        ₹{p.price}
                      </span>
                      <span className="text-[10px] text-[#999] line-through tabular-nums">
                        ₹{p.old}
                      </span>
                    </div>
                  </div>

                  {qtyInCart === 0 ? (
                    <button
                      type="button"
                      onClick={() => addToCart(p.id)}
                      className="mt-2.5 w-full rounded-lg border border-[#146b3a] bg-white py-1.5 text-[11px] font-bold text-[#146b3a] transition-colors hover:bg-[#146b3a] hover:text-white"
                    >
                      + Add to Cart
                    </button>
                  ) : (
                    <div className="mt-2.5 flex items-center justify-between rounded-lg bg-[#146b3a] px-2 py-1 text-white">
                      <button
                        type="button"
                        onClick={() => changeQty(p.id, -1)}
                        aria-label={`Remove one ${p.name}`}
                        className="p-0.5"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-xs font-bold tabular-nums">{qtyInCart}</span>
                      <button
                        type="button"
                        onClick={() => changeQty(p.id, 1)}
                        aria-label={`Add one ${p.name}`}
                        className="p-0.5"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="py-6 text-center text-xs text-[#68766c]">
            कोई सामान नहीं मिला।
          </p>
        )}
      </section>

      {/* Monthly Saving Combos */}
      <section id="pm-combos" className="px-3 pb-5 sm:px-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-[#17251b]">
            Monthly Saving Combos
          </h2>
          <span className="text-[11px] font-medium text-[#146b3a]">खास बचत पैक</span>
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {COMBOS.map((combo) => (
            <div
              key={combo.id}
              className="flex flex-col justify-between rounded-xl border border-[#e3ece4] bg-white p-3.5"
            >
              <div>
                <h3 className="font-display text-xs font-bold text-[#17251b]">
                  {combo.name}
                </h3>
                <p className="mt-1 text-[11px] text-[#68766c]">{combo.desc}</p>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-display text-sm font-extrabold text-[#146b3a] tabular-nums">
                    ₹{combo.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-[#999] line-through tabular-nums">
                    ₹{combo.old.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => addCombo(combo)}
                className="mt-2.5 w-full rounded-lg bg-[#146b3a] py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#10552e]"
              >
                Combo Add करें
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#143d27] px-4 py-4 text-center text-[11px] text-[#d3e5d8]">
        <p className="font-display text-sm font-bold text-white">PRAKASH MART</p>
        <p className="mt-1">Kashipur, Uttarakhand · Home Delivery Available</p>
        <p className="mt-1 text-[#ffd166]">
          © 2026 Prakash Mart · Website Demo by Shivay Growth Studio
        </p>
      </footer>

      {/* Cart & Checkout Slide-Over Drawer */}
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
          className="fixed inset-0 z-40 flex justify-end bg-black/60"
        >
          <div className="h-full w-full max-w-sm overflow-y-auto bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="font-display text-base font-bold text-[#17251b]">
                आपका कार्ट ({totalCount})
              </h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart drawer"
                className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedProducts.length > 0 ? (
              <>
                <div className="divide-y divide-slate-100">
                  {selectedProducts.map((p) => {
                    const qty = cart[p.id] ?? 0;
                    return (
                      <div
                        key={p.id}
                        className="flex items-center justify-between gap-2 py-2.5 text-xs"
                      >
                        <div>
                          <p className="font-bold text-[#17251b]">{p.name}</p>
                          <p className="text-[11px] text-[#68766c] tabular-nums">
                            ₹{p.price} / {p.unit}
                          </p>
                          <div className="mt-1.5 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => changeQty(p.id, -1)}
                              className="grid h-6 w-6 place-items-center rounded bg-[#eaf7ee] font-bold text-[#146b3a]"
                            >
                              −
                            </button>
                            <span className="font-bold tabular-nums">{qty}</span>
                            <button
                              type="button"
                              onClick={() => changeQty(p.id, 1)}
                              className="grid h-6 w-6 place-items-center rounded bg-[#eaf7ee] font-bold text-[#146b3a]"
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
                        <span className="font-bold text-[#17251b] tabular-nums">
                          ₹{(p.price * qty).toLocaleString('en-IN')}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Order Summary */}
                <div className="mt-3 rounded-xl bg-[#f4f8f4] p-3 text-xs">
                  <div className="flex justify-between py-1">
                    <span>Subtotal</span>
                    <strong className="tabular-nums">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Delivery Charge</span>
                    <strong className="text-[#146b3a] tabular-nums">
                      {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                    </strong>
                  </div>
                  <div className="mt-1 flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-[#17251b]">
                    <span>Total Amount</span>
                    <span className="tabular-nums">
                      ₹{grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] text-[#68766c]">
                    ₹499 या उससे अधिक की खरीदारी पर फ्री डिलीवरी।
                  </p>
                </div>

                {/* Delivery Checkout Form */}
                <form onSubmit={handlePlaceOrder} noValidate className="mt-4 space-y-2.5">
                  <h3 className="font-display text-xs font-bold text-[#17251b]">
                    Delivery Details
                  </h3>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="आपका पूरा नाम *"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#146b3a] focus:outline-none"
                  />
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="10 अंकों का मोबाइल नंबर *"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#146b3a] focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="पूरा डिलीवरी पता, एरिया और पिन कोड *"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#146b3a] focus:outline-none"
                  />

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs text-rose-700"
                    >
                      {formError}
                    </p>
                  )}

                  {submittedMsg && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-xs text-emerald-900">
                      <div className="flex items-center gap-1 font-bold">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>ऑर्डर WhatsApp बॉट में भेज दिया गया!</span>
                      </div>
                      <a
                        href={buildWhatsAppUrl(submittedMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-block font-bold text-[#146b3a] underline"
                      >
                        असली WhatsApp पर भेजें →
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#168b45] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#127037]"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp पर Order करें →</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="py-12 text-center text-xs text-[#68766c]">
                <ShoppingBasket className="mx-auto mb-2 h-8 w-8 text-[#146b3a]/50" />
                आपका कार्ट खाली है। अपनी खरीदारी शुरू करें!
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
