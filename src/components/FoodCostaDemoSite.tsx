import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  Search,
  Send,
  ShoppingBag,
  ShoppingCart,
  Store,
  Trash2,
  Utensils,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface FoodCostaDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

type FoodCostaTab = 'restaurants' | 'menu' | 'cart' | 'checkout' | 'success';

interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  veg: boolean;
  desc: string;
  image: string;
}

interface Restaurant {
  id: number;
  name: string;
  category: string;
  type: string;
  rating: string;
  time: string;
  fee: number;
  min: number;
  image: string;
  menu: MenuItem[];
}

interface CartItem extends MenuItem {
  qty: number;
  restaurantId: number;
}

const RESTAURANTS: Restaurant[] = [
  {
    id: 1,
    name: 'Shivay Kitchen',
    category: 'Indian',
    type: 'North Indian • Chinese',
    rating: '4.8',
    time: '25-35 min',
    fee: 25,
    min: 149,
    image: STUDIO_IMAGES.restaurant,
    menu: [
      { id: 101, name: 'Paneer Butter Masala', price: 220, category: 'Indian', veg: true, image: STUDIO_IMAGES.restaurant, desc: 'Creamy paneer gravy' },
      { id: 102, name: 'Dal Makhani', price: 160, category: 'Indian', veg: true, image: STUDIO_IMAGES.restaurant, desc: 'Rich traditional dal' },
      { id: 103, name: 'Veg Biryani', price: 180, category: 'Indian', veg: true, image: STUDIO_IMAGES.restaurant, desc: 'Aromatic basmati rice' },
      { id: 104, name: 'Chicken Curry', price: 260, category: 'Indian', veg: false, image: STUDIO_IMAGES.restaurant, desc: 'Traditional chicken curry' },
    ],
  },
  {
    id: 2,
    name: 'Pizza Palace',
    category: 'Pizza',
    type: 'Pizza • Italian',
    rating: '4.7',
    time: '30-40 min',
    fee: 30,
    min: 199,
    image: STUDIO_IMAGES.retail,
    menu: [
      { id: 201, name: 'Margherita Pizza', price: 179, category: 'Pizza', veg: true, image: STUDIO_IMAGES.retail, desc: 'Classic cheese pizza' },
      { id: 202, name: 'Farmhouse Pizza', price: 259, category: 'Pizza', veg: true, image: STUDIO_IMAGES.retail, desc: 'Fresh veggie toppings' },
      { id: 203, name: 'Paneer Pizza', price: 279, category: 'Pizza', veg: true, image: STUDIO_IMAGES.retail, desc: 'Spicy paneer topping' },
    ],
  },
  {
    id: 3,
    name: 'Burger Junction',
    category: 'Burger',
    type: 'Burger • Fast Food',
    rating: '4.6',
    time: '20-30 min',
    fee: 20,
    min: 99,
    image: STUDIO_IMAGES.retail,
    menu: [
      { id: 301, name: 'Classic Burger', price: 99, category: 'Burger', veg: true, image: STUDIO_IMAGES.retail, desc: 'Classic veggie burger' },
      { id: 302, name: 'Cheese Burger', price: 149, category: 'Burger', veg: true, image: STUDIO_IMAGES.retail, desc: 'Extra cheese burger' },
      { id: 303, name: 'Chicken Burger', price: 179, category: 'Burger', veg: false, image: STUDIO_IMAGES.retail, desc: 'Crispy chicken patty' },
    ],
  },
  {
    id: 4,
    name: 'China Town',
    category: 'Chinese',
    type: 'Chinese • Noodles',
    rating: '4.5',
    time: '25-35 min',
    fee: 25,
    min: 149,
    image: STUDIO_IMAGES.restaurant,
    menu: [
      { id: 401, name: 'Veg Chowmein', price: 120, category: 'Chinese', veg: true, image: STUDIO_IMAGES.restaurant, desc: 'Street style noodles' },
      { id: 402, name: 'Veg Fried Rice', price: 140, category: 'Chinese', veg: true, image: STUDIO_IMAGES.restaurant, desc: 'Chinese fried rice' },
      { id: 403, name: 'Manchurian', price: 160, category: 'Chinese', veg: true, image: STUDIO_IMAGES.restaurant, desc: 'Saucy veg manchurian' },
    ],
  },
  {
    id: 5,
    name: 'Sweet Treats',
    category: 'Dessert',
    type: 'Bakery • Desserts',
    rating: '4.9',
    time: '20-30 min',
    fee: 20,
    min: 99,
    image: STUDIO_IMAGES.retail,
    menu: [
      { id: 501, name: 'Chocolate Cake', price: 350, category: 'Dessert', veg: true, image: STUDIO_IMAGES.retail, desc: 'Rich chocolate cake' },
      { id: 502, name: 'Chocolate Brownie', price: 99, category: 'Dessert', veg: true, image: STUDIO_IMAGES.retail, desc: 'Soft chocolate brownie' },
      { id: 503, name: 'Ice Cream', price: 80, category: 'Dessert', veg: true, image: STUDIO_IMAGES.retail, desc: 'Creamy vanilla ice cream' },
    ],
  },
];

const CATEGORIES = [
  { id: 'All', label: 'All' },
  { id: 'Indian', label: '🍛 Indian' },
  { id: 'Pizza', label: '🍕 Pizza' },
  { id: 'Burger', label: '🍔 Burger' },
  { id: 'Chinese', label: '🥡 Chinese' },
  { id: 'Dessert', label: '🍰 Dessert' },
];

export function FoodCostaDemoSite({ onSubmitToBot }: FoodCostaDemoSiteProps) {
  const [activeTab, setActiveTab] = useState<FoodCostaTab>('restaurants');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRestId, setSelectedRestId] = useState<number>(1);
  const [cart, setCart] = useState<CartItem[]>([
    {
      ...RESTAURANTS[0].menu[0],
      qty: 1,
      restaurantId: RESTAURANTS[0].id,
    },
  ]);
  const [toastMsg, setToastMsg] = useState('');

  // Checkout form
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderType, setOrderType] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [instructions, setInstructions] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [submittedText, setSubmittedText] = useState('');

  const selectedRest =
    RESTAURANTS.find((r) => r.id === selectedRestId) ?? RESTAURANTS[0];

  const filteredRestaurants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESTAURANTS.filter((r) => {
      const matchCat = activeCategory === 'All' || r.category === activeCategory;
      const matchSearch =
        !q ||
        `${r.name} ${r.type} ${r.category} ${r.menu.map((m) => m.name).join(' ')}`
          .toLowerCase()
          .includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const activeRestForCart = RESTAURANTS.find(
    (r) => r.id === cart[0]?.restaurantId
  );
  const deliveryFee =
    orderType === 'Delivery' && activeRestForCart ? activeRestForCart.fee : 0;
  const grandTotal = subtotal + deliveryFee;

  function showToast(msg: string) {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(''), 2000);
  }

  function addToCart(item: MenuItem, restaurantId: number) {
    if (cart.length > 0 && cart[0].restaurantId !== restaurantId) {
      if (
        !window.confirm(
          'आपका Cart दूसरे Restaurant का है। इसे हटाकर नया Restaurant जोड़ें?'
        )
      ) {
        return;
      }
      setCart([{ ...item, qty: 1, restaurantId }]);
      showToast(`${item.name} कार्ट में जोड़ा गया!`);
      return;
    }

    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { ...item, qty: 1, restaurantId }];
    });
    showToast(`${item.name} कार्ट में जोड़ा गया!`);
  }

  function changeQty(id: number, delta: number) {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }

  function handlePlaceOrder(e: FormEvent) {
    e.preventDefault();
    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.trim();
    const cleanAddress = customerAddress.trim();

    if (!cleanName || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      setCheckoutError('कृपया नाम और सही 10 अंकों का मोबाइल नंबर भरें।');
      return;
    }
    if (orderType === 'Delivery' && !cleanAddress) {
      setCheckoutError('कृपया डिलीवरी पता भरें।');
      return;
    }

    setCheckoutError('');
    const lineItems = cart
      .map((i) => `• ${i.name} × ${i.qty} = ₹${i.price * i.qty}`)
      .join('\n');
    const formatted = `नया ऑर्डर - FoodCosta 🍔\nरेस्टोरेंट: ${
      activeRestForCart?.name ?? 'Restaurant'
    }\nग्राहक: ${cleanName}\nमोबाइल: ${cleanPhone}\nऑर्डर प्रकार: ${orderType}\nपता: ${
      cleanAddress || 'Self Pickup'
    }\nभुगतान: ${paymentMethod}${
      instructions.trim() ? `\nनिर्देश: ${instructions.trim()}` : ''
    }\n\nआइटम्स:\n${lineItems}\n\nSubtotal: ₹${subtotal}\nDelivery Fee: ₹${deliveryFee}\nTotal: ₹${grandTotal}`;

    setSubmittedText(formatted);
    setActiveTab('success');
    onSubmitToBot(
      formatted,
      cleanName,
      `${totalCount} items · ₹${grandTotal} (${orderType})`
    );
  }

  return (
    <div className="bg-[#fafafa] text-[#171717]">
      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="fixed top-20 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#222] px-4 py-2.5 text-xs font-bold text-white shadow-lg"
        >
          {toastMsg}
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-20 bg-white shadow-2xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div>
            <div className="font-display text-xl font-black tracking-tight text-[#ff6b00]">
              Food<span className="text-[#171717]">Costa</span> 🍔
            </div>
            <p className="text-[11px] text-[#777]">📍 Kashipur, Uttarakhand</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('restaurants')}
              className="rounded-xl bg-[#fff0e5] px-3.5 py-2 text-xs font-bold text-[#ff6b00]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('cart')}
              className="relative inline-flex items-center gap-1.5 rounded-xl bg-[#171717] px-3.5 py-2 text-xs font-bold text-white"
            >
              <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cart</span>
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 grid h-5 w-5 place-items-center rounded-full bg-[#ff6b00] text-[10px] font-bold text-white">
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      {activeTab === 'restaurants' && (
        <div className="mx-3 mt-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#1b1715]/95 via-[#1b1715]/75 to-[#1b1715]/40 px-5 py-8 text-white sm:mx-6 sm:px-8">
          <div className="max-w-md">
            <h1 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              भूख लगी है? <span className="text-[#ffb36e]">FoodCosta</span> है ना!
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#eee]">
              अपने शहर के बेहतरीन रेस्टोरेंट से स्वादिष्ट खाना ऑर्डर करें। ताज़ा खाना, झटपट ऑर्डर!
            </p>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('foodcosta-rest-grid');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-4 rounded-xl bg-[#ff6b00] px-4 py-2.5 text-xs font-bold text-white shadow"
            >
              Order Now →
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        {/* TAB 1: RESTAURANTS LIST */}
        {activeTab === 'restaurants' && (
          <div id="foodcosta-rest-grid">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                🍽️ Restaurants
              </h2>
              <span className="text-xs text-[#777]">Explore &amp; Order</span>
            </div>

            <div className="mt-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#777]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="🔍 Restaurant या food खोजें..."
                  aria-label="Search restaurants or food"
                  className="w-full rounded-xl border border-[#eee] bg-white py-3 pr-3.5 pl-10 text-xs text-[#171717] focus:border-[#ff6b00] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                      isActive
                        ? 'border-[#ff6b00] bg-[#ff6b00] text-white'
                        : 'border-[#eee] bg-white text-[#171717] hover:border-[#ff6b00]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {filteredRestaurants.map((r) => (
                <div
                  key={r.id}
                  className="overflow-hidden rounded-2xl border border-[#eee] bg-white shadow-2xs transition-shadow hover:shadow-md"
                >
                  <div className="relative h-36 bg-[#eee]">
                    <img
                      src={r.image}
                      alt={r.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold text-[#171717]">
                      {r.name}
                    </h3>
                    <p className="text-[11px] text-[#777]">{r.type}</p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-[#777]">
                      <span className="font-bold text-[#159447]">★ {r.rating}</span>
                      <span>⏱ {r.time}</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-[#777]">
                      <span>Delivery ₹{r.fee}</span>
                      <span>Min ₹{r.min}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRestId(r.id);
                        setActiveTab('menu');
                      }}
                      className="mt-3 w-full rounded-xl bg-[#ff6b00] py-2 text-xs font-bold text-white transition-colors hover:bg-[#e05e00]"
                    >
                      View Menu →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MENU */}
        {activeTab === 'menu' && (
          <div>
            <button
              type="button"
              onClick={() => setActiveTab('restaurants')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#ff6b00]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>← सभी Restaurants</span>
            </button>

            <div className="mt-3 rounded-2xl border border-[#eee] bg-white p-4">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                {selectedRest.name}
              </h2>
              <p className="text-xs text-[#777]">{selectedRest.type}</p>
              <p className="mt-1 text-xs text-[#777]">
                ⭐ {selectedRest.rating} · ⏱ {selectedRest.time} · Delivery ₹
                {selectedRest.fee} · Min order ₹{selectedRest.min}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#171717]">
                Our Menu
              </h3>
              <span className="text-xs text-[#777]">Fresh &amp; Delicious</span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {selectedRest.menu.map((dish) => {
                const inCart = cart.find((c) => c.id === dish.id);
                return (
                  <div
                    key={dish.id}
                    className="flex items-center gap-3 rounded-2xl border border-[#eee] bg-white p-3"
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      referrerPolicy="no-referrer"
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-block rounded px-1.5 py-0.5 text-[9px] font-bold ${
                          dish.veg
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {dish.veg ? '🟢 VEG' : '🔴 NON-VEG'}
                      </span>
                      <h4 className="mt-0.5 font-display text-sm font-bold text-[#171717]">
                        {dish.name}
                      </h4>
                      <p className="line-clamp-1 text-[11px] text-[#777]">
                        {dish.desc}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="font-display text-xs font-bold text-[#171717]">
                          ₹{dish.price}
                        </span>
                        {inCart ? (
                          <div className="flex items-center gap-2 rounded-lg bg-[#fff0e5] px-2 py-1">
                            <button
                              type="button"
                              onClick={() => changeQty(dish.id, -1)}
                              className="font-bold text-[#ff6b00]"
                            >
                              −
                            </button>
                            <span className="text-xs font-bold text-[#ff6b00] tabular-nums">
                              {inCart.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => changeQty(dish.id, 1)}
                              className="font-bold text-[#ff6b00]"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToCart(dish, selectedRest.id)}
                            className="rounded-lg border border-[#ff6b00] bg-white px-3 py-1 text-xs font-bold text-[#ff6b00] hover:bg-[#ff6b00] hover:text-white"
                          >
                            + Add
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: CART */}
        {activeTab === 'cart' && (
          <div>
            <button
              type="button"
              onClick={() => setActiveTab('restaurants')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#ff6b00]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>← Continue Shopping</span>
            </button>

            <h2 className="mt-3 font-display text-lg font-bold text-[#171717]">
              🛒 Your Cart
            </h2>

            <div className="mt-3 rounded-2xl border border-[#eee] bg-white p-4">
              {cart.length > 0 ? (
                <>
                  <p className="text-xs font-bold text-[#ff6b00]">
                    {activeRestForCart?.name}
                  </p>
                  <div className="mt-2 divide-y divide-[#eee]">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between py-3 text-xs"
                      >
                        <div>
                          <p className="font-bold text-[#171717]">{item.name}</p>
                          <p className="text-[11px] text-[#777] tabular-nums">
                            ₹{item.price} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => changeQty(item.id, -1)}
                            className="grid h-6 w-6 place-items-center rounded bg-[#fff0e5] font-bold text-[#ff6b00]"
                          >
                            −
                          </button>
                          <span className="font-bold tabular-nums">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => changeQty(item.id, 1)}
                            className="grid h-6 w-6 place-items-center rounded bg-[#fff0e5] font-bold text-[#ff6b00]"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => changeQty(item.id, -item.qty)}
                            aria-label={`Remove ${item.name}`}
                            className="ml-2 text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <strong className="tabular-nums">
                          ₹{item.price * item.qty}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 border-t border-[#eee] pt-3 text-xs">
                    <div className="flex justify-between py-1">
                      <span>Subtotal</span>
                      <strong className="tabular-nums">₹{subtotal}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('checkout')}
                      className="mt-4 w-full rounded-xl bg-[#ff6b00] py-3 text-xs font-bold text-white transition-colors hover:bg-[#e05e00]"
                    >
                      Proceed to Checkout →
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-12 text-center text-xs text-[#777]">
                  <ShoppingCart className="mx-auto mb-2 h-8 w-8 text-[#ff6b00]/40" />
                  आपका Cart खाली है। खाना चुनने के लिए वापस जाएं।
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: CHECKOUT */}
        {activeTab === 'checkout' && (
          <div>
            <button
              type="button"
              onClick={() => setActiveTab('cart')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#ff6b00]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>← Back to Cart</span>
            </button>

            <h2 className="mt-3 font-display text-lg font-bold text-[#171717]">
              📋 Checkout
            </h2>

            <form onSubmit={handlePlaceOrder} noValidate className="mt-3 space-y-3 text-xs">
              <div className="rounded-2xl border border-[#eee] bg-white p-4 space-y-3">
                <h3 className="font-display text-sm font-bold text-[#171717]">
                  Customer Details
                </h3>
                <div>
                  <label className="mb-1 block font-bold">पूरा नाम *</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="अपना नाम लिखें"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#ff6b00] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold">Mobile Number *</label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="10 अंकों का मोबाइल नंबर"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#ff6b00] focus:outline-none"
                  />
                </div>

                <h3 className="pt-2 font-display text-sm font-bold text-[#171717]">
                  Order Type
                </h3>
                <div className="flex gap-2">
                  <label className="flex-1 rounded-xl border border-[#f1e0d4] bg-[#fff7f0] p-3 font-semibold">
                    <input
                      type="radio"
                      name="orderType"
                      checked={orderType === 'Delivery'}
                      onChange={() => setOrderType('Delivery')}
                      className="mr-1.5"
                    />{' '}
                    🚚 Home Delivery
                  </label>
                  <label className="flex-1 rounded-xl border border-[#f1e0d4] bg-[#fff7f0] p-3 font-semibold">
                    <input
                      type="radio"
                      name="orderType"
                      checked={orderType === 'Pickup'}
                      onChange={() => setOrderType('Pickup')}
                      className="mr-1.5"
                    />{' '}
                    🏪 Self Pickup
                  </label>
                </div>

                {orderType === 'Delivery' && (
                  <div>
                    <label className="mb-1 block font-bold">Delivery Address *</label>
                    <textarea
                      rows={2}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="House No, Street, Area, Kashipur"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#ff6b00] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1 block font-bold">Payment Method</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-[#ff6b00] focus:outline-none"
                  >
                    <option>Cash on Delivery</option>
                    <option>Pay at Restaurant</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-bold">Order Instructions</label>
                  <input
                    type="text"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="जैसे: कम मसाला, बिना प्याज..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#ff6b00] focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#eee] bg-white p-4">
                <h3 className="font-display text-sm font-bold text-[#171717]">
                  Order Summary
                </h3>
                <div className="mt-2 space-y-1 text-xs">
                  <div className="flex justify-between py-1">
                    <span>Subtotal</span>
                    <strong className="tabular-nums">₹{subtotal}</strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Delivery Fee</span>
                    <strong className="tabular-nums">₹{deliveryFee}</strong>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-[#171717]">
                    <span>Total</span>
                    <span className="tabular-nums">₹{grandTotal}</span>
                  </div>
                </div>

                {checkoutError && (
                  <p
                    role="alert"
                    className="mt-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
                  >
                    {checkoutError}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-3 w-full rounded-xl bg-[#ff6b00] py-3 text-xs font-bold text-white transition-colors hover:bg-[#e05e00]"
                >
                  Order on WhatsApp →
                </button>
                <p className="mt-2 text-[11px] text-[#777]">
                  यह एक डेमो ऑर्डरिंग सिस्टम है। भुगतान WhatsApp के जरिए नहीं होगा।
                </p>
              </div>
            </form>
          </div>
        )}

        {/* TAB 5: SUCCESS */}
        {activeTab === 'success' && (
          <div className="rounded-2xl border border-[#eee] bg-white p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#159447]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-bold text-[#171717]">
              Thank You!
            </h2>
            <p className="mt-2 text-xs text-[#777]">
              आपका ऑर्डर तैयार है। नीचे दिए गए बटन से असली WhatsApp पर भेजें।
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={buildWhatsAppUrl(submittedText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#128c4b] py-3 text-xs font-bold text-white hover:bg-[#0f7540]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp पर ऑर्डर भेजें →</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setCart([]);
                  setActiveTab('restaurants');
                }}
                className="rounded-xl bg-[#171717] py-3 text-xs font-bold text-white hover:bg-[#2b2b2b]"
              >
                Back to Home
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Floating Bottom Cart Bar */}
      {totalCount > 0 && activeTab !== 'cart' && activeTab !== 'checkout' && activeTab !== 'success' && (
        <div className="fixed inset-x-0 bottom-4 z-30 mx-auto flex max-w-md items-center justify-between rounded-2xl bg-[#171717] px-4 py-3 text-white shadow-2xl sm:bottom-6">
          <div>
            <p className="text-xs font-bold">
              🛒 {totalCount} Items
            </p>
            <p className="text-[11px] font-bold text-[#ffb36e] tabular-nums">
              ₹{grandTotal}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('cart')}
            className="rounded-xl bg-[#ff6b00] px-4 py-2 text-xs font-bold text-white hover:bg-[#e05e00]"
          >
            View Cart →
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 bg-[#171717] px-4 py-8 text-center text-xs text-[#bbb]">
        <div className="font-display text-base font-black text-[#ff6b00]">
          Food<span className="text-white">Costa</span> 🍔
        </div>
        <p className="mt-1 font-bold text-white">ताज़ा खाना, झटपट ऑर्डर!</p>
        <p className="mt-1">Multi-Restaurant Food Ordering Platform · Kashipur, Uttarakhand</p>
        <p className="mt-2 text-white">
          © 2026 FoodCosta | Powered by Shivay Growth Studio
        </p>
      </footer>
    </div>
  );
}
