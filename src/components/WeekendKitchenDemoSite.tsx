import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Plus,
  ShoppingCart,
  Trash2,
  Utensils,
  Store,
  MessageSquare,
} from 'lucide-react';
import { STUDIO_IMAGES } from '../data/demos';

interface WeekendKitchenItem {
  id: string;
  name: string;
  category: 'food' | 'tiffin' | 'grocery';
  price: number;
  unit: string;
  desc: string;
}

const WEEKEND_ITEMS: WeekendKitchenItem[] = [
  { id: 'wk-1', name: 'घर वाली वेज थाली (दाल, सब्ज़ी, 4 रोटी, चावल)', category: 'food', price: 160, unit: 'Thali', desc: 'रोज़ जैसा शुद्ध और ताज़ा घर का खाना।' },
  { id: 'wk-2', name: 'स्पेशल शाही पनीर थाली', category: 'food', price: 220, unit: 'Thali', desc: 'शाही पनीर, दाल मखनी, रायता, 4 बटर रोटी और पुलाव।' },
  { id: 'wk-3', name: 'वीकेंड फैमिली कॉम्बो (Serves 4)', category: 'food', price: 499, unit: 'Combo', desc: 'कढ़ाई पनीर, मिक्स वेज, दाल तड़का, 12 तवा रोटी और जीरा राइस।' },
  { id: 'wk-4', name: 'मंथली वेज टिफ़िन पैक (26 Days - Lunch / Dinner)', category: 'tiffin', price: 2400, unit: 'Month', desc: 'गरम रोटी, दाल, सीज़नल सब्ज़ी और चावल (फ्री होम डिलीवरी)।' },
  { id: 'wk-5', name: 'स्टूडेंट टिफ़िन स्पेशल (Monthly)', category: 'tiffin', price: 1800, unit: 'Month', desc: 'हल्का और पौष्टिक टिफ़िन विशेष छात्रों के लिए।' },
  { id: 'wk-6', name: 'आर्गाैनिक आटा (10 Kg Pack)', category: 'grocery', price: 380, unit: 'Pack', desc: 'चक्की फ्रेश शुद्ध गेहूं का आटा।' },
  { id: 'wk-7', name: 'शुद्ध सरसों का तेल (1 Liter)', category: 'grocery', price: 155, unit: 'Liter', desc: 'कच्च घानी शुद्ध सरसों तेल।' },
  { id: 'wk-8', name: 'दाल मोगर / अरहर दाल (1 Kg)', category: 'grocery', price: 140, unit: 'Kg', desc: 'साफ और प्रीमियम क्वालिटी अरहर दाल।' },
  { id: 'wk-9', name: 'बासमती चावल रोज़ाना (5 Kg)', category: 'grocery', price: 390, unit: 'Pack', desc: 'लंबी बासमतीकनिका चावल।' },
  { id: 'wk-10', name: 'ताज़ा देशी घी (1 Liter Tin)', category: 'grocery', price: 650, unit: 'Liter', desc: 'शुद्ध गाय का बिलोना देशी घी।' },
];

export function WeekendKitchenDemoSite({
  onSubmitToBot,
}: {
  onSubmitToBot: (formattedMsg: string, customerName: string, summary: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<'food' | 'tiffin' | 'grocery' | 'admin'>('food');
  const [cart, setCart] = useState<{ item: WeekendKitchenItem; qty: number }[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [adminItems, setAdminItems] = useState<WeekendKitchenItem[]>(WEEKEND_ITEMS);
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<'food' | 'tiffin' | 'grocery'>('food');
  const [newItemDesc, setNewItemDesc] = useState('');

  const filteredItems = adminItems.filter((i) => activeTab === 'food' || activeTab === 'tiffin' || activeTab === 'grocery' ? i.category === activeTab : true);

  const addToCart = (item: WeekendKitchenItem) => {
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

    const summaryList = cart.map((c) => `${c.qty}x ${c.item.name} (₹${c.item.price * c.qty})`).join(', ');
    const formatted = `नमस्ते Weekend Kitchen! 🍽️\n\nऑर्डर विवरण:\nकस्टमर: ${customerName} (${customerPhone})\nप्रकार: ${orderType === 'delivery' ? 'Home Delivery 🛵' : 'Self Pickup 🏬'}\nपता: ${deliveryAddress || 'Kashipur'}\n\nआइटम्स:\n${cart.map((c) => `• ${c.qty} x ${c.item.name} — ₹${c.item.price * c.qty}`).join('\n')}\n\nकुल योग: ₹${totalPrice}\n\nकृपया ऑर्डर कन्फर्म करें!`;

    onSubmitToBot(formatted, customerName, `${cart.length} items (₹${totalPrice})`);
  };

  const handleAddAdminItem = (e: FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim() || !newItemPrice) return;
    const item: WeekendKitchenItem = {
      id: `wk-${Date.now()}`,
      name: newItemName.trim(),
      category: newItemCategory,
      price: Number(newItemPrice) || 100,
      unit: newItemCategory === 'tiffin' ? 'Month' : newItemCategory === 'food' ? 'Thali' : 'Unit',
      desc: newItemDesc.trim() || 'Freshly prepared item',
    };
    setAdminItems([item, ...adminItems]);
    setNewItemName('');
    setNewItemPrice('');
    setNewItemDesc('');
  };

  const handleDeleteAdminItem = (id: string) => {
    setAdminItems(adminItems.filter((i) => i.id !== id));
  };

  return (
    <div className="bg-[#faf5ec] text-[#211715] min-h-[560px] w-full min-w-0 overflow-x-hidden dark:bg-[#070b14] dark:text-slate-100 flex flex-col font-sans">
      {/* Top Banner */}
      <div className="bg-[#173b2b] text-[#ffd49b] px-3 sm:px-4 py-3 flex items-center justify-between gap-2 border-b border-[#245943]">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#f28b35] text-[#173b2b] font-bold">
            W
          </span>
          <div>
            <h4 className="font-display text-sm font-bold text-white">Weekend Kitchen</h4>
            <p className="text-[11px] text-[#ffd49b]/80">Food, Tiffin & Grocery · Kashipur</p>
          </div>
        </div>
        <div className="text-right">
          <span className="inline-block rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
            🟢 Live Store
          </span>
        </div>
      </div>

      {/* Promotional Hero Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#e6d8bd] p-0 dark:border-white/10">
        <img
          src={STUDIO_IMAGES.weekendKitchenBanner}
          alt="Weekend Kitchen — Cook, Eat, Enjoy: Easy Recipes, Healthy Dishes, Special Treats, Quick Snacks"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#e6d8bd] bg-white px-3 pt-2 gap-2 dark:border-white/10 dark:bg-[#0d1426] overflow-x-auto">
        {(['food', 'tiffin', 'grocery', 'admin'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors capitalize whitespace-nowrap ${
              activeTab === tab
                ? 'bg-[#f28b35] text-white shadow-xs'
                : 'text-[#6b5d50] hover:bg-[#faf5ec] dark:text-slate-300 dark:hover:bg-white/5'
            }`}
          >
            {tab === 'food' ? '🍲 Food Menu' : tab === 'tiffin' ? '🍱 Tiffin Service' : tab === 'grocery' ? '🛒 Grocery Store' : '⚙️ Demo Admin'}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 p-4 overflow-y-auto max-h-[460px]">
        {activeTab !== 'admin' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#e6d8bd] bg-white p-3.5 shadow-xs flex flex-col justify-between dark:border-white/10 dark:bg-[#111b33]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="font-display text-xs font-bold text-[#211715] dark:text-white">
                      {item.name}
                    </h5>
                    <span className="font-bold text-xs text-[#f28b35] tabular-nums shrink-0">
                      ₹{item.price} <span className="text-[10px] text-[#6b5d50]">/ {item.unit}</span>
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#6b5d50] dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-[#f4ebda] flex items-center justify-between dark:border-white/10">
                  <span className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#f28b35] px-3 py-1 text-xs font-bold text-white shadow-xs hover:bg-[#d87627]"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}

            {/* Official Menu Flyer: Weekend Kitchen by Ivaan */}
            <div className="md:col-span-2 overflow-hidden rounded-xl border border-[#e6d8bd] bg-white shadow-xs dark:border-white/10 dark:bg-[#111b33]">
              <div className="relative m-0 w-full overflow-hidden border-b border-[#e6d8bd] p-0 dark:border-white/10">
                <img
                  src={STUDIO_IMAGES.weekendKitchenIvaan}
                  alt="Weekend Kitchen by Ivaan — Homemade Food Made with Love Menu Flyer"
                  loading="lazy"
                  decoding="async"
                  className="m-0 block h-auto w-full max-w-full p-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs">
                <span className="font-display font-bold text-[#35100f] dark:text-white">
                  Weekend Kitchen by Ivaan · Homemade Food Menu
                </span>
                <a
                  href="tel:9873418744"
                  className="font-bold text-[#f28b35] hover:underline"
                >
                  Order Now: 9873418744
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 dark:border-amber-400/30 dark:bg-amber-400/10">
              <h5 className="font-display text-xs font-bold text-[#35100f] dark:text-amber-300">
                Demo Admin Settings — Add / Remove Menu Items Live
              </h5>
              <p className="mt-1 text-[11px] text-[#6b5d50] dark:text-slate-300">
                यहाँ से आप नए आइटम्स जोड़ सकते हैं जो तुरंत लाइव मेन्यू में दिखेंगे।
              </p>
            </div>

            <form onSubmit={handleAddAdminItem} className="space-y-3 bg-white p-4 rounded-xl border border-[#e6d8bd] dark:border-white/10 dark:bg-[#111b33]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#6b5d50] dark:text-slate-300">Item Name</label>
                  <input
                    type="text"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="e.g. Special Thali"
                    className="mt-1 h-9 w-full rounded-lg border border-[#e6d8bd] bg-white px-3 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#6b5d50] dark:text-slate-300">Price (₹)</label>
                  <input
                    type="number"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(e.target.value)}
                    placeholder="150"
                    className="mt-1 h-9 w-full rounded-lg border border-[#e6d8bd] bg-white px-3 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#6b5d50] dark:text-slate-300">Category</label>
                  <select
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value as any)}
                    className="mt-1 h-9 w-full rounded-lg border border-[#e6d8bd] bg-white px-3 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                  >
                    <option value="food">Food</option>
                    <option value="tiffin">Tiffin</option>
                    <option value="grocery">Grocery</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#6b5d50] dark:text-slate-300">Description</label>
                  <input
                    type="text"
                    value={newItemDesc}
                    onChange={(e) => setNewItemDesc(e.target.value)}
                    placeholder="Fresh and hot"
                    className="mt-1 h-9 w-full rounded-lg border border-[#e6d8bd] bg-white px-3 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#173b2b] py-2 text-xs font-bold text-[#ffd49b] hover:bg-[#112b1f]"
              >
                + Add Item to Menu
              </button>
            </form>

            <div className="space-y-2">
              <h6 className="text-xs font-bold text-[#211715] dark:text-slate-200">Current Items in Store ({adminItems.length})</h6>
              {adminItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-[#e6d8bd] dark:border-white/10 dark:bg-[#111b33]">
                  <div>
                    <p className="text-xs font-semibold text-[#211715] dark:text-white">{item.name} — ₹{item.price}</p>
                    <span className="text-[10px] text-[#6b5d50] capitalize">Category: {item.category}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteAdminItem(item.id)}
                    className="text-rose-600 hover:text-rose-800 p-1"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cart Drawer in modal */}
        {cart.length > 0 && activeTab !== 'admin' && (
          <div className="mt-5 rounded-xl border border-[#f28b35]/40 bg-[#fffdf9] p-4 shadow-md dark:border-white/15 dark:bg-[#0d162c]">
            <h5 className="font-display text-xs font-bold text-[#35100f] dark:text-white flex items-center justify-between">
              <span>🛒 Your Order Cart ({cart.reduce((s, c) => s + c.qty, 0)} items)</span>
              <span className="text-[#f28b35] font-extrabold text-sm">₹{totalPrice}</span>
            </h5>

            <div className="mt-3 space-y-2 max-h-36 overflow-y-auto">
              {cart.map((c) => (
                <div key={c.item.id} className="flex items-center justify-between text-xs bg-white p-2 rounded-lg border border-[#e6d8bd] dark:border-white/10 dark:bg-[#111b33]">
                  <span className="truncate max-w-[140px] font-medium">{c.item.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="tabular-nums font-bold text-[#f28b35]">₹{c.item.price * c.qty}</span>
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

              <div className="flex items-center gap-4 text-xs font-medium">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="orderType"
                    checked={orderType === 'delivery'}
                    onChange={() => setOrderType('delivery')}
                  />
                  <span>Home Delivery 🛵</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="orderType"
                    checked={orderType === 'pickup'}
                    onChange={() => setOrderType('pickup')}
                  />
                  <span>Self Pickup 🏬</span>
                </label>
              </div>

              {orderType === 'delivery' && (
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="डेलिवरी का पता (Delivery Address, Kashipur)"
                  className="h-9 w-full rounded-lg border border-[#e6d8bd] bg-white px-2.5 text-xs text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                />
              )}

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
