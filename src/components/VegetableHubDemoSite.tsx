import { useMemo, useState } from 'react';
import {
  Apple,
  Carrot,
  CheckCircle2,
  Leaf,
  Minus,
  Plus,
  Search,
  Send,
  ShoppingBasket,
  ShoppingCart,
  Sprout,
  Sunrise,
  Trash2,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface VegetableHubDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

type VegCategory = 'All' | 'Vegetables' | 'Fruits' | 'Daily';

interface VegProduct {
  id: number;
  name: string;
  price: number;
  cat: Exclude<VegCategory, 'All'>;
}

interface CartEntry {
  key: string;
  id: number;
  name: string;
  weight: number;
  qty: number;
  price: number;
}

const PRODUCTS: VegProduct[] = [
  { id: 1, name: 'आलू', price: 30, cat: 'Vegetables' },
  { id: 2, name: 'प्याज़', price: 35, cat: 'Vegetables' },
  { id: 3, name: 'टमाटर', price: 40, cat: 'Vegetables' },
  { id: 4, name: 'हरी मिर्च', price: 60, cat: 'Vegetables' },
  { id: 5, name: 'फूलगोभी', price: 40, cat: 'Vegetables' },
  { id: 6, name: 'पत्ता गोभी', price: 30, cat: 'Vegetables' },
  { id: 7, name: 'भिंडी', price: 50, cat: 'Vegetables' },
  { id: 8, name: 'बैंगन', price: 35, cat: 'Vegetables' },
  { id: 9, name: 'गाजर', price: 40, cat: 'Vegetables' },
  { id: 10, name: 'खीरा', price: 30, cat: 'Vegetables' },
  { id: 11, name: 'पालक', price: 25, cat: 'Daily' },
  { id: 12, name: 'धनिया', price: 20, cat: 'Daily' },
  { id: 13, name: 'सेब', price: 140, cat: 'Fruits' },
  { id: 14, name: 'केला', price: 60, cat: 'Fruits' },
  { id: 15, name: 'संतरा', price: 80, cat: 'Fruits' },
  { id: 16, name: 'अंगूर', price: 100, cat: 'Fruits' },
];

const WEIGHTS = [
  { label: '250 ग्राम', value: 0.25 },
  { label: '500 ग्राम', value: 0.5 },
  { label: '1 किलो', value: 1 },
];

const CATEGORY_TABS: { id: VegCategory; label: string }[] = [
  { id: 'All', label: 'सभी' },
  { id: 'Vegetables', label: 'सब्ज़ियाँ' },
  { id: 'Fruits', label: 'फल' },
  { id: 'Daily', label: 'रोज़मर्रा' },
];

function getCatIcon(cat: Exclude<VegCategory, 'All'>) {
  switch (cat) {
    case 'Fruits':
      return Apple;
    case 'Daily':
      return Sprout;
    default:
      return Carrot;
  }
}

function formatWeightLabel(weight: number): string {
  if (weight >= 1) return `${weight} किलो`;
  return `${Math.round(weight * 1000)} ग्राम`;
}

export function VegetableHubDemoSite({ onSubmitToBot }: VegetableHubDemoSiteProps) {
  const [selectedCategory, setSelectedCategory] = useState<VegCategory>('All');
  const [search, setSearch] = useState('');
  const [selectedWeights, setSelectedWeights] = useState<Record<number, number>>({});
  const [cart, setCart] = useState<CartEntry[]>([
    { key: '1-1', id: 1, name: 'आलू', weight: 1, qty: 1, price: 30 },
    { key: '3-0.5', id: 3, name: 'टमाटर', weight: 0.5, qty: 1, price: 40 },
  ]);
  const [cartError, setCartError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (selectedCategory === 'All' || p.cat === selectedCategory) &&
        (!q || p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q))
    );
  }, [selectedCategory, search]);

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const grandTotal = cart.reduce(
    (sum, item) => sum + item.price * item.weight * item.qty,
    0
  );

  function addToCart(product: VegProduct) {
    const weight = selectedWeights[product.id] ?? 0.25;
    const key = `${product.id}-${weight}`;
    setCartError('');
    setSubmittedMsg('');
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          weight,
          qty: 1,
          price: product.price,
        },
      ];
    });
    setToastMsg(`${product.name} (${formatWeightLabel(weight)}) जोड़ा गया`);
    window.setTimeout(() => setToastMsg(''), 1800);
  }

  function updateEntryQty(key: string, delta: number) {
    setSubmittedMsg('');
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function removeItem(key: string) {
    setSubmittedMsg('');
    setCart((prev) => prev.filter((item) => item.key !== key));
  }

  function handleCheckout() {
    if (cart.length === 0) {
      setCartError('कृपया पहले कोई प्रोडक्ट कार्ट में जोड़ें।');
      return;
    }

    setCartError('');
    const lines = cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} - ${formatWeightLabel(item.weight)} × ${item.qty} = ₹${(
          item.price *
          item.weight *
          item.qty
        ).toFixed(2)}`
    );
    const message = `नमस्ते Kashipur Vegetable Hub! मुझे ये सामान ऑर्डर करना है:\n\n${lines.join(
      '\n'
    )}\n\nकुल राशि: ₹${grandTotal.toFixed(
      2
    )}\n\nकृपया उपलब्धता और डिलीवरी कन्फर्म करें।`;

    setSubmittedMsg(message);
    onSubmitToBot(
      message,
      'Kashipur Customer',
      `${totalCount} items (₹${grandTotal.toFixed(2)})`
    );
  }

  return (
    <div className="bg-[#f5f8f5] text-[#1d3025]">
      {/* Gradient Green Top Header + Search Hero */}
      <header className="bg-gradient-to-br from-[#0c6335] to-[#21a45b] px-4 pt-4 pb-6 text-white shadow-sm sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 font-display text-lg font-black tracking-tight sm:text-xl">
              <Leaf className="h-5 w-5 text-[#ffce69]" aria-hidden="true" />
              <span>
                KASHIPUR <span className="text-[#ffce69]">VEGETABLE HUB</span>
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-white/90">
              Fresh Vegetables &amp; Fruits · Kashipur
            </p>
          </div>

          <a
            href="#kvh-cart"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-[#168447] shadow-xs transition-colors hover:bg-[#eaf8ef]"
          >
            <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cart</span>
            <span className="tabular-nums">{totalCount}</span>
          </a>
        </div>

        <div className="mt-5">
          <h1 className="font-display text-2xl font-bold leading-snug">
            ताज़ी सब्ज़ियाँ और फल,
            <br />
            अब आपके मोबाइल पर!
          </h1>
          <p className="mt-1.5 text-xs text-white/90">
            रोज़ाना ताज़ा सामान · सही रेट · आसान WhatsApp ऑर्डर
          </p>

          <div className="relative mt-4">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#168447]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="सब्ज़ी या फल खोजें..."
              aria-label="Search fresh vegetables and fruits"
              className="w-full rounded-xl bg-white py-3 pr-3.5 pl-10 text-xs text-[#1d3025] placeholder:text-[#6b7b71] focus:outline-none"
            />
          </div>
        </div>
      </header>

      {/* Official Kashipur Vegetable Hub Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#d5e3d8] bg-white p-0">
        <img
          src={STUDIO_IMAGES.vegetableHubBanner}
          alt="Kashipur Vegetable Hub — Best food and vegetable delivery service provider"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Main Storefront Content */}
      <main className="mx-auto max-w-3xl px-4 py-4">
        {/* Daily Notice */}
        <div className="flex items-start gap-2.5 rounded-xl border border-[#ffe0a0] bg-[#fff5df] p-3 text-xs leading-relaxed text-[#4f3807]">
          <Sunrise className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]" aria-hidden="true" />
          <div>
            <strong className="block">आज की ताज़ा रेट लिस्ट</strong>
            <span>
              नीचे दिए गए रेट केवल Demo हैं। वास्तविक कीमत और उपलब्धता दुकान से कन्फर्म करें।
            </span>
          </div>
        </div>

        {/* Catalogue Header + Category Pills */}
        <div className="mt-5 flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-[#103d29]">
            हमारा कैटलॉग
          </h2>
          {toastMsg && (
            <span className="text-[11px] font-bold text-[#168447]">{toastMsg}</span>
          )}
        </div>

        <div className="mt-2.5 flex gap-2 overflow-x-auto pb-2">
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-[#168447] bg-[#168447] text-white'
                    : 'border-[#d5e8d9] bg-white text-[#103d29] hover:border-[#168447]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filteredProducts.map((p) => {
              const Icon = getCatIcon(p.cat);
              const chosenWeight = selectedWeights[p.id] ?? 0.25;
              return (
                <div
                  key={p.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5ede6] bg-white shadow-2xs"
                >
                  <div className="grid h-20 place-items-center bg-gradient-to-br from-[#e5f7e9] to-[#f8fff9] text-[#168447]">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <div className="p-3">
                    <h3 className="font-display text-sm font-bold text-[#1d3025]">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-sm font-extrabold text-[#168447] tabular-nums">
                      ₹{p.price}{' '}
                      <span className="text-[10px] font-normal text-[#777]">/ किलो</span>
                    </p>

                    <select
                      value={chosenWeight}
                      onChange={(e) =>
                        setSelectedWeights((prev) => ({
                          ...prev,
                          [p.id]: Number(e.target.value),
                        }))
                      }
                      aria-label={`Select weight for ${p.name}`}
                      className="mt-2 w-full rounded-lg border border-[#dce6de] bg-white px-2 py-1.5 text-xs text-[#1d3025] focus:border-[#168447] focus:outline-none"
                    >
                      {WEIGHTS.map((w) => (
                        <option key={w.value} value={w.value}>
                          {w.label} (₹{(p.price * w.value).toFixed(2).replace(/\.00$/, '')})
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => addToCart(p)}
                      className="mt-2 w-full rounded-lg bg-[#168447] py-2 text-xs font-bold text-white transition-colors hover:bg-[#126f3c]"
                    >
                      + कार्ट में जोड़ें
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-10 text-center text-xs text-[#68786d]">
            कोई प्रोडक्ट नहीं मिला।
          </div>
        )}

        {/* Inline Cart Box */}
        <section
          id="kvh-cart"
          className="mt-6 rounded-2xl border border-[#e5ede6] bg-white p-4 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-[#edf2ed] pb-2.5">
            <h2 className="flex items-center gap-1.5 font-display text-base font-bold text-[#103d29]">
              <ShoppingBasket className="h-4 w-4 text-[#168447]" aria-hidden="true" />
              <span>आपका ऑर्डर ({totalCount})</span>
            </h2>
            <span className="text-xs font-semibold text-[#168447] tabular-nums">
              ₹{grandTotal.toFixed(2)}
            </span>
          </div>

          {cart.length > 0 ? (
            <div className="divide-y divide-[#edf2ed]">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-2 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#1d3025]">{item.name}</p>
                    <p className="text-[11px] text-[#6b7b71] tabular-nums">
                      {formatWeightLabel(item.weight)} × {item.qty}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateEntryQty(item.key, -1)}
                        aria-label={`Decrease quantity for ${item.name}`}
                        className="grid h-6 w-6 place-items-center rounded bg-[#eaf8ef] text-[#168447]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-bold tabular-nums">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateEntryQty(item.key, 1)}
                        aria-label={`Increase quantity for ${item.name}`}
                        className="grid h-6 w-6 place-items-center rounded bg-[#eaf8ef] text-[#168447]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-extrabold text-[#103d29] tabular-nums">
                      ₹{(item.price * item.weight * item.qty).toFixed(2)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      className="mt-1 inline-flex items-center gap-0.5 text-[11px] text-rose-600 hover:underline"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      <span>हटाएँ</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-6 text-center text-xs text-[#7a897e]">
              अभी आपका कार्ट खाली है।
            </div>
          )}

          <div className="mt-2 flex items-center justify-between border-t border-[#edf2ed] pt-3 text-sm font-extrabold text-[#103d29]">
            <span>कुल राशि</span>
            <span className="tabular-nums">₹{grandTotal.toFixed(2)}</span>
          </div>

          {cartError && (
            <p
              role="alert"
              className="mt-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
            >
              {cartError}
            </p>
          )}

          {submittedMsg && (
            <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              <div className="flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="h-4 w-4 text-[#168447]" aria-hidden="true" />
                <span>ऑर्डर लिस्ट WhatsApp Bot simulator में भेज दी गई है!</span>
              </div>
              <a
                href={buildWhatsAppUrl(submittedMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-block font-bold text-[#168447] underline"
              >
                असली WhatsApp पर खोलें →
              </a>
            </div>
          )}

          <button
            type="button"
            onClick={handleCheckout}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#20b95b] py-3 text-xs font-bold text-white transition-colors hover:bg-[#168447]"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp पर ऑर्डर करें</span>
          </button>

          <p className="mt-2 text-center text-[11px] text-[#7a897e]">
            ऑर्डर भेजने के बाद दुकान से उपलब्धता और डिलीवरी कन्फर्म करें।
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-6 bg-[#103d29] px-4 py-5 text-center text-[11px] leading-relaxed text-[#d7e9dd]">
        <p className="font-display text-sm font-bold text-white">
          Kashipur Vegetable Hub
        </p>
        <p className="mt-1">काशीपुर की ताज़गी, अब डिजिटल अंदाज़ में!</p>
        <p>Kashipur, Uttarakhand · Daily Fresh Stock – Morning Updates</p>
        <p className="mt-1 text-[#ffce69]">
          Website Demo by <strong>Shivay Growth Studio</strong>
        </p>
      </footer>
    </div>
  );
}
