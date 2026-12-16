import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Plus, RotateCcw, Trash2, X } from 'lucide-react';

interface CrumbFlowDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

type OccasionType = 'Birthday' | 'Anniversary' | 'Kids Party' | 'Surprise Gift';
type DietaryType = 'Eggless' | 'Sugar-Free' | 'Classic';
type WeightOption = '0.5' | '1';

interface CrumbProduct {
  id: string;
  name: string;
  occasion: OccasionType;
  dietary: DietaryType;
  priceHalfKg: number;
  readyToday: boolean;
  stockLeft: number;
  prepNote: string;
  emoji: string;
}

interface CrumbAppData {
  settings: {
    slotsLeft: number;
    cutoffTime: string;
    whatsappNumber: string;
  };
  products: CrumbProduct[];
}

const STORAGE_KEY = 'crumbflow_bakery_saas_v1';

const DEFAULT_DATA: CrumbAppData = {
  settings: {
    slotsLeft: 4,
    cutoffTime: '6:00 PM',
    whatsappNumber: '919876543210',
  },
  products: [
    {
      id: 'cake-1',
      name: 'Belgian Chocolate Truffle Cake',
      occasion: 'Birthday',
      dietary: 'Eggless',
      priceHalfKg: 650,
      readyToday: true,
      stockLeft: 4,
      prepNote: 'Fresh morning batch • Ganache glazed',
      emoji: '🍫',
    },
    {
      id: 'cake-2',
      name: 'Red Velvet Cream Cheese Heart Cake',
      occasion: 'Anniversary',
      dietary: 'Eggless',
      priceHalfKg: 750,
      readyToday: true,
      stockLeft: 2,
      prepNote: 'Includes gold anniversary topper',
      emoji: '❤️',
    },
    {
      id: 'cake-3',
      name: 'Rainbow Sprinkle Funfetti Cake',
      occasion: 'Kids Party',
      dietary: 'Eggless',
      priceHalfKg: 600,
      readyToday: true,
      stockLeft: 3,
      prepNote: 'Vanilla bean sponge + white choc curls',
      emoji: '🦄',
    },
    {
      id: 'cake-4',
      name: 'Assorted Brownie & Jar Gift Hamper',
      occasion: 'Surprise Gift',
      dietary: 'Eggless',
      priceHalfKg: 550,
      readyToday: true,
      stockLeft: 5,
      prepNote: 'Ribbon-wrapped box of 4 treats',
      emoji: '🎁',
    },
    {
      id: 'cake-5',
      name: 'Dark Cocoa Almond Keto-Friendly Cake',
      occasion: 'Birthday',
      dietary: 'Sugar-Free',
      priceHalfKg: 850,
      readyToday: true,
      stockLeft: 2,
      prepNote: 'Sweetened with stevia & roasted almonds',
      emoji: '🌿',
    },
    {
      id: 'cake-6',
      name: 'Classic French Opera Pastry Box',
      occasion: 'Surprise Gift',
      dietary: 'Classic',
      priceHalfKg: 700,
      readyToday: false,
      stockLeft: 0,
      prepNote: 'Almond sponge & espresso buttercream',
      emoji: '☕',
    },
    {
      id: 'cake-7',
      name: 'Sugar-Free Berry & Vanilla Celebration Cake',
      occasion: 'Anniversary',
      dietary: 'Sugar-Free',
      priceHalfKg: 820,
      readyToday: true,
      stockLeft: 1,
      prepNote: 'Zero refined sugar • Fresh berry compote',
      emoji: '🍓',
    },
    {
      id: 'cake-8',
      name: 'Choco-Chip Dino Theme Bento & Cupcakes',
      occasion: 'Kids Party',
      dietary: 'Classic',
      priceHalfKg: 680,
      readyToday: false,
      stockLeft: 0,
      prepNote: 'Requires 24-hour advance slot',
      emoji: '🦖',
    },
  ],
};

const OCCASIONS: ('All' | OccasionType)[] = [
  'All',
  'Birthday',
  'Anniversary',
  'Kids Party',
  'Surprise Gift',
];
const DIETARIES: ('All' | DietaryType)[] = ['All', 'Eggless', 'Sugar-Free', 'Classic'];

function getPriceForWeight(baseHalfKg: number, weight: WeightOption): number {
  if (weight === '1') {
    return Math.round((baseHalfKg * 1.85) / 10) * 10;
  }
  return baseHalfKg;
}

export function CrumbFlowDemoSite({ onSubmitToBot }: CrumbFlowDemoSiteProps) {
  const [appData, setAppData] = useState<CrumbAppData>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.settings && Array.isArray(parsed.products)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_DATA;
  });

  const [activeView, setActiveView] = useState<'customer' | 'admin'>('customer');
  const [occasionFilter, setOccasionFilter] = useState<'All' | OccasionType>('All');
  const [dietaryFilter, setDietaryFilter] = useState<'All' | DietaryType>('All');
  const [readyTodayOnly, setReadyTodayOnly] = useState(true);
  const [selectedWeights, setSelectedWeights] = useState<Record<string, WeightOption>>({});

  const [modalProduct, setModalProduct] = useState<CrumbProduct | null>(null);
  const [orderForm, setOrderForm] = useState({
    customerName: '',
    slot: 'Express (Within 2 Hours)',
    cakeMessage: '',
  });

  const [newProductForm, setNewProductForm] = useState({
    name: '',
    occasion: 'Birthday' as OccasionType,
    dietary: 'Eggless' as DietaryType,
    price: '',
    stock: '3',
  });

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch {
      // ignore storage errors
    }
  }, [appData]);

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  }

  const filteredProducts = useMemo(() => {
    return appData.products.filter((item) => {
      if (occasionFilter !== 'All' && item.occasion !== occasionFilter) return false;
      if (dietaryFilter !== 'All' && item.dietary !== dietaryFilter) return false;
      if (readyTodayOnly && (!item.readyToday || item.stockLeft <= 0)) return false;
      return true;
    });
  }, [appData.products, occasionFilter, dietaryFilter, readyTodayOnly]);

  const hasCustomFilters = occasionFilter !== 'All' || dietaryFilter !== 'All' || !readyTodayOnly;
  const readyCount = appData.products.filter((p) => p.readyToday && p.stockLeft > 0).length;

  function resetCustomerFilters() {
    setOccasionFilter('All');
    setDietaryFilter('All');
    setReadyTodayOnly(true);
  }

  function buildOrderSlipText(product: CrumbProduct): string {
    const weight = selectedWeights[product.id] || '0.5';
    const price = getPriceForWeight(product.priceHalfKg, weight);
    const isAvailableToday = product.readyToday && product.stockLeft > 0;
    const customerName = orderForm.customerName.trim() || 'Guest Customer';
    const cakeMsg = orderForm.cakeMessage.trim();

    return [
      '🎂 *NEW EXPRESS BAKERY ORDER*',
      '-----------------------------',
      `*Item:* ${product.name}`,
      `*Occasion:* ${product.occasion}`,
      `*Dietary:* ${product.dietary}`,
      `*Weight:* ${weight} kg`,
      `*Dispatch:* ${isAvailableToday ? 'Ready Today (Same-Day)' : 'Next-Day Pre-Order'}`,
      `*Preferred Slot:* ${orderForm.slot}`,
      cakeMsg ? `*Cake / Card Note:* "${cakeMsg}"` : '*Cake / Card Note:* None',
      `*Estimated Total:* ₹${price}`,
      '-----------------------------',
      `*Customer:* ${customerName}`,
      'Please confirm availability & share UPI link!',
    ].join('\n');
  }

  async function copyOrderSlip() {
    if (!modalProduct) return;
    const text = buildOrderSlipText(modalProduct);
    try {
      await navigator.clipboard.writeText(text);
      showToast('Order summary copied to clipboard');
    } catch {
      showToast('Order summary ready to send');
    }
  }

  function handleConfirmWhatsappOrder() {
    if (!modalProduct) return;
    const slip = buildOrderSlipText(modalProduct);
    const weight = selectedWeights[modalProduct.id] || '0.5';
    const price = getPriceForWeight(modalProduct.priceHalfKg, weight);
    const name = orderForm.customerName.trim() || 'Express Customer';
    onSubmitToBot(slip, name, `${modalProduct.name} (${weight} kg · ₹${price})`);
    setModalProduct(null);
    setOrderForm({ customerName: '', slot: 'Express (Within 2 Hours)', cakeMessage: '' });
    showToast('Express order sent to WhatsApp Bot!');
  }

  function handleAddProduct(e: FormEvent) {
    e.preventDefault();
    const name = newProductForm.name.trim();
    if (!name) return;
    const priceHalfKg = parseInt(newProductForm.price, 10) || 650;
    const stockLeft = Math.max(0, parseInt(newProductForm.stock, 10) || 0);
    const emojiMap: Record<OccasionType, string> = {
      Birthday: '🎂',
      Anniversary: '💝',
      'Kids Party': '🧁',
      'Surprise Gift': '🎁',
    };

    const newItem: CrumbProduct = {
      id: `cake-${Date.now()}`,
      name,
      occasion: newProductForm.occasion,
      dietary: newProductForm.dietary,
      priceHalfKg,
      readyToday: stockLeft > 0,
      stockLeft,
      prepNote: 'Freshly added to today’s counter',
      emoji: emojiMap[newProductForm.occasion] || '🎂',
    };

    setAppData((prev) => ({
      ...prev,
      products: [newItem, ...prev.products],
    }));
    setNewProductForm({
      name: '',
      occasion: 'Birthday',
      dietary: 'Eggless',
      price: '',
      stock: '3',
    });
    showToast(`Added "${name}" to storefront`);
  }

  function toggleItemReadyToday(id: string) {
    setAppData((prev) => ({
      ...prev,
      products: prev.products.map((item) => {
        if (item.id !== id) return item;
        const nextReady = !item.readyToday;
        const nextStock = nextReady && item.stockLeft === 0 ? 2 : item.stockLeft;
        showToast(`${item.name}: ${nextReady ? 'Live for Today' : 'Hidden from Today'}`);
        return { ...item, readyToday: nextReady, stockLeft: nextStock };
      }),
    }));
  }

  function adjustItemStock(id: string, delta: number) {
    setAppData((prev) => ({
      ...prev,
      products: prev.products.map((item) => {
        if (item.id !== id) return item;
        const nextStock = Math.max(0, Math.min(99, item.stockLeft + delta));
        const nextReady = nextStock === 0 ? false : delta > 0 ? true : item.readyToday;
        return { ...item, stockLeft: nextStock, readyToday: nextReady };
      }),
    }));
  }

  function deleteProduct(id: string) {
    setAppData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
    showToast('Item removed from menu');
  }

  return (
    <div className="relative min-h-[680px] bg-[#FDF8F3] font-sans text-[#3E2723]">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-white/10 bg-[#3E2723] px-4 py-2.5 text-xs font-medium text-white shadow-xl">
          <Check className="h-3.5 w-3.5 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Sticky Top Mode Switcher Bar */}
      <header className="sticky top-0 z-30 bg-[#3E2723] text-[#FDF8F3] shadow-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#B83358] text-lg font-bold text-white shadow-xs">
              🎂
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-white">CrumbFlow</span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-amber-200 uppercase">
                  SaaS MVP
                </span>
              </div>
              <p className="hidden text-[11px] text-amber-100/80 sm:block">
                Same-Day Occasion Storefront &amp; Daily Stock Widget
              </p>
            </div>
          </div>

          <nav className="flex items-center rounded-xl border border-white/10 bg-black/25 p-1">
            <button
              type="button"
              onClick={() => setActiveView('customer')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeView === 'customer'
                  ? 'bg-[#B83358] text-white shadow-xs'
                  : 'text-amber-100/85 hover:text-white'
              }`}
            >
              Customer Storefront
            </button>
            <button
              type="button"
              onClick={() => setActiveView('admin')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeView === 'admin'
                  ? 'bg-[#B83358] text-white shadow-xs'
                  : 'text-amber-100/85 hover:text-white'
              }`}
            >
              Bakery Owner Admin
            </button>
          </nav>
        </div>
      </header>

      {/* VIEW 1: CUSTOMER STOREFRONT */}
      {activeView === 'customer' && (
        <main className="mx-auto max-w-6xl px-4 py-6">
          {/* Header & Live Slot Banner */}
          <section className="mb-6 rounded-2xl border border-amber-900/10 bg-white p-5 shadow-xs">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="mb-1 text-xs font-semibold tracking-wider text-[#B83358] uppercase">
                  Sweet Hearth Artisanal Bakery
                </p>
                <h1 className="font-display text-2xl font-bold text-[#3E2723] sm:text-3xl">
                  Quick Occasion Finder
                </h1>
                <p className="mt-1 text-xs text-[#6D4C41] sm:text-sm">
                  Find cakes &amp; gift boxes ready for same-day celebration in under 60 seconds.
                </p>
              </div>

              <div
                className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 ${
                  appData.settings.slotsLeft > 0
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-amber-200 bg-amber-50 text-amber-950'
                }`}
              >
                <span className="relative flex h-3 w-3">
                  {appData.settings.slotsLeft > 0 && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span
                    className={`relative inline-flex h-3 w-3 rounded-full ${
                      appData.settings.slotsLeft > 0 ? 'bg-emerald-600' : 'bg-amber-500'
                    }`}
                  />
                </span>
                <div>
                  <p className="text-xs font-bold">
                    {appData.settings.slotsLeft > 0
                      ? `Same-Day Delivery Open • ${appData.settings.slotsLeft} Slot${
                          appData.settings.slotsLeft === 1 ? '' : 's'
                        } Left Today`
                      : 'Today Delivery Slots Full • Store Pickup Open'}
                  </p>
                  <p className="text-[11px] opacity-85">
                    {appData.settings.slotsLeft > 0
                      ? `Order before ${appData.settings.cutoffTime} for guaranteed today dispatch`
                      : 'Next delivery slot opens tomorrow morning'}
                  </p>
                </div>
              </div>
            </div>

            {/* 3-Step Filter Bar */}
            <div className="mt-5 space-y-4 border-t border-amber-900/10 pt-4">
              <div>
                <span className="mb-2 block text-[11px] font-bold tracking-wider text-[#6D4C41] uppercase">
                  Step 1: What&apos;s the occasion?
                </span>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {OCCASIONS.map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setOccasionFilter(occ)}
                      className={`rounded-full border px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
                        occasionFilter === occ
                          ? 'border-[#3E2723] bg-[#3E2723] text-white'
                          : 'border-amber-900/15 bg-[#FDF8F3] text-[#3E2723] hover:bg-[#F5ECE2]'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                  <span className="mb-2 block text-[11px] font-bold tracking-wider text-[#6D4C41] uppercase">
                    Step 2: Dietary preference
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {DIETARIES.map((diet) => (
                      <button
                        key={diet}
                        type="button"
                        onClick={() => setDietaryFilter(diet)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          dietaryFilter === diet
                            ? 'border-[#B83358] bg-[#B83358] text-white'
                            : 'border-amber-900/15 bg-white text-[#3E2723] hover:bg-[#F5ECE2]'
                        }`}
                      >
                        {diet === 'Eggless' ? '🟢 ' : ''}
                        {diet}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-xl border border-amber-900/10 bg-[#F5ECE2]/80 px-4 py-2.5 sm:justify-start">
                  <div>
                    <span className="block text-xs font-bold text-[#3E2723]">
                      Step 3: Ready Today / Same-Day Dispatch Only
                    </span>
                    <span className="block text-[11px] text-[#6D4C41]">
                      Hide out-of-stock or advance-only items
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={readyTodayOnly}
                    onClick={() => setReadyTodayOnly((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                      readyTodayOnly ? 'bg-[#B83358]' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                        readyTodayOnly ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Results Summary */}
          <div className="mb-4 flex items-center justify-between px-1">
            <p className="text-xs font-semibold text-[#3E2723] sm:text-sm">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'treat' : 'treats'}
              {readyTodayOnly ? ' ready for today dispatch' : ''}
            </p>
            {hasCustomFilters && (
              <button
                type="button"
                onClick={resetCustomerFilters}
                className="text-xs font-semibold text-[#B83358] underline hover:text-[#962344]"
              >
                Reset all filters
              </button>
            )}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-amber-900/10 bg-white p-10 text-center shadow-xs">
              <div className="mb-2 text-4xl">🧁</div>
              <h3 className="font-display text-lg font-bold text-[#3E2723]">
                No treats match this exact filter
              </h3>
              <p className="mx-auto mt-1 max-w-md text-xs text-[#6D4C41]">
                Try switching off &quot;Ready Today Only&quot; to view next-day pre-order cakes, or
                clear your dietary/occasion filter.
              </p>
              <button
                type="button"
                onClick={resetCustomerFilters}
                className="mt-4 rounded-xl bg-[#B83358] px-5 py-2 text-xs font-semibold text-white hover:bg-[#962344]"
              >
                Show All Available Items
              </button>
            </div>
          ) : (
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((item) => {
                const weight = selectedWeights[item.id] || '0.5';
                const price = getPriceForWeight(item.priceHalfKg, weight);
                const isAvailableToday = item.readyToday && item.stockLeft > 0;
                const dietStyle =
                  item.dietary === 'Eggless'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : item.dietary === 'Sugar-Free'
                    ? 'border-sky-200 bg-sky-50 text-sky-800'
                    : 'border-amber-200 bg-amber-50 text-amber-900';

                return (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-amber-900/10 bg-white shadow-xs transition-shadow hover:shadow-md"
                  >
                    <div>
                      <div className="border-b border-amber-900/10 bg-gradient-to-br from-[#F5ECE2] via-[#FDF8F3] to-amber-50 px-4 pt-4 pb-3.5">
                        <div className="mb-2.5 flex items-center justify-between gap-2">
                          <span className="rounded-full border border-amber-900/10 bg-white px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#3E2723] uppercase">
                            {item.occasion}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${dietStyle}`}
                          >
                            {item.dietary === 'Eggless' ? '● ' : ''}
                            {item.dietary}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-amber-900/10 bg-white text-2xl shadow-2xs">
                            {item.emoji}
                          </div>
                          <div>
                            <h3 className="font-display text-base leading-snug font-bold text-[#3E2723]">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-[11px] text-[#6D4C41]">{item.prepNote}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3.5 p-4">
                        <div className="flex items-center justify-between">
                          {isAvailableToday ? (
                            <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                              ⚡ Ready Today • {item.stockLeft} left
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                              🗓️ Next-Day Pre-Order
                            </span>
                          )}
                          <span className="text-lg font-bold text-[#3E2723]">₹{price}</span>
                        </div>

                        <div>
                          <span className="mb-1.5 block text-[10px] font-semibold tracking-wider text-[#6D4C41] uppercase">
                            Select Size
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedWeights((prev) => ({ ...prev, [item.id]: '0.5' }))
                              }
                              className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                                weight === '0.5'
                                  ? 'border-[#3E2723] bg-[#3E2723] text-white'
                                  : 'border-amber-900/15 bg-[#FDF8F3] text-[#3E2723] hover:bg-[#F5ECE2]'
                              }`}
                            >
                              0.5 kg (4–6 pax)
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedWeights((prev) => ({ ...prev, [item.id]: '1' }))
                              }
                              className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                                weight === '1'
                                  ? 'border-[#3E2723] bg-[#3E2723] text-white'
                                  : 'border-amber-900/15 bg-[#FDF8F3] text-[#3E2723] hover:bg-[#F5ECE2]'
                              }`}
                            >
                              1.0 kg (8–12 pax)
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-4">
                      <button
                        type="button"
                        onClick={() => setModalProduct(item)}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#B83358] px-4 py-2.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#962344]"
                      >
                        <span>Order via WhatsApp</span>
                        <span>→</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>
          )}
        </main>
      )}

      {/* VIEW 2: BAKERY OWNER ADMIN */}
      {activeView === 'admin' && (
        <main className="mx-auto max-w-6xl space-y-5 px-4 py-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#B83358] uppercase">
                Merchant Dashboard
              </span>
              <h1 className="font-display text-2xl font-bold text-[#3E2723]">
                Daily Same-Day Control Panel
              </h1>
              <p className="text-xs text-[#6D4C41]">
                Changes save automatically and update the Customer Storefront in real time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAppData(DEFAULT_DATA);
                showToast('Demo inventory & slots restored');
              }}
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-amber-900/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#6D4C41] hover:bg-[#F5ECE2] hover:text-[#3E2723]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Demo Data</span>
            </button>
          </div>

          {/* 1. Slot Capacity & Cutoff */}
          <section className="rounded-2xl border border-amber-900/10 bg-white p-5 shadow-2xs">
            <h2 className="mb-3.5 text-xs font-bold tracking-wider text-[#3E2723] uppercase">
              1. Today&apos;s Dispatch &amp; Delivery Slot Capacity
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-amber-900/10 bg-[#F5ECE2]/60 p-4">
                <span className="mb-2 block text-xs font-semibold text-[#6D4C41]">
                  Same-Day Delivery Slots Left
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const next = Math.max(0, appData.settings.slotsLeft - 1);
                      setAppData((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, slotsLeft: next },
                      }));
                      showToast(`Same-day slots updated to ${next}`);
                    }}
                    className="h-8 w-8 rounded-lg border border-amber-900/15 bg-white font-bold text-[#3E2723] hover:bg-[#F5ECE2]"
                  >
                    −
                  </button>
                  <span className="min-w-[2rem] text-center text-xl font-bold text-[#3E2723]">
                    {appData.settings.slotsLeft}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = Math.min(50, appData.settings.slotsLeft + 1);
                      setAppData((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, slotsLeft: next },
                      }));
                      showToast(`Same-day slots updated to ${next}`);
                    }}
                    className="h-8 w-8 rounded-lg border border-amber-900/15 bg-white font-bold text-[#3E2723] hover:bg-[#F5ECE2]"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-amber-900/10 bg-[#F5ECE2]/60 p-4">
                <label className="mb-2 block text-xs font-semibold text-[#6D4C41]">
                  Same-Day Cutoff Time
                  <input
                    value={appData.settings.cutoffTime}
                    onChange={(e) =>
                      setAppData((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, cutoffTime: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-amber-900/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#3E2723] outline-none focus:border-[#B83358]"
                  />
                </label>
              </div>

              <div className="rounded-xl border border-amber-900/10 bg-[#F5ECE2]/60 p-4">
                <label className="mb-2 block text-xs font-semibold text-[#6D4C41]">
                  Order WhatsApp (with 91)
                  <input
                    value={appData.settings.whatsappNumber}
                    onChange={(e) =>
                      setAppData((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, whatsappNumber: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-amber-900/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#3E2723] outline-none focus:border-[#B83358]"
                  />
                </label>
              </div>
            </div>
          </section>

          {/* 2. Quick Add Product */}
          <section className="rounded-2xl border border-amber-900/10 bg-white p-5 shadow-2xs">
            <h2 className="mb-3.5 text-xs font-bold tracking-wider text-[#3E2723] uppercase">
              2. Quick Add Same-Day Cake or Gift Box
            </h2>
            <form
              onSubmit={handleAddProduct}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6"
            >
              <label className="block text-xs font-semibold text-[#6D4C41] lg:col-span-2">
                Item Name *
                <input
                  required
                  value={newProductForm.name}
                  onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                  placeholder="e.g., Belgian Truffle Bento Cake"
                  className="mt-1 w-full rounded-xl border border-amber-900/15 px-3 py-2 text-xs font-normal"
                />
              </label>

              <label className="block text-xs font-semibold text-[#6D4C41]">
                Occasion *
                <select
                  value={newProductForm.occasion}
                  onChange={(e) =>
                    setNewProductForm({
                      ...newProductForm,
                      occasion: e.target.value as OccasionType,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-amber-900/15 bg-white px-2.5 py-2 text-xs font-normal"
                >
                  <option value="Birthday">Birthday</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Kids Party">Kids Party</option>
                  <option value="Surprise Gift">Surprise Gift</option>
                </select>
              </label>

              <label className="block text-xs font-semibold text-[#6D4C41]">
                Dietary *
                <select
                  value={newProductForm.dietary}
                  onChange={(e) =>
                    setNewProductForm({
                      ...newProductForm,
                      dietary: e.target.value as DietaryType,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-amber-900/15 bg-white px-2.5 py-2 text-xs font-normal"
                >
                  <option value="Eggless">Eggless</option>
                  <option value="Sugar-Free">Sugar-Free</option>
                  <option value="Classic">Classic</option>
                </select>
              </label>

              <label className="block text-xs font-semibold text-[#6D4C41]">
                0.5 kg Price (₹) *
                <input
                  required
                  type="number"
                  min={100}
                  step={10}
                  value={newProductForm.price}
                  onChange={(e) => setNewProductForm({ ...newProductForm, price: e.target.value })}
                  placeholder="650"
                  className="mt-1 w-full rounded-xl border border-amber-900/15 px-3 py-2 text-xs font-normal"
                />
              </label>

              <div className="flex items-end gap-2">
                <label className="w-20 text-xs font-semibold text-[#6D4C41]">
                  Stock
                  <input
                    required
                    type="number"
                    min={0}
                    max={99}
                    value={newProductForm.stock}
                    onChange={(e) =>
                      setNewProductForm({ ...newProductForm, stock: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-amber-900/15 px-2.5 py-2 text-xs font-normal"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex h-[34px] flex-1 items-center justify-center gap-1 rounded-xl bg-[#B83358] px-3 text-xs font-semibold text-white hover:bg-[#962344]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </form>
          </section>

          {/* 3. Daily Menu Availability & Stock Table */}
          <section className="overflow-hidden rounded-2xl border border-amber-900/10 bg-white shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-900/10 p-4">
              <div>
                <h2 className="text-xs font-bold tracking-wider text-[#3E2723] uppercase">
                  3. Daily Menu Availability &amp; Stock Counter
                </h2>
                <p className="text-[11px] text-[#6D4C41]">
                  Toggle &quot;Ready Today&quot; ON/OFF each morning and set exact same-day stock.
                </p>
              </div>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                {readyCount} of {appData.products.length} items live for today
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-amber-900/10 bg-[#F5ECE2]/60 text-[11px] font-bold tracking-wider text-[#6D4C41] uppercase">
                    <th className="px-4 py-3">Item</th>
                    <th className="px-3 py-3">Occasion &amp; Diet</th>
                    <th className="px-3 py-3">0.5 kg Price</th>
                    <th className="px-3 py-3">Ready Today</th>
                    <th className="px-3 py-3">Stock Left</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-900/10">
                  {appData.products.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FDF8F3]/70">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl">{item.emoji}</span>
                          <div>
                            <p className="font-bold text-[#3E2723]">{item.name}</p>
                            <p className="text-[11px] text-[#6D4C41]">{item.prepNote}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <span className="mr-1 rounded-full bg-[#F5ECE2] px-2 py-0.5 text-[10px] font-semibold text-[#3E2723]">
                          {item.occasion}
                        </span>
                        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                          {item.dietary}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-semibold text-[#3E2723]">
                        ₹{item.priceHalfKg}
                      </td>
                      <td className="px-3 py-3">
                        <button
                          type="button"
                          onClick={() => toggleItemReadyToday(item.id)}
                          aria-label="Toggle Ready Today"
                          className={`relative inline-flex h-5 w-10 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                            item.readyToday ? 'bg-emerald-600' : 'bg-gray-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
                              item.readyToday ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </td>
                      <td className="px-3 py-3">
                        <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-900/10 bg-[#F5ECE2]/70 px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => adjustItemStock(item.id, -1)}
                            className="h-6 w-6 rounded bg-white font-bold text-[#3E2723]"
                          >
                            −
                          </button>
                          <span className="w-5 text-center font-bold">{item.stockLeft}</span>
                          <button
                            type="button"
                            onClick={() => adjustItemStock(item.id, 1)}
                            className="h-6 w-6 rounded bg-white font-bold text-[#3E2723]"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => deleteProduct(item.id)}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Remove</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      )}

      {/* EXPRESS WHATSAPP ORDER MODAL */}
      {modalProduct && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalProduct(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-amber-900/15 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-amber-900/10 bg-[#F5ECE2] px-5 py-3.5">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#B83358] uppercase">
                  Same-Day Express Checkout
                </span>
                <h3 className="font-display text-lg font-bold text-[#3E2723]">
                  Customize &amp; Order via WhatsApp
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalProduct(null)}
                className="grid h-8 w-8 place-items-center rounded-full bg-white/80 text-[#3E2723] hover:bg-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[75vh] space-y-4 overflow-y-auto p-5">
              <div className="flex items-start justify-between gap-3 rounded-xl border border-amber-900/10 bg-[#FDF8F3] p-3.5">
                <div>
                  <div className="mb-1 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                      {modalProduct.occasion}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-900">
                      {modalProduct.dietary}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#3E2723]">{modalProduct.name}</h4>
                  <p className="mt-0.5 text-[11px] text-[#6D4C41]">
                    Size: {selectedWeights[modalProduct.id] || '0.5'} kg •{' '}
                    {modalProduct.readyToday && modalProduct.stockLeft > 0
                      ? 'Ready Today Dispatch'
                      : 'Next-Day Pre-Order'}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="text-base font-bold text-[#B83358]">
                    ₹
                    {getPriceForWeight(
                      modalProduct.priceHalfKg,
                      selectedWeights[modalProduct.id] || '0.5'
                    )}
                  </span>
                  <span className="block text-[10px] font-medium text-emerald-700">
                    {modalProduct.readyToday && modalProduct.stockLeft > 0
                      ? `${modalProduct.stockLeft} left today`
                      : 'Advance order'}
                  </span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-[#3E2723]">
                  Your Name *
                  <input
                    value={orderForm.customerName}
                    onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                    placeholder="e.g., Rohan Sharma"
                    className="mt-1 w-full rounded-xl border border-amber-900/20 px-3 py-2 text-xs font-normal outline-none focus:border-[#B83358]"
                  />
                </label>

                <label className="block text-xs font-semibold text-[#3E2723]">
                  Preferred Today Slot
                  <select
                    value={orderForm.slot}
                    onChange={(e) => setOrderForm({ ...orderForm, slot: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-amber-900/20 bg-white px-2.5 py-2 text-xs font-normal outline-none focus:border-[#B83358]"
                  >
                    <option value="Express (Within 2 Hours)">Express (Within 2 Hours)</option>
                    <option value="Evening (5:00 PM - 7:00 PM)">Evening (5:00 PM - 7:00 PM)</option>
                    <option value="Dinner Party (7:00 PM - 9:00 PM)">
                      Dinner Party (7:00 PM - 9:00 PM)
                    </option>
                    <option value="Store Pickup Today">Store Pickup Today</option>
                  </select>
                </label>
              </div>

              <label className="block text-xs font-semibold text-[#3E2723]">
                Message on Cake / Gift Card Note (Optional)
                <input
                  maxLength={60}
                  value={orderForm.cakeMessage}
                  onChange={(e) => setOrderForm({ ...orderForm, cakeMessage: e.target.value })}
                  placeholder="e.g., Happy Birthday Aarav! 🎂"
                  className="mt-1 w-full rounded-xl border border-amber-900/20 px-3 py-2 text-xs font-normal outline-none focus:border-[#B83358]"
                />
              </label>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-wider text-[#6D4C41] uppercase">
                    Live WhatsApp Order Slip Preview
                  </span>
                  <button
                    type="button"
                    onClick={copyOrderSlip}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B83358] hover:text-[#962344]"
                  >
                    <Copy className="h-3 w-3" />
                    <span>Copy Text</span>
                  </button>
                </div>
                <pre className="rounded-xl border border-black/10 bg-[#ECE5DD] p-3 font-sans text-[11px] leading-relaxed whitespace-pre-wrap text-gray-900">
                  {buildOrderSlipText(modalProduct)}
                </pre>
              </div>

              <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                <button
                  type="button"
                  onClick={handleConfirmWhatsappOrder}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1ebe5d]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Order on WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalProduct(null)}
                  className="rounded-xl border border-amber-900/20 px-4 py-2.5 text-xs font-semibold text-[#3E2723] hover:bg-[#F5ECE2]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-8 border-t border-amber-900/10 bg-white/70 px-4 py-4 text-center text-[11px] text-[#6D4C41]">
        CrumbFlow SaaS MVP • Built to solve last-minute cake &amp; gift confusion for local bakeries.
      </footer>
    </div>
  );
}
