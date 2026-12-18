import { FormEvent, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
  ZoomIn,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface RajendraSareeDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    itemsSummary: string
  ) => void;
}

interface SareeProduct {
  id: number;
  name: string;
  price: number;
  fabric: 'Silk' | 'Banarasi' | 'Cotton' | 'Georgette';
  occasion: 'Bridal' | 'Party Wear' | 'Daily Wear' | 'Festival';
  swatchGradient: string;
}

const SAREE_PRODUCTS: SareeProduct[] = [
  {
    id: 1,
    name: 'Royal Bridal Silk Saree',
    price: 5999,
    fabric: 'Silk',
    occasion: 'Bridal',
    swatchGradient: 'linear-gradient(135deg, #6f193b 0%, #9b315c 60%, #d4a75d 100%)',
  },
  {
    id: 2,
    name: 'Banarasi Wedding Saree',
    price: 4299,
    fabric: 'Banarasi',
    occasion: 'Bridal',
    swatchGradient: 'linear-gradient(135deg, #7c1d2e 0%, #b45309 65%, #e5b963 100%)',
  },
  {
    id: 3,
    name: 'Elegant Party Wear Saree',
    price: 2499,
    fabric: 'Georgette',
    occasion: 'Party Wear',
    swatchGradient: 'linear-gradient(135deg, #4c1d95 0%, #9b315c 70%, #f472b6 100%)',
  },
  {
    id: 4,
    name: 'Classic Daily Wear Saree',
    price: 999,
    fabric: 'Cotton',
    occasion: 'Daily Wear',
    swatchGradient: 'linear-gradient(135deg, #0f766e 0%, #115e59 60%, #d4a75d 100%)',
  },
  {
    id: 5,
    name: 'Golden Festival Saree',
    price: 3199,
    fabric: 'Silk',
    occasion: 'Festival',
    swatchGradient: 'linear-gradient(135deg, #78350f 0%, #b18a45 65%, #fde68a 100%)',
  },
  {
    id: 6,
    name: 'Designer Georgette Saree',
    price: 1899,
    fabric: 'Georgette',
    occasion: 'Party Wear',
    swatchGradient: 'linear-gradient(135deg, #831843 0%, #be185d 65%, #f9a8d4 100%)',
  },
];

interface CartItem {
  product: SareeProduct;
  qty: number;
}

export function RajendraSareeDemoSite({ onSubmitToBot }: RajendraSareeDemoSiteProps) {
  const [occasionFilter, setOccasionFilter] = useState('');
  const [fabricFilter, setFabricFilter] = useState('');
  const [cart, setCart] = useState<CartItem[]>([
    { product: SAREE_PRODUCTS[0], qty: 1 },
  ]);
  const [cartNotice, setCartNotice] = useState('');
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const [zoomProduct, setZoomProduct] = useState<SareeProduct | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('Cash on Delivery');
  const [formError, setFormError] = useState('');
  const [whatsappOrderMsg, setWhatsappOrderMsg] = useState('');
  const [demoOrderReceipt, setDemoOrderReceipt] = useState('');

  const filteredProducts = useMemo(() => {
    return SAREE_PRODUCTS.filter(
      (p) =>
        (!occasionFilter || p.occasion === occasionFilter) &&
        (!fabricFilter || p.fabric === fabricFilter)
    );
  }, [occasionFilter, fabricFilter]);

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  function addToCart(product: SareeProduct) {
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) =>
          c.product.id === product.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartNotice(`"${product.name}" कार्ट में जोड़ा गया!`);
    window.setTimeout(() => setCartNotice(''), 2000);
  }

  function changeQty(productId: number, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function removeItem(productId: number) {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function validateOrder(): {
    cleanName: string;
    cleanPhone: string;
    cleanAddress: string;
    itemsText: string;
  } | null {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanAddress = address.trim();

    if (cart.length === 0) {
      setFormError('कार्ट खाली है — कृपया पहले कम से कम 1 साड़ी जोड़ें।');
      return null;
    }
    if (!cleanName || !cleanPhone || !cleanAddress) {
      setFormError('कृपया नाम, मोबाइल नंबर और डिलीवरी पता पूरा भरें।');
      return null;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setFormError('कृपया सही 10 अंकों का मोबाइल नंबर लिखें (6–9 से शुरू)।');
      return null;
    }

    setFormError('');
    const itemsText = cart
      .map(
        (c) =>
          `${c.product.name} x ${c.qty} = ₹${(
            c.product.price * c.qty
          ).toLocaleString('en-IN')}`
      )
      .join(', ');

    return { cleanName, cleanPhone, cleanAddress, itemsText };
  }

  function handleConfirmWhatsAppOrder(e: FormEvent) {
    e.preventDefault();
    const order = validateOrder();
    if (!order) return;

    setDemoOrderReceipt('');
    const msg = `New Saree Order - Rajendra Saree Emporium\nName: ${order.cleanName}\nMobile: ${order.cleanPhone}\nAddress: ${order.cleanAddress}\nPayment: ${payment}\n\nProducts:\n${order.itemsText}\n\nTotal: ₹${totalAmount.toLocaleString(
      'en-IN'
    )}`;

    setWhatsappOrderMsg(msg);
    onSubmitToBot(msg, order.cleanName, order.itemsText);
  }

  function handleWebsiteOrderDemo() {
    const order = validateOrder();
    if (!order) return;

    setWhatsappOrderMsg('');
    setDemoOrderReceipt(
      `Demo Order Successful! Order Total: ₹${totalAmount.toLocaleString(
        'en-IN'
      )} (${order.cleanName}) — यह केवल वेबसाइट डेमो है। वास्तविक ऑर्डर के लिए WhatsApp या backend उपयोग करें।`
    );
  }

  return (
    <div className="relative overflow-hidden bg-[#fffaf5] text-[#30232a]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-white px-4 py-3 shadow-xs">
        <div className="font-display text-base font-extrabold tracking-tight text-[#9b315c]">
          RAJENDRA SAREE
        </div>

        <nav
          aria-label="Rajendra Saree sections"
          className="hidden sm:flex items-center gap-4 text-xs font-bold text-[#9b315c]"
        >
          <a href="#rs-home" className="hover:underline">
            Home
          </a>
          <a href="#rs-collection" className="hover:underline">
            Collections
          </a>
          <a href="#rs-cart" className="hover:underline">
            Cart
          </a>
          <a href="#rs-checkout" className="hover:underline">
            Order
          </a>
          <a href="#rs-contact" className="hover:underline">
            Contact
          </a>
        </nav>

        <button
          type="button"
          onClick={() => scrollToSection('rs-cart')}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#9b315c] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#7d2549]"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Cart</span>
          <span className="tabular-nums">{totalCount}</span>
        </button>
      </header>

      {/* Official Rajendra Saree Emporium Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#e4d4d9] bg-white p-0">
        <img
          src={STUDIO_IMAGES.rajendraSareeBanner}
          alt="Rajendra Saree Emporium — Tradition, Quality, Elegance for Every Occasion"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Hero Section */}
      <section
        id="rs-home"
        className="px-4 py-9 text-center text-white sm:px-6"
        style={{
          background: 'linear-gradient(130deg, #6f193b, #c05c7e, #d4a75d)',
        }}
      >
        <p className="text-[11px] font-bold tracking-widest text-[#fff3d6]">
          ROYAL COLLECTION · 2026
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-extrabold sm:text-4xl">
          Rajendra Saree Emporium
        </h1>
        <p className="mt-2 text-xs text-white/95 sm:text-sm">
          हर उत्सव के लिए खास साड़ियों का शानदार कलेक्शन।
        </p>
        <button
          type="button"
          onClick={() => scrollToSection('rs-collection')}
          className="mt-4 inline-flex items-center rounded-md bg-[#b18a45] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#9c7838]"
        >
          Explore Collection →
        </button>
      </section>

      {/* Category & Fabric Filters */}
      <section className="px-4 pt-6 pb-2 sm:px-6">
        <h2 className="text-center font-display text-base font-bold text-[#9b315c]">
          Shop By Category
        </h2>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <select
            aria-label="Filter by occasion"
            value={occasionFilter}
            onChange={(e) => setOccasionFilter(e.target.value)}
            className="w-full rounded-lg border border-[#e4d4d9] bg-white px-3 py-2 text-xs text-[#30232a] focus:border-[#9b315c] focus:outline-none"
          >
            <option value="">All Occasions</option>
            <option value="Bridal">Bridal</option>
            <option value="Party Wear">Party Wear</option>
            <option value="Daily Wear">Daily Wear</option>
            <option value="Festival">Festival</option>
          </select>

          <select
            aria-label="Filter by fabric"
            value={fabricFilter}
            onChange={(e) => setFabricFilter(e.target.value)}
            className="w-full rounded-lg border border-[#e4d4d9] bg-white px-3 py-2 text-xs text-[#30232a] focus:border-[#9b315c] focus:outline-none"
          >
            <option value="">All Fabrics</option>
            <option value="Silk">Silk</option>
            <option value="Banarasi">Banarasi</option>
            <option value="Cotton">Cotton</option>
            <option value="Georgette">Georgette</option>
          </select>
        </div>
      </section>

      {/* Exclusive Collection Grid */}
      <section id="rs-collection" className="px-4 py-5 sm:px-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-[#9b315c]">
            Our Exclusive Collection
          </h2>
          {cartNotice && (
            <span className="text-xs font-bold text-emerald-700">{cartNotice}</span>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#eadce1] bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setZoomProduct(product)}
                  className="group relative h-32 w-full overflow-hidden text-left"
                  aria-label={`Zoom ${product.name}`}
                >
                  {!imgErrors[product.id] ? (
                    <img
                      src={STUDIO_IMAGES.boutique}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [product.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center"
                      style={{ background: product.swatchGradient }}
                    >
                      <Sparkles className="h-6 w-6 text-amber-200" aria-hidden="true" />
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-35"
                    style={{ background: product.swatchGradient }}
                  />
                  <span className="absolute right-2 bottom-2 grid h-6 w-6 place-items-center rounded-full bg-black/55 text-white">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-3">
                  <div>
                    <p className="text-[10px] font-medium text-slate-500">
                      {product.fabric} · {product.occasion}
                    </p>
                    <h3 className="mt-0.5 font-display text-xs font-bold text-[#30232a]">
                      {product.name}
                    </h3>
                    <p className="mt-1 font-display text-sm font-extrabold text-[#9b315c] tabular-nums">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="mt-2.5 w-full rounded-md bg-[#9b315c] px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#7d2549]"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-center text-xs text-slate-600">
            No sarees match this filter. Reset filters above to view all 6 designs.
          </p>
        )}
      </section>

      {/* Shopping Cart & Checkout */}
      <section className="space-y-4 px-4 pb-6 sm:px-6">
        <div id="rs-cart" className="rounded-xl bg-[#f7eaf0] p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-sm font-bold text-[#9b315c]">
              Your Shopping Cart
            </h2>
            <p className="font-display text-sm font-extrabold text-[#30232a] tabular-nums">
              Total: ₹{totalAmount.toLocaleString('en-IN')}
            </p>
          </div>

          {cart.length > 0 ? (
            <div className="mt-3 space-y-2">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white p-2.5 text-xs shadow-xs"
                >
                  <div>
                    <p className="font-bold text-[#30232a]">{item.product.name}</p>
                    <p className="text-[11px] text-slate-600 tabular-nums">
                      ₹{item.product.price.toLocaleString('en-IN')} × {item.qty}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.product.name}`}
                      onClick={() => changeQty(item.product.id, -1)}
                      className="grid h-6 w-6 place-items-center rounded border border-slate-300 text-slate-700 hover:bg-slate-100"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center font-bold tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.product.name}`}
                      onClick={() => changeQty(item.product.id, 1)}
                      className="grid h-6 w-6 place-items-center rounded border border-slate-300 text-slate-700 hover:bg-slate-100"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${item.product.name}`}
                      onClick={() => removeItem(item.product.id)}
                      className="ml-1 inline-flex items-center gap-1 rounded bg-[#a33] px-2 py-1 text-[11px] font-semibold text-white hover:bg-rose-800"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-slate-600">Your cart is empty.</p>
          )}

          <button
            type="button"
            onClick={() => {
              if (cart.length === 0) {
                setFormError('कृपया चेकआउट से पहले कार्ट में कम से कम 1 साड़ी जोड़ें।');
              } else {
                setFormError('');
                scrollToSection('rs-checkout');
              }
            }}
            className="mt-3 rounded-md bg-[#b18a45] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#9c7838]"
          >
            Proceed to Checkout
          </button>
        </div>

        {/* Customer Checkout Details */}
        <form
          id="rs-checkout"
          onSubmit={handleConfirmWhatsAppOrder}
          noValidate
          className="rounded-xl bg-[#f7eaf0] p-4"
        >
          <h2 className="font-display text-sm font-bold text-[#9b315c]">
            Customer Details
          </h2>

          <div className="mt-3 space-y-2.5">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Customer Name *"
                aria-label="Customer Name"
                className="w-full rounded-lg border border-[#e4d4d9] bg-white px-3 py-2 text-xs focus:border-[#9b315c] focus:outline-none"
              />
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Mobile Number (10 digits) *"
                aria-label="Mobile Number"
                className="w-full rounded-lg border border-[#e4d4d9] bg-white px-3 py-2 text-xs focus:border-[#9b315c] focus:outline-none"
              />
            </div>

            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Complete Delivery Address *"
              aria-label="Complete Delivery Address"
              className="w-full rounded-lg border border-[#e4d4d9] bg-white px-3 py-2 text-xs focus:border-[#9b315c] focus:outline-none"
            />

            <select
              aria-label="Payment method"
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
              className="w-full rounded-lg border border-[#e4d4d9] bg-white px-3 py-2 text-xs focus:border-[#9b315c] focus:outline-none"
            >
              <option value="Cash on Delivery">Cash on Delivery</option>
              <option value="Online Payment (Demo)">Online Payment (Demo)</option>
            </select>

            {formError && (
              <p
                role="alert"
                className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800"
              >
                {formError}
              </p>
            )}

            {demoOrderReceipt && (
              <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                {demoOrderReceipt}
              </div>
            )}

            {whatsappOrderMsg && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                <div className="flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>ऑर्डर सारांश WhatsApp बॉट में भेज दिया गया है!</span>
                </div>
                <a
                  href={buildWhatsAppUrl(whatsappOrderMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-bold text-[#9b315c] underline"
                >
                  Open Real WhatsApp Order →
                </a>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                className="rounded-md bg-[#b18a45] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#9c7838]"
              >
                Confirm WhatsApp Order
              </button>
              <button
                type="button"
                onClick={handleWebsiteOrderDemo}
                className="rounded-md bg-[#555] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#444]"
              >
                Website Order Demo
              </button>
            </div>

            <p className="text-[11px] text-slate-600">
              Online payment is demonstration only.
            </p>
          </div>
        </form>
      </section>

      {/* Contact & Footer */}
      <section id="rs-contact" className="border-t border-[#eadce1] bg-white px-4 py-5 text-center text-xs">
        <h2 className="font-display text-sm font-bold text-[#9b315c]">Contact Us</h2>
        <p className="mt-1.5 leading-relaxed text-slate-600">
          Rajendra Saree Emporium · Your Fashion, Our Tradition · Kashipur, Uttarakhand
        </p>
      </section>

      <footer className="bg-[#38202c] px-4 py-4 text-center text-[11px] text-rose-100">
        <p className="font-display text-xs font-bold text-white">
          RAJENDRA SAREE EMPORIUM
        </p>
        <p className="mt-1">हर उत्सव के लिए खास साड़ियों का शानदार कलेक्शन।</p>
        <p className="mt-1 text-[#fde68a]">Designed by Shivay Growth Studio · © 2026</p>
      </footer>

      {/* Lightbox Zoom Overlay */}
      {zoomProduct && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomProduct(null);
          }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="w-full max-w-sm overflow-hidden rounded-xl bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#9b315c]">
                {zoomProduct.fabric} · {zoomProduct.occasion}
              </span>
              <button
                type="button"
                onClick={() => setZoomProduct(null)}
                aria-label="Close zoom preview"
                className="rounded bg-slate-800 p-1 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative mt-3 h-52 w-full overflow-hidden rounded-lg">
              {!imgErrors[zoomProduct.id] ? (
                <img
                  src={STUDIO_IMAGES.boutique}
                  alt={zoomProduct.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className="h-full w-full"
                  style={{ background: zoomProduct.swatchGradient }}
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{ background: zoomProduct.swatchGradient }}
              />
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-[#30232a]">
              {zoomProduct.name}
            </h3>
            <p className="mt-1 font-display text-base font-extrabold text-[#9b315c] tabular-nums">
              ₹{zoomProduct.price.toLocaleString('en-IN')}
            </p>
            <button
              type="button"
              onClick={() => {
                addToCart(zoomProduct);
                setZoomProduct(null);
              }}
              className="mt-3 w-full rounded-md bg-[#9b315c] py-2 text-xs font-bold text-white"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
