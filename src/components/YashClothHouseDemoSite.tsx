import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  MessageSquare,
  Plus,
  Scissors,
  Shirt,
  Sparkles,
  Store,
} from 'lucide-react';
import { STUDIO_IMAGES } from '../data/demos';

interface ClothItem {
  id: string;
  name: string;
  category: 'saree' | 'suit' | 'lehenga' | 'fabrics';
  price: number;
  badge: string;
  desc: string;
  image: string;
}

const YASH_CLOTH_ITEMS: ClothItem[] = [
  {
    id: 'yc-1',
    name: 'Banarasi Silk Royal Saree',
    category: 'saree',
    price: 3499,
    badge: 'Festive Special',
    desc: 'Pure zari weaving Banarasi silk saree with rich pallu and matching blouse piece.',
    image: 'saree',
  },
  {
    id: 'yc-2',
    name: 'Designer Party Wear Georgette Saree',
    category: 'saree',
    price: 1899,
    badge: 'Trending',
    desc: 'Lightweight soft georgette saree with intricate stone and embroidery work.',
    image: 'saree',
  },
  {
    id: 'yc-3',
    name: 'Bridal Heavy Embroidered Lehenga',
    category: 'lehenga',
    price: 8999,
    badge: 'Bridal Exclusive',
    desc: 'Exclusive bridal lehenga set with heavy zardozi handwork, net dupatta andkankan.',
    image: 'lehenga',
  },
  {
    id: 'yc-4',
    name: 'Cotton Embroidered Patiyala Suit',
    category: 'suit',
    price: 1299,
    badge: 'Daily Ethnic',
    desc: 'Breathable pure cotton unstitched suit material with matching printed dupatta.',
    image: 'suit',
  },
  {
    id: 'yc-5',
    name: 'Lucknowi Chikankari Anarkali Suit',
    category: 'suit',
    price: 2499,
    badge: 'Handcrafted',
    desc: 'Authentic Lucknowi white thread embroidery on pastel modal cotton fabric.',
    image: 'suit',
  },
  {
    id: 'yc-6',
    name: 'Premium Shirting & Suiting Fabrics',
    category: 'fabrics',
    price: 650,
    badge: 'Gents Collection',
    desc: 'Wrinkle-free premium cotton shirting and PV suiting meter cloth for formal wear.',
    image: 'fabrics',
  },
];

export function YashClothHouseDemoSite({
  onSubmitToBot,
}: {
  onSubmitToBot: (formattedMsg: string, customerName: string, summary: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<'saree' | 'suit' | 'lehenga' | 'fabrics' | 'fitting'>('saree');
  const [cart, setCart] = useState<{ item: ClothItem; qty: number }[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [fittingDate, setFittingDate] = useState('');
  const [fittingTime, setFittingTime] = useState('11:00 AM');
  const [customNote, setCustomNote] = useState('');

  const filteredItems = YASH_CLOTH_ITEMS.filter((i) => activeTab === 'fitting' || i.category === activeTab);

  const addToCart = (item: ClothItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) => (c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.item.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const totalPrice = cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || cart.length === 0) return;

    const formatted = `नमस्ते Yash Cloth House! 🛍️\n\nऑर्डर/इन्क्वायरी विवरण:\nकस्टमर: ${customerName} (${customerPhone})\nपता: Sugar Factory Road, Kashipur (Front of Vaishali Colony)\n\nचुने गए वस्त्र:\n${cart.map((c) => `• ${c.qty} x ${c.item.name} — ₹${c.item.price * c.qty}`).join('\n')}\n\nकुल योग: ₹${totalPrice}\nनोट: ${customNote || 'Store visit / Home delivery'}\n\nकृपया स्टॉक और उपलब्धता कन्फर्म करें!`;

    onSubmitToBot(formatted, customerName, `${cart.length} items (₹${totalPrice})`);
  };

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !fittingDate) return;

    const formatted = `नमस्ते Yash Cloth House! ✂️\n\nबुटीक फिटिंग / शोरूम विज़िट बुकिंग:\nनाम: ${customerName} (${customerPhone})\nदिनांक: ${fittingDate} (${fittingTime})\nनोट: ${customNote || 'Bridal trial / custom tailoring'}\n\nकृपया अपॉइंटमेंट कन्फर्म करें!`;

    onSubmitToBot(formatted, customerName, `Fitting Appointment (${fittingDate})`);
  };

  return (
    <div className="bg-[#fffdf8] text-[#211715] min-h-[580px] w-full min-w-0 overflow-x-hidden dark:bg-[#070b14] dark:text-slate-100 flex flex-col font-sans">
      {/* Top Banner */}
      <div className="bg-[#6b1d1a] text-[#f5dfb1] px-3 sm:px-4 py-3 flex items-center justify-between gap-2 border-b border-[#8a2522]">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#c9a45c] text-[#1a0b0a] font-bold">
            Y
          </span>
          <div>
            <h4 className="font-display text-sm font-bold text-white">Yash Cloth House</h4>
            <p className="text-[11px] text-[#f5dfb1]/80">Sugar Factory Road, Vaishali Colony, Kashipur · 6397610587</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
          ✨ Live Showroom
        </span>
      </div>

      {/* Official Storefront Promotional Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#e6d8bd] p-0 dark:border-white/10">
        <img
          src={STUDIO_IMAGES.yashClothBanner}
          alt="Yash Cloth House — Fashion for Everyone Always: Men's Wear, Women's Wear, Kids Wear, Fabrics & Stitching Available"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#e6d8bd] bg-white px-3 pt-2 gap-1.5 dark:border-white/10 dark:bg-[#0d1426] overflow-x-auto">
        {(['saree', 'suit', 'lehenga', 'fabrics', 'fitting'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors capitalize whitespace-nowrap ${
              activeTab === tab
                ? 'bg-[#6b1d1a] text-white shadow-xs'
                : 'text-[#6b5d50] hover:bg-[#faf5ec] dark:text-slate-300 dark:hover:bg-white/5'
            }`}
          >
            {tab === 'saree' ? '🥻 Sarees' : tab === 'suit' ? '👗 Suits' : tab === 'lehenga' ? '✨ Lehengas' : tab === 'fabrics' ? '🧵 Fabrics' : '✂️ Fitting Booking'}
          </button>
        ))}
      </div>

      {/* Main Container */}
      <div className="flex-1 p-4 overflow-y-auto max-h-[480px]">
        {activeTab !== 'fitting' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#e6d8bd] bg-white p-3.5 shadow-xs flex flex-col justify-between dark:border-white/10 dark:bg-[#111b33]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block text-[10px] font-bold text-[#8a6016] dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded mb-1">
                        {item.badge}
                      </span>
                      <h5 className="font-display text-xs font-bold text-[#211715] dark:text-white">
                        {item.name}
                      </h5>
                    </div>
                    <span className="font-bold text-xs text-[#6b1d1a] dark:text-rose-400 tabular-nums shrink-0">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#6b5d50] dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#f4ebda] flex items-center justify-between dark:border-white/10">
                  <span className="text-[10px] text-[#8d7d6e]">Sugar Factory Road, Kashipur</span>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#6b1d1a] px-3 py-1 text-xs font-bold text-white shadow-xs hover:bg-[#8a2522]"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <form onSubmit={handleBooking} className="space-y-4 bg-white p-4 rounded-xl border border-[#e6d8bd] dark:border-white/10 dark:bg-[#111b33]">
            <div>
              <h5 className="font-display text-sm font-bold text-[#35100f] dark:text-white">
                शोरूम विज़िट या बुटीक फिटिंग अपॉइंटमेंट बुक करें
              </h5>
              <p className="text-xs text-[#6b5d50] dark:text-slate-400 mt-0.5">
                वैशाली कॉलोनी के सामने, शुगर फैक्ट्री रोड, काशीपुर — हमारी टीम आपके लिए विशेष समय सुरक्षित रखेगी।
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#6b5d50] dark:text-slate-300">आपका नाम (Your Name)</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name"
                  className="mt-1 h-9 w-full rounded-lg border border-[#e6d8bd] bg-white px-3 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6b5d50] dark:text-slate-300">मोबाइल नंबर (Phone)</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="10-digit number"
                  className="mt-1 h-9 w-full rounded-lg border border-[#e6d8bd] bg-white px-3 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#6b5d50] dark:text-slate-300">विज़िट तिथि (Date)</label>
                <input
                  type="date"
                  required
                  value={fittingDate}
                  onChange={(e) => setFittingDate(e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-[#e6d8bd] bg-white px-3 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6b5d50] dark:text-slate-300">समय स्लॉट (Time)</label>
                <select
                  value={fittingTime}
                  onChange={(e) => setFittingTime(e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-[#e6d8bd] bg-white px-3 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                >
                  <option value="11:00 AM">11:00 AM (Morning)</option>
                  <option value="01:00 PM">01:00 PM (Afternoon)</option>
                  <option value="04:00 PM">04:00 PM (Evening)</option>
                  <option value="06:30 PM">06:30 PM (Night)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#6b5d50] dark:text-slate-300">विशेष नोट (Optional)</label>
              <textarea
                rows={2}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Bridal lehenga, matching blouse, or custom tailoring..."
                className="mt-1 w-full rounded-lg border border-[#e6d8bd] bg-white p-2.5 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#128c4b] py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#0f7540] flex items-center justify-center gap-2"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp पर Appointment बुक करें</span>
            </button>
          </form>
        )}

        {/* Cart Drawer */}
        {cart.length > 0 && activeTab !== 'fitting' && (
          <div className="mt-5 rounded-xl border border-[#6b1d1a]/30 bg-[#fffdf9] p-4 shadow-md dark:border-white/15 dark:bg-[#0d162c]">
            <h5 className="font-display text-xs font-bold text-[#35100f] dark:text-white flex items-center justify-between">
              <span>🛍️ Your Shopping Bag ({cart.reduce((s, c) => s + c.qty, 0)} items)</span>
              <span className="text-[#6b1d1a] dark:text-rose-400 font-extrabold text-sm">₹{totalPrice}</span>
            </h5>

            <div className="mt-3 space-y-2 max-h-36 overflow-y-auto">
              {cart.map((c) => (
                <div key={c.item.id} className="flex items-center justify-between text-xs bg-white p-2 rounded-lg border border-[#e6d8bd] dark:border-white/10 dark:bg-[#111b33]">
                  <span className="truncate max-w-[150px] font-medium">{c.item.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="tabular-nums font-bold text-[#6b1d1a] dark:text-rose-400">₹{c.item.price * c.qty}</span>
                    <div className="flex items-center gap-1 border border-[#e6d8bd] rounded px-1 dark:border-white/10">
                      <button type="button" onClick={() => updateQty(c.item.id, -1)} className="px-1 font-bold">-</button>
                      <span className="tabular-nums">{c.qty}</span>
                      <button type="button" onClick={() => updateQty(c.item.id, 1)} className="px-1 font-bold">+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleCheckout} className="mt-4 space-y-3 pt-3 border-t border-[#e6d8bd] dark:border-white/10">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="आपका नाम (Your Name)"
                  className="h-9 rounded-lg border border-[#e6d8bd] bg-white px-2.5 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="मोबाइल नंबर (Phone)"
                  className="h-9 rounded-lg border border-[#e6d8bd] bg-white px-2.5 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                />
              </div>

              <input
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="डिलीवरी या स्टोर पिकअप नोट (Optional)"
                className="h-9 w-full rounded-lg border border-[#e6d8bd] bg-white px-2.5 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-[#128c4b] py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#0f7540] flex items-center justify-center gap-2"
              >
                <MessageSquare className="h-4 w-4" />
                <span>WhatsApp पर Order भेजें (₹{totalPrice})</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
