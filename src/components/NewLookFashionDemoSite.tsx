import { FormEvent, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface NewLookFashionDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

type SiteLang = 'hi' | 'en';
type NlCategory = 'All' | 'Women' | 'Men' | 'Ethnic' | 'Accessories';

interface NlProduct {
  id: number;
  name: string;
  category: Exclude<NlCategory, 'All'>;
  price: number;
  oldPrice: number;
  tag: string;
  colors: { label: string; hex: string }[];
  sizes: string[];
  description: string;
  cardGradient: string;
}

const NL_PRODUCTS: NlProduct[] = [
  {
    id: 1,
    name: 'Urban Chic Dress',
    category: 'Women',
    price: 1299,
    oldPrice: 1699,
    tag: 'BESTSELLER',
    colors: [
      { label: 'Rose Pink', hex: '#c66c8c' },
      { label: 'Obsidian', hex: '#292329' },
      { label: 'Ivory', hex: '#f5efe6' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A stylish everyday outfit with a modern silhouette. Perfect for casual outings and special moments.',
    cardGradient: 'linear-gradient(135deg, #fff0f5 0%, #f3d0dc 100%)',
  },
  {
    id: 2,
    name: "Classic Men's Linen Shirt",
    category: 'Men',
    price: 899,
    oldPrice: 1299,
    tag: 'NEW IN',
    colors: [
      { label: 'Sand', hex: '#d6c3a5' },
      { label: 'Charcoal', hex: '#33262d' },
      { label: 'Slate Blue', hex: '#475569' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'Breathable cotton-linen weave tailored for crisp smart-casual styling all week.',
    cardGradient: 'linear-gradient(135deg, #f3f0f5 0%, #ddd5e3 100%)',
  },
  {
    id: 3,
    name: 'Blush Silk Festive Set',
    category: 'Ethnic',
    price: 2199,
    oldPrice: 2899,
    tag: 'FESTIVE EDIT',
    colors: [
      { label: 'Blush', hex: '#e9a9bd' },
      { label: 'Wine', hex: '#6f193b' },
      { label: 'Gold', hex: '#d4a75d' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Delicate threadwork kurta with matching straight trousers and sheer organza dupatta.',
    cardGradient: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)',
  },
  {
    id: 4,
    name: 'Pearl & Gold Drop Set',
    category: 'Accessories',
    price: 649,
    oldPrice: 999,
    tag: 'TRENDING',
    colors: [
      { label: 'Champagne Gold', hex: '#d4a75d' },
      { label: 'Rose Gold', hex: '#c66c8c' },
    ],
    sizes: ['Free Size'],
    description:
      'Lightweight artisan finish jewellery designed to elevate both ethnic and western looks.',
    cardGradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
  },
  {
    id: 5,
    name: 'Tailored Co-ord Blazer Set',
    category: 'Women',
    price: 1899,
    oldPrice: 2499,
    tag: 'INSTA LOOK',
    colors: [
      { label: 'Mauve', hex: '#a8647c' },
      { label: 'Black', hex: '#1f1a1f' },
    ],
    sizes: ['S', 'M', 'L'],
    description:
      'Sharp structured two-piece set styled for brunch, work, and evening events.',
    cardGradient: 'linear-gradient(135deg, #f5e6ec 0%, #e4c1cf 100%)',
  },
  {
    id: 6,
    name: 'Embroidered Nehru Jacket',
    category: 'Men',
    price: 1599,
    oldPrice: 2199,
    tag: 'LIMITED',
    colors: [
      { label: 'Wine', hex: '#6b1224' },
      { label: 'Navy', hex: '#1e293b' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'Structured ethnic waistcoat crafted to pair effortlessly with crisp shirts or kurtas.',
    cardGradient: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
  },
];

interface BagItem {
  product: NlProduct;
  size: string;
  color: string;
  qty: number;
}

export function NewLookFashionDemoSite({
  onSubmitToBot,
}: NewLookFashionDemoSiteProps) {
  const [siteLang, setSiteLang] = useState<SiteLang>('hi');
  const [heroImgError, setHeroImgError] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<NlCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [detailProduct, setDetailProduct] = useState<NlProduct | null>(null);
  const [detailSize, setDetailSize] = useState('M');
  const [detailColor, setDetailColor] = useState('');
  const [detailQty, setDetailQty] = useState(1);

  const [bagOpen, setBagOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [bag, setBag] = useState<BagItem[]>([
    {
      product: NL_PRODUCTS[0],
      size: 'M',
      color: NL_PRODUCTS[0].colors[0].label,
      qty: 1,
    },
  ]);

  const [bagNotice, setBagNotice] = useState('');
  const [newsEmail, setNewsEmail] = useState('');
  const [newsSuccess, setNewsSuccess] = useState(false);

  const [inqName, setInqName] = useState('');
  const [inqPhone, setInqPhone] = useState('');
  const [inqProduct, setInqProduct] = useState(NL_PRODUCTS[0].name);
  const [inqMessage, setInqMessage] = useState('');
  const [inqError, setInqError] = useState('');
  const [inqSubmittedMsg, setInqSubmittedMsg] = useState('');

  const isHi = siteLang === 'hi';

  const visibleProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NL_PRODUCTS.filter((p) => {
      const catOk = categoryFilter === 'All' || p.category === categoryFilter;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [categoryFilter, searchQuery]);

  const totalBagCount = bag.reduce((sum, item) => sum + item.qty, 0);
  const totalBagAmount = bag.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  function openProductDetail(product: NlProduct) {
    setDetailProduct(product);
    setDetailSize(product.sizes[0] ?? 'M');
    setDetailColor(product.colors[0]?.label ?? 'Standard');
    setDetailQty(1);
  }

  function addItemToBag(
    product: NlProduct,
    size: string,
    color: string,
    qty: number
  ) {
    setBag((prev) => {
      const idx = prev.findIndex(
        (b) => b.product.id === product.id && b.size === size && b.color === color
      );
      if (idx >= 0) {
        return prev.map((b, i) => (i === idx ? { ...b, qty: b.qty + qty } : b));
      }
      return [...prev, { product, size, color, qty }];
    });
    setBagNotice(
      isHi
        ? `"${product.name}" बैग में जोड़ा गया`
        : `"${product.name}" added to bag`
    );
    window.setTimeout(() => setBagNotice(''), 2000);
  }

  function updateBagQty(index: number, delta: number) {
    setBag((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function handleCheckoutToBot() {
    if (bag.length === 0) return;
    const summary = bag
      .map(
        (b) =>
          `${b.product.name} (${b.color}, Size ${b.size}) x${b.qty} = ₹${(
            b.product.price * b.qty
          ).toLocaleString('en-IN')}`
      )
      .join(', ');
    const formatted = `NEW LOOK - Shopping Bag Order\nItems: ${summary}\nTotal: ₹${totalBagAmount.toLocaleString(
      'en-IN'
    )}`;
    setBagOpen(false);
    onSubmitToBot(formatted, 'Fashion Shopper', summary);
  }

  function handleInquirySubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = inqName.trim();
    const cleanPhone = inqPhone.trim();

    if (!cleanName) {
      setInqError(isHi ? 'कृपया अपना नाम लिखें।' : 'Please enter your name.');
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(cleanPhone)) {
      setInqError(
        isHi
          ? 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।'
          : 'Please enter a valid 10-digit Indian mobile number.'
      );
      return;
    }

    setInqError('');
    const formatted = `NEW LOOK - Product Inquiry\nName: ${cleanName}\nMobile: ${cleanPhone}\nProduct: ${inqProduct}${
      inqMessage.trim() ? `\nQuestion: ${inqMessage.trim()}` : ''
    }`;
    setInqSubmittedMsg(formatted);
    onSubmitToBot(formatted, cleanName, inqProduct);
  }

  function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setNewsSuccess(true);
    setNewsEmail('');
  }

  function scrollToShopWithCategory(cat: NlCategory) {
    setCategoryFilter(cat);
    const el = document.getElementById('nl-shop');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="relative overflow-hidden bg-white text-[#292329]">
      {/* Announcement Bar */}
      <div className="bg-[#33262d] px-3 py-1.5 text-center text-[10px] font-medium tracking-widest text-white">
        NEW SEASON COLLECTION · FREE SHIPPING ON SELECTED ORDERS
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#f1dce4] bg-white px-4 py-3">
        <a
          href="#nl-home"
          className="font-display text-lg font-bold tracking-[0.18em] text-[#292329]"
        >
          NEW <span className="text-[#c66c8c]">LOOK</span>
        </a>

        <nav
          aria-label="NEW LOOK demo sections"
          className="hidden sm:flex items-center gap-4 text-[11px] font-semibold text-[#55464d]"
        >
          <a href="#nl-home" className="hover:text-[#c66c8c]">
            {isHi ? 'होम' : 'HOME'}
          </a>
          <a href="#nl-categories" className="hover:text-[#c66c8c]">
            {isHi ? 'कैटेगरी' : 'CATEGORIES'}
          </a>
          <a href="#nl-shop" className="hover:text-[#c66c8c]">
            {isHi ? 'शॉप' : 'SHOP'}
          </a>
          <a href="#nl-looks" className="hover:text-[#c66c8c]">
            {isHi ? 'लुकबुक' : 'LOOKBOOK'}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSiteLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
            className="rounded-full border border-[#f1dce4] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#33262d] hover:bg-[#fff0f5]"
          >
            {isHi ? 'EN' : 'हिंदी'}
          </button>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="inline-flex items-center gap-1 rounded-full border border-[#f1dce4] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#33262d] hover:bg-[#fff0f5]"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#c66c8c]" aria-hidden="true" />
            <span>Bag</span>
            <span className="rounded-full bg-[#c66c8c] px-1.5 py-0.5 text-[10px] text-white tabular-nums">
              {totalBagCount}
            </span>
          </button>
        </div>
      </header>

      {/* Official NEW LOOK Fashion Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#f1dce4] bg-white p-0">
        <img
          src={STUDIO_IMAGES.newLookBanner}
          alt="New Look Fashion — Be You, Be Bold, Be New"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Editorial Hero */}
      <section
        id="nl-home"
        className="relative flex min-h-[260px] items-center overflow-hidden bg-[#33262d] px-5 py-9 text-white sm:px-8"
      >
        {!heroImgError && (
          <img
            src={STUDIO_IMAGES.boutique}
            alt="NEW LOOK Fashion & Lifestyle curated apparel editorial"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2a1a22]/90 via-[#2a1a22]/65 to-transparent"
        />

        <div className="relative z-10 max-w-md">
          <p className="text-[10px] font-semibold tracking-[0.24em] text-[#f7dce5]">
            {isHi ? 'नया कलेक्शन · नया अंदाज़' : 'NEW COLLECTION · NEW STYLE'}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold leading-[1.08] sm:text-4xl">
            Wear Your Own Story.
          </h1>
          <p className="mt-2.5 text-xs leading-relaxed text-white/90">
            {isHi
              ? 'आपका स्टाइल, आपकी पहचान। नए ट्रेंड्स और खूबसूरत कलेक्शन के साथ हर दिन खास बनाएं।'
              : 'Your style, your identity. Make every day special with fresh trends and beautiful collections.'}
          </p>
          <a
            href="#nl-shop"
            className="mt-5 inline-flex items-center rounded-sm bg-white px-4 py-2 text-[11px] font-bold tracking-wider text-[#33262d] transition-colors hover:bg-[#fff0f5]"
          >
            {isHi ? 'अभी शॉप करें →' : 'SHOP NOW →'}
          </a>
        </div>
      </section>

      {/* Categories Strip */}
      <section id="nl-categories" className="px-4 py-7 sm:px-6">
        <div className="text-center">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#c66c8c]">
            EXPLORE YOUR STYLE
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-[#292329]">
            {isHi ? 'हमारी कैटेगरी' : 'Shop By Category'}
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {(
            [
              { cat: 'Women', grad: 'linear-gradient(135deg, #c66c8c, #7c2d4b)' },
              { cat: 'Men', grad: 'linear-gradient(135deg, #475569, #1e293b)' },
              { cat: 'Ethnic', grad: 'linear-gradient(135deg, #9b315c, #b18a45)' },
              { cat: 'Accessories', grad: 'linear-gradient(135deg, #d4a75d, #78350f)' },
            ] as const
          ).map((item) => (
            <button
              key={item.cat}
              type="button"
              onClick={() => scrollToShopWithCategory(item.cat)}
              className="group relative flex h-24 items-end overflow-hidden rounded-lg p-3 text-left text-white transition-transform hover:-translate-y-0.5"
              style={{ background: item.grad }}
            >
              <span className="font-display text-base font-semibold">{item.cat}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Curated Collection Grid */}
      <section id="nl-shop" className="bg-[#fffafa] px-4 py-7 sm:px-6">
        <div className="text-center">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#c66c8c]">
            CURATED FOR YOU
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-[#292329]">
            {isHi ? 'लेटेस्ट कलेक्शन' : 'Latest Collection'}
          </h2>
          {bagNotice && (
            <p className="mt-1 text-xs font-semibold text-emerald-700">{bagNotice}</p>
          )}
        </div>

        {/* Search + Filter Pills */}
        <div className="mx-auto mt-4 max-w-xs">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#81747b]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your favourite style..."
              aria-label="Search fashion styles"
              className="w-full rounded-sm border border-[#f1dce4] bg-white py-2 pr-3 pl-8 text-xs focus:border-[#c66c8c] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {(['All', 'Women', 'Men', 'Ethnic', 'Accessories'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                categoryFilter === cat
                  ? 'border-[#c66c8c] bg-[#c66c8c] text-white'
                  : 'border-[#f1dce4] bg-white text-[#55464d] hover:border-[#c66c8c]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {visibleProducts.map((product) => (
            <div key={product.id} className="group flex flex-col justify-between">
              <div>
                <div
                  onClick={() => openProductDetail(product)}
                  className="relative flex h-36 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-[#f1dce4]"
                  style={{ background: product.cardGradient }}
                >
                  <Sparkles className="h-6 w-6 text-[#c66c8c]/70" aria-hidden="true" />
                  <span className="absolute top-2 left-2 bg-white px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#c66c8c]">
                    {product.tag}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openProductDetail(product);
                    }}
                    className="absolute right-2 bottom-2 left-2 bg-white/95 py-1.5 text-center text-[10px] font-bold tracking-wider text-[#292329] transition-colors hover:bg-[#c66c8c] hover:text-white"
                  >
                    QUICK VIEW
                  </button>
                </div>

                <div className="pt-2">
                  <h3 className="truncate text-xs font-semibold text-[#292329]">
                    {product.name}
                  </h3>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="text-xs font-bold text-[#292329] tabular-nums">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-[#aaa] line-through tabular-nums">
                      ₹{product.oldPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1">
                    {product.colors.map((c) => (
                      <span
                        key={c.label}
                        title={c.label}
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  addItemToBag(
                    product,
                    product.sizes[0] ?? 'M',
                    product.colors[0]?.label ?? 'Standard',
                    1
                  )
                }
                className="mt-2.5 w-full rounded-sm bg-[#c66c8c] py-1.5 text-[10px] font-bold tracking-wider text-white transition-colors hover:bg-[#a94d70]"
              >
                ADD TO BAG
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Shop The Look */}
      <section id="nl-looks" className="px-4 py-7 sm:px-6">
        <div className="text-center">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#c66c8c]">
            INSPIRED BY INSTAGRAM
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-[#292329]">
            Shop The Look
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { title: 'Street Chic', product: NL_PRODUCTS[0], bg: '#3b242e' },
            { title: 'Elegant Mood', product: NL_PRODUCTS[4], bg: '#6b374b' },
            { title: 'Desi Glam', product: NL_PRODUCTS[2], bg: '#8a2c4f' },
          ].map((look) => (
            <button
              key={look.title}
              type="button"
              onClick={() => openProductDetail(look.product)}
              className="flex h-28 flex-col justify-end rounded-lg p-3.5 text-left text-white transition-transform hover:-translate-y-0.5"
              style={{
                background: `linear-gradient(160deg, ${look.bg} 0%, #c66c8c 100%)`,
              }}
            >
              <strong className="font-display text-base font-semibold">
                {look.title}
              </strong>
              <span className="text-[10px] tracking-wider text-white/90">
                SHOP THIS LOOK ↗
              </span>
            </button>
          ))}
        </div>

        {/* Brand Benefits */}
        <div className="mt-6 grid grid-cols-1 gap-3 rounded-lg bg-[#fff0f5] p-4 text-center sm:grid-cols-3">
          <div>
            <strong className="font-display text-sm text-[#292329]">
              Quality First
            </strong>
            <p className="mt-0.5 text-[11px] text-[#81747b]">
              Carefully selected fashion collections
            </p>
          </div>
          <div>
            <strong className="font-display text-sm text-[#292329]">
              Easy Shopping
            </strong>
            <p className="mt-0.5 text-[11px] text-[#81747b]">
              Simple ordering through WhatsApp
            </p>
          </div>
          <div>
            <strong className="font-display text-sm text-[#292329]">
              Personal Support
            </strong>
            <p className="mt-0.5 text-[11px] text-[#81747b]">
              We&apos;re here to help you choose
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter + Inquiry CTA */}
      <section className="bg-[#f8e7ed] px-4 py-7 text-center sm:px-6">
        <p className="text-[10px] font-semibold tracking-[0.22em] text-[#c66c8c]">
          JOIN OUR STYLE CLUB
        </p>
        <h2 className="mt-1 font-display text-lg font-semibold text-[#292329]">
          {isHi ? 'स्टाइल अपडेट्स पाएं' : 'Stay In Style'}
        </h2>
        <form
          onSubmit={handleSubscribe}
          className="mx-auto mt-3 flex max-w-xs overflow-hidden rounded-sm border border-[#f1dce4] bg-white"
        >
          <input
            type="email"
            required
            value={newsEmail}
            onChange={(e) => setNewsEmail(e.target.value)}
            placeholder="Enter your email address"
            className="min-w-0 flex-1 px-3 py-2 text-xs focus:outline-none"
          />
          <button
            type="submit"
            className="bg-[#33262d] px-3.5 text-[10px] font-bold tracking-wider text-white"
          >
            JOIN
          </button>
        </form>
        {newsSuccess && (
          <p className="mt-2 text-xs font-semibold text-emerald-700">
            {isHi ? 'Style Club में जुड़ने के लिए धन्यवाद!' : 'Welcome to our Style Club!'}
          </p>
        )}

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setInquiryOpen(true)}
            className="rounded-sm border border-[#c66c8c] bg-white px-4 py-1.5 text-[11px] font-bold text-[#c66c8c] hover:bg-[#fff0f5]"
          >
            Product Inquiry
          </button>
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="rounded-sm bg-[#c66c8c] px-4 py-1.5 text-[11px] font-bold text-white hover:bg-[#a94d70]"
          >
            Open Bag ({totalBagCount})
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#30252b] px-4 py-5 text-center text-[11px] text-[#d5c5cc]">
        <p className="font-display text-sm font-bold tracking-widest text-white">
          NEW LOOK
        </p>
        <p className="mt-1">
          {isHi
            ? 'नया अंदाज़, हर दिन — Instagram ट्रेंड्स अब आपकी वेबसाइट पर।'
            : 'A new look every day — Instagram trends, now on your website.'}
        </p>
        <p className="mt-2 text-[#e9a9bd]">
          © 2026 NEW LOOK · Designed by Shivay Growth Studio
        </p>
      </footer>

      {/* Product Detail Quick-View Modal */}
      {detailProduct && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailProduct(null);
          }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="relative w-full max-w-md rounded-md bg-white p-5 shadow-2xl">
            <button
              type="button"
              onClick={() => setDetailProduct(null)}
              aria-label="Close product detail"
              className="absolute top-3 right-3 rounded p-1 text-slate-600 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[10px] font-bold tracking-widest text-[#c66c8c]">
              {detailProduct.category} · {detailProduct.tag}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-[#292329]">
              {detailProduct.name}
            </h3>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-base font-bold text-[#292329] tabular-nums">
                ₹{detailProduct.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-[#aaa] line-through tabular-nums">
                ₹{detailProduct.oldPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#66555d]">
              {detailProduct.description}
            </p>

            {/* Color selector */}
            <div className="mt-3">
              <span className="text-[10px] font-bold text-[#292329]">COLOUR</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {detailProduct.colors.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setDetailColor(c.label)}
                    className={`rounded-sm border px-2.5 py-1 text-[11px] ${
                      detailColor === c.label
                        ? 'border-[#c66c8c] bg-[#fff0f5] font-bold text-[#9d4264]'
                        : 'border-[#f1dce4] text-[#55464d]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-3">
              <span className="text-[10px] font-bold text-[#292329]">SIZE</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {detailProduct.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setDetailSize(s)}
                    className={`rounded-sm border px-2.5 py-1 text-[11px] ${
                      detailSize === s
                        ? 'border-[#c66c8c] bg-[#fff0f5] font-bold text-[#9d4264]'
                        : 'border-[#f1dce4] text-[#55464d]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={10}
                value={detailQty}
                onChange={(e) => setDetailQty(Math.max(1, Number(e.target.value) || 1))}
                aria-label="Quantity"
                className="w-16 rounded-sm border border-[#f1dce4] px-2.5 py-2 text-xs tabular-nums"
              />
              <button
                type="button"
                onClick={() => {
                  addItemToBag(detailProduct, detailSize, detailColor, detailQty);
                  setDetailProduct(null);
                  setBagOpen(true);
                }}
                className="flex-1 rounded-sm bg-[#c66c8c] py-2 text-xs font-bold tracking-wider text-white hover:bg-[#a94d70]"
              >
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Bag Modal */}
      {bagOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBagOpen(false);
          }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="relative w-full max-w-md rounded-md bg-white p-5 shadow-2xl">
            <button
              type="button"
              onClick={() => setBagOpen(false)}
              aria-label="Close bag"
              className="absolute top-3 right-3 rounded p-1 text-slate-600 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-display text-lg font-semibold text-[#292329]">
              Your Shopping Bag
            </h3>

            {bag.length > 0 ? (
              <div className="mt-3 max-h-60 divide-y divide-[#f1dce4] overflow-y-auto">
                {bag.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.size}-${item.color}`}
                    className="flex items-center justify-between gap-2 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#292329]">{item.product.name}</p>
                      <p className="text-[11px] text-[#81747b]">
                        {item.color} · Size {item.size} · ₹
                        {item.product.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateBagQty(idx, -1)}
                        className="rounded border border-[#f1dce4] p-1"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-4 text-center font-bold tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateBagQty(idx, 1)}
                        className="rounded border border-[#f1dce4] p-1"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateBagQty(idx, -item.qty)}
                        className="ml-1 text-[#c65d7d]"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-6 text-center text-xs text-[#81747b]">
                Your bag is currently empty.
              </p>
            )}

            <div className="mt-3 flex items-center justify-between border-t border-[#f1dce4] pt-3 text-sm font-bold text-[#292329]">
              <span>Total</span>
              <span className="tabular-nums">₹{totalBagAmount.toLocaleString('en-IN')}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={bag.length === 0}
                onClick={handleCheckoutToBot}
                className="flex-1 rounded-sm bg-[#c66c8c] py-2 text-[11px] font-bold tracking-wider text-white disabled:opacity-50"
              >
                ORDER ON WHATSAPP
              </button>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="rounded-sm border border-[#c66c8c] px-3 py-2 text-[11px] font-bold text-[#c66c8c]"
              >
                CONTINUE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Inquiry Modal */}
      {inquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInquiryOpen(false);
          }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="relative w-full max-w-sm rounded-md bg-white p-5 shadow-2xl">
            <button
              type="button"
              onClick={() => setInquiryOpen(false)}
              aria-label="Close inquiry modal"
              className="absolute top-3 right-3 rounded p-1 text-slate-600 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-[10px] font-bold tracking-widest text-[#c66c8c]">
              WE&apos;RE HERE TO HELP
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-[#292329]">
              Product Inquiry
            </h3>

            <form onSubmit={handleInquirySubmit} noValidate className="mt-3 space-y-2.5">
              <input
                type="text"
                value={inqName}
                onChange={(e) => setInqName(e.target.value)}
                placeholder="Your Name *"
                className="w-full rounded-sm border border-[#f1dce4] px-3 py-2 text-xs focus:border-[#c66c8c] focus:outline-none"
              />
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={inqPhone}
                onChange={(e) => setInqPhone(e.target.value)}
                placeholder="Mobile Number (10 digits) *"
                className="w-full rounded-sm border border-[#f1dce4] px-3 py-2 text-xs focus:border-[#c66c8c] focus:outline-none"
              />
              <select
                value={inqProduct}
                onChange={(e) => setInqProduct(e.target.value)}
                className="w-full rounded-sm border border-[#f1dce4] bg-white px-3 py-2 text-xs focus:border-[#c66c8c] focus:outline-none"
              >
                {NL_PRODUCTS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} — ₹{p.price.toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
              <textarea
                rows={2}
                value={inqMessage}
                onChange={(e) => setInqMessage(e.target.value)}
                placeholder="Write your question..."
                className="w-full rounded-sm border border-[#f1dce4] px-3 py-2 text-xs focus:border-[#c66c8c] focus:outline-none"
              />

              {inqError && (
                <p
                  role="alert"
                  className="rounded border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs text-rose-700"
                >
                  {inqError}
                </p>
              )}

              {inqSubmittedMsg && (
                <div className="rounded border border-emerald-200 bg-emerald-50 p-2.5 text-xs text-emerald-900">
                  <div className="flex items-center gap-1 font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inquiry sent to WhatsApp Bot!</span>
                  </div>
                  <a
                    href={buildWhatsAppUrl(inqSubmittedMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-bold text-[#c66c8c] underline"
                  >
                    Open Real WhatsApp →
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm bg-[#c66c8c] py-2 text-xs font-bold text-white"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>SEND INQUIRY ON WHATSAPP</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
