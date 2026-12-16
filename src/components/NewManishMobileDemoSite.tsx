import { FormEvent, PointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  FlipHorizontal,
  MapPin,
  Minus,
  Pause,
  Play,
  Plus,
  Search,
  Send,
  ShoppingBag,
  Smartphone,
  Star,
  Trash2,
  Truck,
  Wrench,
  X,
} from 'lucide-react';

interface NewManishMobileDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

type Lang = 'hi' | 'en';
type SortKey = 'popular' | 'low' | 'high' | 'discount';
type PaymentMode = 'COD' | 'UPI' | 'Pickup';

interface MobileProduct {
  id: string;
  brand: string;
  category: string;
  name: string;
  price: number;
  mrp: number;
  rating: string;
  reviews: string;
  gradient: [string, string];
  badgeText: string;
  bullets: string[];
  desc: string;
  specs: [string, string][];
}

const PRODUCTS: MobileProduct[] = [
  {
    id: 'vivo-v70',
    brand: 'Vivo',
    category: 'vivo',
    name: 'vivo V70 5G (Passion Red, 256 GB)',
    price: 38999,
    mrp: 44999,
    rating: '4.6',
    reviews: '1,840 Ratings',
    gradient: ['#9f1239', '#fb7185'],
    badgeText: 'ZEISS 50MP',
    bullets: ['12 GB RAM | 256 GB ROM', '6.78" AMOLED 120Hz', '50MP ZEISS Portrait Camera', '5500 mAh | 80W FlashCharge'],
    desc: 'ZEISS co-engineered portrait camera with Studio Aura Light and flagship Snapdragon performance.',
    specs: [
      ['Display', '6.78" 1.5K AMOLED 120Hz'],
      ['Rear Camera', '50MP ZEISS OIS + 50MP Portrait'],
      ['Front Camera', '50MP Eye AF'],
      ['Battery', '5500 mAh + 80W Fast Charge'],
    ],
  },
  {
    id: 'vivo-t4-pro',
    brand: 'Vivo',
    category: 'vivo',
    name: 'vivo T4 Pro 5G (Nitro Blue, 256 GB)',
    price: 29999,
    mrp: 34999,
    rating: '4.5',
    reviews: '2,100 Ratings',
    gradient: ['#1d4ed8', '#38bdf8'],
    badgeText: 'TURBO 5G',
    bullets: ['8 GB RAM | 256 GB ROM', '6.77" Curved AMOLED', '50MP Sony IMX OIS', '5600 mAh Battery'],
    desc: 'Built for smooth gaming and fast 5G connectivity at an unbeatable Kashipur store price.',
    specs: [
      ['Display', '6.77" Curved AMOLED 120Hz'],
      ['Camera', '50MP Sony OIS'],
      ['Battery', '5600 mAh + 80W'],
    ],
  },
  {
    id: 'samsung-s25-ultra',
    brand: 'Samsung',
    category: 'samsung',
    name: 'Samsung Galaxy S25 Ultra 5G (Titanium, 256 GB)',
    price: 112999,
    mrp: 129999,
    rating: '4.8',
    reviews: '4,120 Ratings',
    gradient: ['#1e293b', '#64748b'],
    badgeText: 'GALAXY AI',
    bullets: ['12 GB RAM | 256 GB ROM', '6.9" QHD+ Dynamic AMOLED 2X', '200MP Quad Telephoto + S-Pen', 'Snapdragon 8 Elite for Galaxy'],
    desc: 'Ultimate Titanium flagship with built-in S-Pen, Galaxy AI tools, and 200MP pro camera.',
    specs: [
      ['Display', '6.9" Dynamic AMOLED 2X'],
      ['Processor', 'Snapdragon 8 Elite'],
      ['Camera', '200MP + 50MP + 50MP + 10MP'],
      ['Battery', '5000 mAh + 45W'],
    ],
  },
  {
    id: 'samsung-m35',
    brand: 'Samsung',
    category: 'samsung',
    name: 'Samsung Galaxy M35 5G (Thunder Grey, 128 GB)',
    price: 19999,
    mrp: 24999,
    rating: '4.5',
    reviews: '3,420 Ratings',
    gradient: ['#334155', '#94a3b8'],
    badgeText: '6000 mAh',
    bullets: ['6 GB RAM | 128 GB ROM', '6.6" Super AMOLED 120Hz', '50MP OIS No-Shake Cam', '6000 mAh Monster Battery'],
    desc: 'Bestseller Samsung 5G smartphone with Gorilla Glass Victus+ protection and 4 OS upgrades.',
    specs: [
      ['Display', '6.6" sAMOLED 120Hz'],
      ['Battery', '6000 mAh'],
      ['Camera', '50MP OIS Triple'],
    ],
  },
  {
    id: 'apple-iphone-16',
    brand: 'Apple',
    category: 'apple',
    name: 'Apple iPhone 16 (Ultramarine, 128 GB)',
    price: 69900,
    mrp: 79900,
    rating: '4.7',
    reviews: '3,820 Ratings',
    gradient: ['#312e81', '#6366f1'],
    badgeText: 'A18 CHIP',
    bullets: ['A18 Bionic Chip | 128 GB ROM', '6.1" Super Retina XDR OLED', '48MP Fusion + Camera Control', 'Apple Intelligence & iOS 18'],
    desc: 'Official Apple India warranty iPhone 16 with A18 chip, Camera Control button, and USB-C.',
    specs: [
      ['Display', '6.1" Super Retina XDR OLED'],
      ['Processor', 'Apple A18 Bionic'],
      ['Camera', '48MP Fusion + 12MP Ultra-Wide'],
      ['Warranty', '1 Year Apple India Warranty'],
    ],
  },
  {
    id: 'apple-iphone-15',
    brand: 'Apple',
    category: 'apple',
    name: 'Apple iPhone 15 (Black, 128 GB)',
    price: 61999,
    mrp: 69900,
    rating: '4.7',
    reviews: '4,910 Ratings',
    gradient: ['#090d16', '#374151'],
    badgeText: 'DYNAMIC ISLAND',
    bullets: ['A16 Bionic | 128 GB ROM', '6.1" Super Retina XDR', '48MP Main + 2x Telephoto', 'USB-C | Ceramic Shield'],
    desc: 'Dynamic Island, 48MP main sensor, and all-day battery life available with EMI & exchange.',
    specs: [
      ['Display', '6.1" Super Retina XDR'],
      ['Processor', 'Apple A16 Bionic'],
      ['Camera', '48MP + 12MP'],
    ],
  },
  {
    id: 'oneplus-13s',
    brand: 'OnePlus',
    category: 'oneplus',
    name: 'OnePlus 13s 5G (Pink Satin, 256 GB)',
    price: 57999,
    mrp: 64999,
    rating: '4.7',
    reviews: '1,420 Ratings',
    gradient: ['#831843', '#f472b6'],
    badgeText: '8 ELITE',
    bullets: ['12 GB RAM | 256 GB ROM', '6.32" LTPO AMOLED 120Hz', '50MP Triple Camera | 32MP Front', '5850 mAh | 80W SuperVOOC'],
    desc: 'Compact powerhouse OnePlus 13s with Snapdragon 8 Elite and Silicon-Carbon battery.',
    specs: [
      ['Display', '6.32" 1.5K LTPO AMOLED'],
      ['Processor', 'Snapdragon 8 Elite'],
      ['Battery', '5850 mAh + 80W'],
    ],
  },
  {
    id: 'oneplus-nord5',
    brand: 'OnePlus',
    category: 'oneplus',
    name: 'OnePlus Nord 5 5G (Marble Sands, 256 GB)',
    price: 31999,
    mrp: 34999,
    rating: '4.5',
    reviews: '1,890 Ratings',
    gradient: ['#334155', '#64748b'],
    badgeText: '6800 mAh',
    bullets: ['8 GB RAM | 256 GB ROM', '6.83" 1.5K 145Hz AMOLED', '50MP Sony Main | 16MP Front', 'Snapdragon 8s Gen 3 | 80W'],
    desc: 'Flagship-grade Nord 5 with 145Hz Fluid AMOLED and massive 6800mAh battery.',
    specs: [
      ['Display', '6.83" 1.5K 145Hz AMOLED'],
      ['Processor', 'Snapdragon 8s Gen 3'],
      ['Battery', '6800 mAh + 80W'],
    ],
  },
  {
    id: 'oppo-reno12',
    brand: 'Oppo',
    category: 'oppo',
    name: 'Oppo Reno 12 5G (Astral Silver, 256 GB)',
    price: 32999,
    mrp: 37999,
    rating: '4.5',
    reviews: '1,020 Ratings',
    gradient: ['#475569', '#cbd5e1'],
    badgeText: 'AI PORTRAIT',
    bullets: ['8 GB RAM | 256 GB ROM', '6.7" 120Hz Curved AMOLED', '50MP OIS + AI Eraser 2.0', '5000 mAh | 80W SUPERVOOC'],
    desc: 'Sleek AI portrait smartphone with 80W SuperVOOC charging and ultra-tough display.',
    specs: [
      ['Display', '6.7" Curved AMOLED 120Hz'],
      ['Charging', '80W SUPERVOOC'],
    ],
  },
  {
    id: 'realme-p4s',
    brand: 'Realme',
    category: 'realme',
    name: 'Realme P4s 5G (Titanium Gray, 128 GB)',
    price: 32999,
    mrp: 39999,
    rating: '4.4',
    reviews: '1,848 Ratings',
    gradient: ['#1c1917', '#d97706'],
    badgeText: '8000 mAh',
    bullets: ['8 GB RAM | 128 GB ROM', '6.78" 1.5K AMOLED 120Hz', '50MP + 8MP | 16MP Front', '8000 mAh | 80W Charge'],
    desc: 'Massive 8000mAh battery champion with Dimensity 7400 Ultra and crisp 1.5K AMOLED.',
    specs: [
      ['Display', '6.78" 1.5K AMOLED'],
      ['Battery', '8000 mAh + 80W'],
    ],
  },
  {
    id: 'redmi-note17',
    brand: 'Redmi',
    category: 'redmi',
    name: 'Redmi Note 17 5G (Arctic Blue, 256 GB)',
    price: 27999,
    mrp: 31999,
    rating: '4.5',
    reviews: '2,430 Ratings',
    gradient: ['#0c4a6e', '#0284c7'],
    badgeText: 'HYPEROS 3',
    bullets: ['8 GB RAM | 256 GB ROM', '6.99" FHD+ AMOLED 120Hz', '50MP AI Camera | 16MP Front', '6000 mAh | HyperOS 3'],
    desc: 'Giant 6.99" AMOLED display, Snapdragon 6 Gen 3, and 6000mAh all-day power.',
    specs: [
      ['Display', '6.99" AMOLED 120Hz'],
      ['Battery', '6000 mAh'],
    ],
  },
  {
    id: 'moto-edge60',
    brand: 'Motorola',
    category: 'motorola',
    name: 'Motorola Edge 60 Fusion 5G (256 GB)',
    price: 24999,
    mrp: 29999,
    rating: '4.5',
    reviews: '1,320 Ratings',
    gradient: ['#0f172a', '#0ea5e9'],
    badgeText: 'IP68 CURVED',
    bullets: ['8 GB RAM | 256 GB ROM', '6.67" Quad-Curved AMOLED', '50MP Sony LYTIA OIS', '5500 mAh | 68W TurboPower'],
    desc: 'Premium quad-curved display with Sony LYTIA camera and IP68 water resistance.',
    specs: [
      ['Display', '6.67" Quad-Curved 120Hz'],
      ['Protection', 'IP68 / IP69'],
    ],
  },
  {
    id: 'iqoo-neo10r',
    brand: 'iQOO',
    category: 'iqoo',
    name: 'iQOO Neo 10R 5G (Raging Blue, 256 GB)',
    price: 26999,
    mrp: 31999,
    rating: '4.6',
    reviews: '1,640 Ratings',
    gradient: ['#1e1b4b', '#4f46e5'],
    badgeText: 'GAMING PRO',
    bullets: ['8 GB RAM | 256 GB ROM', '1.5K 144Hz Esports AMOLED', 'Snapdragon 8s Gen 3', '6400 mAh + 80W FlashCharge'],
    desc: 'Esports-ready 144Hz AMOLED smartphone built for high-FPS BGMI and sustained gaming.',
    specs: [
      ['Display', '1.5K 144Hz AMOLED'],
      ['Processor', 'Snapdragon 8s Gen 3'],
    ],
  },
  {
    id: 'nothing-3a',
    brand: 'Nothing',
    category: 'nothing',
    name: 'Nothing Phone (3a) 5G (Black, 256 GB)',
    price: 24999,
    mrp: 29999,
    rating: '4.5',
    reviews: '1,490 Ratings',
    gradient: ['#18181b', '#52525b'],
    badgeText: 'GLYPH UI',
    bullets: ['8 GB RAM | 256 GB ROM', 'Iconic Glyph Interface', '50MP Triple Periscope Cam', 'Clean Nothing OS'],
    desc: 'Signature transparent Glyph design with bloatware-free OS and telephoto portrait lens.',
    specs: [
      ['Design', 'Glyph LED Interface'],
      ['Camera', '50MP Triple System'],
    ],
  },
  {
    id: 'poco-x7-pro',
    brand: 'Poco',
    category: 'poco',
    name: 'Poco X7 Pro 5G (Yellow, 256 GB)',
    price: 27999,
    mrp: 33999,
    rating: '4.6',
    reviews: '2,210 Ratings',
    gradient: ['#854d0e', '#eab308'],
    badgeText: 'DIMENSITY 8400',
    bullets: ['12 GB RAM | 256 GB ROM', '6.67" 1.5K CrystalRes AMOLED', '6550 mAh Silicon-Carbon', '90W HyperCharge'],
    desc: 'Flagship killer speed with 90W HyperCharge and massive 6550mAh battery.',
    specs: [
      ['Processor', 'Dimensity 8400-Ultra'],
      ['Charging', '90W HyperCharge'],
    ],
  },
  {
    id: 'acc-boat-pb',
    brand: 'boAt',
    category: 'accessories',
    name: 'boAt EnergyShroom PB400 20000mAh Power Bank',
    price: 1999,
    mrp: 2999,
    rating: '4.5',
    reviews: '1,430 Ratings',
    gradient: ['#111827', '#dc2626'],
    badgeText: '22.5W FAST',
    bullets: ['20000mAh Li-Polymer', '22.5W Quick Charge + PD', 'Dual USB + Type-C Input/Output', '1 Year Warranty'],
    desc: 'Genuine boAt fast-charging 20000mAh power bank with 2-way Type-C PD support.',
    specs: [
      ['Capacity', '20000 mAh'],
      ['Output', '22.5W Fast Charging'],
    ],
  },
  {
    id: 'acc-boat-airdopes',
    brand: 'boAt',
    category: 'accessories',
    name: 'boAt Airdopes 161 TWS Earbuds (50H)',
    price: 1199,
    mrp: 2499,
    rating: '4.4',
    reviews: '4,820 Ratings',
    gradient: ['#0f172a', '#ef4444'],
    badgeText: '50H PLAYBACK',
    bullets: ['50 Hours Total Playback', 'ASAP Charge (10m = 180m)', 'IPX4 Water Resistant', 'Bluetooth v5.1'],
    desc: 'India’s favourite TWS earbuds with 10mm drivers and instant Wake N Pair.',
    specs: [
      ['Playback', '50 Hours'],
      ['Drivers', '10mm Dynamic'],
    ],
  },
  {
    id: 'acc-charger-65w',
    brand: 'Accessories',
    category: 'accessories',
    name: '65W SuperVOOC / Type-C Fast Charger + Cable',
    price: 1399,
    mrp: 1999,
    rating: '4.6',
    reviews: '620 Ratings',
    gradient: ['#065f46', '#10b981'],
    badgeText: 'ORIGINAL ADAPTER',
    bullets: ['65W High-Speed Adapter', 'Original 6A Type-C Cable', 'Over-voltage Surge Protection', 'Store Tested'],
    desc: 'Original fast-charging adapter compatible with OnePlus, Oppo, Realme, and Vivo.',
    specs: [
      ['Wattage', '65W SuperVOOC'],
      ['Cable', '6A Type-C Included'],
    ],
  },
  {
    id: 'svc-screen-replace',
    brand: 'Service',
    category: 'services',
    name: 'Same-Day Screen Replacement (All Brands)',
    price: 999,
    mrp: 2500,
    rating: '4.6',
    reviews: '340 Ratings',
    gradient: ['#1e3a8a', '#2563eb'],
    badgeText: 'EXPERT REPAIR',
    bullets: ['Original OG & Diamond Glass', 'Vivo / Oppo / Samsung / Redmi', '90-Day Touch Warranty', 'Ready in 60 Mins'],
    desc: 'Professional display replacement at New Sabji Mandi, Kashipur while you wait.',
    specs: [
      ['Turnaround', '60 Minutes'],
      ['Support', 'All Major Brands'],
    ],
  },
  {
    id: 'svc-battery-replace',
    brand: 'Service',
    category: 'services',
    name: 'Original Battery Replacement Service',
    price: 699,
    mrp: 1800,
    rating: '4.5',
    reviews: '260 Ratings',
    gradient: ['#064e3b', '#059669'],
    badgeText: '6 MO WARRANTY',
    bullets: ['Zero Battery Drain Guarantee', 'Safe Heat-Tested Installation', 'Same-Day Pickup in Kashipur'],
    desc: 'Restore full-day backup with tested original-grade smartphone batteries.',
    specs: [
      ['Warranty', '6 Months Store Warranty'],
      ['Turnaround', '45 Minutes'],
    ],
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Deals' },
  { id: 'vivo', label: 'Vivo' },
  { id: 'samsung', label: 'Samsung' },
  { id: 'apple', label: 'iPhone' },
  { id: 'oneplus', label: 'OnePlus' },
  { id: 'realme', label: 'Realme' },
  { id: 'redmi', label: 'Redmi' },
  { id: 'motorola', label: 'Motorola' },
  { id: 'iqoo', label: 'iQOO' },
  { id: 'nothing', label: 'Nothing' },
  { id: 'poco', label: 'Poco' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'services', label: 'Repair' },
];

const STAGE_PHONES = [
  { label: 'Vivo', model: 'V70 5G', sub: 'ZEISS 50MP & Aura Light', grad: ['#9f1239', '#fb7185'] },
  { label: 'Samsung', model: 'S25 Ultra', sub: 'Galaxy AI & 200MP Cam', grad: ['#1e293b', '#64748b'] },
  { label: 'Apple', model: 'iPhone 16', sub: 'A18 Chip & Camera Control', grad: ['#312e81', '#6366f1'] },
  { label: 'OnePlus', model: '13s 5G', sub: 'Snapdragon 8 Elite 5850mAh', grad: ['#831843', '#f472b6'] },
];

const LABELS = {
  hi: {
    subtitle: 'न्यू सब्जी मंडी, काशीपुर · 1-दिन होम डिलीवरी',
    searchPh: 'Vivo, iPhone, Samsung, boAt या Repair खोजें...',
    openNow: 'अभी खुला है',
    dragRotate: 'घुमाने के लिए खींचें 360°',
    flip3d: 'फ्लिप 3D',
    autoOn: 'ऑटो: चालू',
    autoOff: 'ऑटो: बंद',
    addToBag: 'बैग में डालें',
    waOrder: 'WA ऑर्डर',
    viewDetails: 'पूरी जानकारी',
    buyNow: 'अभी खरीदें (1-दिन)',
    myBag: 'मेरा बैग (1-दिन डिलीवरी)',
    emptyBag: 'आपका बैग खाली है। कुछ प्रोडक्ट जोड़ें!',
    bagTotal: 'कुल राशि',
    sendOrder: 'व्हाट्सऐप पर पूरा ऑर्डर भेजें',
    namePh: 'आपका पूरा नाम *',
    phonePh: '10-digit मोबाइल नंबर *',
    addressPh: 'काशीपुर में डिलीवरी पता *',
    cod: 'कैश ऑन डिलीवरी (COD)',
    upi: 'यूपीआई / ऑनलाइन भुगतान',
    pickup: 'स्टोर पिकअप (न्यू सब्जी मंडी)',
    noProducts: 'कोई प्रोडक्ट नहीं मिला। दूसरा सर्च करें।',
  },
  en: {
    subtitle: 'New Sabji Mandi, Kashipur · 1-Day Home Delivery',
    searchPh: 'Search Vivo, iPhone, Samsung, boAt or Repair...',
    openNow: 'Open Now',
    dragRotate: 'Drag to Rotate 360°',
    flip3d: 'Flip 3D',
    autoOn: 'Auto: ON',
    autoOff: 'Auto: OFF',
    addToBag: 'Add to Bag',
    waOrder: 'WA Order',
    viewDetails: 'View Details',
    buyNow: 'Buy Now (1-Day)',
    myBag: 'My Shopping Bag (1-Day Delivery)',
    emptyBag: 'Your bag is empty. Add some products!',
    bagTotal: 'Total Amount',
    sendOrder: 'Send Full Order on WhatsApp',
    namePh: 'Your Full Name *',
    phonePh: '10-digit Mobile Number *',
    addressPh: 'Delivery Address in Kashipur *',
    cod: 'Cash on Delivery (COD)',
    upi: 'UPI / Online Payment',
    pickup: 'Store Pickup (New Sabji Mandi)',
    noProducts: 'No products found. Try another search.',
  },
} as const;

function formatINR(val: number): string {
  return `₹${val.toLocaleString('en-IN')}`;
}

export function NewManishMobileDemoSite({ onSubmitToBot }: NewManishMobileDemoSiteProps) {
  const [lang, setLang] = useState<Lang>('hi');
  const [activeCat, setActiveCat] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('popular');
  const [bag, setBag] = useState<Record<string, number>>({});
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<MobileProduct | null>(null);
  const [toast, setToast] = useState('');

  // Interactive 3D Phone Stage State
  const [stageIdx, setStageIdx] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);
  const [rot, setRot] = useState({ x: 6, y: 24 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  // Bag Checkout State
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custAddr, setCustAddr] = useState('');
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('COD');

  const tr = LABELS[lang];
  const toastTimerRef = useRef<number | null>(null);

  function notify(msg: string) {
    setToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2500);
  }

  useEffect(() => {
    if (!autoSpin) return;
    let last = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const dt = now - last;
      last = now;
      setRot((prev) => ({ ...prev, y: (prev.y + dt * 0.04) % 360 }));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [autoSpin]);

  function handleStagePointerDown(e: PointerEvent<HTMLDivElement>) {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setAutoSpin(false);
  }

  function handleStagePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    setRot((prev) => ({
      x: Math.max(-40, Math.min(40, prev.x - dy * 0.4)),
      y: (prev.y + dx * 0.5) % 360,
    }));
  }

  function handleStagePointerUp() {
    dragRef.current.active = false;
  }

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = activeCat === 'all' || p.category === activeCat;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'low') return a.price - b.price;
      if (sortBy === 'high') return b.price - a.price;
      if (sortBy === 'discount') {
        const discA = (a.mrp - a.price) / a.mrp;
        const discB = (b.mrp - b.price) / b.mrp;
        return discB - discA;
      }
      return 0;
    });
  }, [activeCat, search, sortBy]);

  const bagItems = useMemo(() => PRODUCTS.filter((p) => (bag[p.id] ?? 0) > 0), [bag]);
  const bagCount = useMemo(() => Object.values(bag).reduce((s, n) => s + n, 0), [bag]);
  const bagTotal = useMemo(
    () => bagItems.reduce((s, p) => s + p.price * (bag[p.id] ?? 0), 0),
    [bagItems, bag]
  );
  const bagSavings = useMemo(
    () => bagItems.reduce((s, p) => s + (p.mrp - p.price) * (bag[p.id] ?? 0), 0),
    [bagItems, bag]
  );

  function addToBag(id: string, openDrawer = false) {
    setBag((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    notify(lang === 'hi' ? 'बैग में जोड़ा गया!' : 'Added to Bag!');
    if (openDrawer) setBagOpen(true);
  }

  function stepBag(id: string, delta: number) {
    setBag((prev) => {
      const next = (prev[id] ?? 0) + delta;
      const copy = { ...prev };
      if (next <= 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });
  }

  function handleQuickWaOrder(product: MobileProduct) {
    const msg = `Hello New Manish Mobile! I want to order: ${product.name} (Price: ${formatINR(product.price)}). Please share best Kashipur store offer & 1-day delivery slot.`;
    onSubmitToBot(msg, 'Mobile Buyer', `${product.name} (${formatINR(product.price)})`);
    notify('Order sent to WhatsApp Bot!');
  }

  function handleBagCheckout(e: FormEvent) {
    e.preventDefault();
    if (bagItems.length === 0) return;
    if (!custName.trim() || !custPhone.trim() || !custAddr.trim()) {
      notify(lang === 'hi' ? 'कृपया सभी विवरण भरें' : 'Please fill all details');
      return;
    }
    const itemLines = bagItems
      .map((p) => `• ${p.name} × ${bag[p.id]} = ${formatINR(p.price * bag[p.id])}`)
      .join('\n');
    const msg =
      `📱 *New Manish Mobile (1-Day Delivery)*\n\n` +
      `${itemLines}\n\n` +
      `Total: ${formatINR(bagTotal)} (Saved ${formatINR(bagSavings)})\n` +
      `Payment: ${paymentMode}\n\n` +
      `Name: ${custName.trim()}\n` +
      `Phone: ${custPhone.trim()}\n` +
      `Address: ${custAddr.trim()}`;
    onSubmitToBot(msg, custName.trim(), `${bagCount} Items · ${formatINR(bagTotal)}`);
    setBagOpen(false);
    notify('Full order sent to WhatsApp!');
  }

  const stagePhone = STAGE_PHONES[stageIdx] ?? STAGE_PHONES[0];

  return (
    <div className="relative min-h-[640px] bg-[#f1f3f6] text-[#212121]">
      {/* Inline Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-xl bg-[#172337] px-4 py-2 text-xs font-semibold text-white shadow-xl"
        >
          <Check className="h-3.5 w-3.5 text-[#ffe500]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Flipkart-Style Top Header */}
      <header className="sticky top-0 z-20 bg-[#2874f0] px-4 py-2.5 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-white text-sm font-black text-[#2874f0] shadow">
              NM
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-extrabold tracking-tight">New Manish Mobile</span>
                <span className="rounded bg-[#ffe500] px-1.5 py-0.5 text-[9px] font-black text-[#172337] uppercase">
                  Plus
                </span>
              </div>
              <p className="text-[11px] text-blue-100">{tr.subtitle}</p>
            </div>
          </div>

          <div className="order-3 w-full sm:order-2 sm:w-auto sm:flex-1 sm:max-w-sm">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#2874f0]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tr.searchPh}
                className="w-full rounded-sm bg-white py-1.5 pr-3 pl-9 text-xs text-[#212121] placeholder-slate-500 outline-none"
              />
            </div>
          </div>

          <div className="order-2 flex items-center gap-2 sm:order-3">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
              className="rounded-sm bg-white/15 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-white/25"
            >
              {lang === 'hi' ? 'EN' : 'हिं'}
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#ffe500] px-3 py-1.5 text-xs font-extrabold text-[#172337] shadow hover:brightness-95"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bag ({bagCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner with 360° 3D Rotating Smartphone Stage */}
      <section className="bg-gradient-to-r from-[#172337] via-[#1e3a8a] to-[#2874f0] px-4 py-6 text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="space-y-3 md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold">
              <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
              <span>{tr.openNow} · New Sabji Mandi, Kashipur</span>
            </div>
            <h1 className="text-2xl font-black leading-tight sm:text-3xl">
              5G Smartphones, Original boAt Accessories &amp; Same-Day Repair
            </h1>
            <p className="text-xs leading-relaxed text-blue-100 sm:text-sm">
              Vivo, Samsung, Apple iPhone, OnePlus, Realme, Redmi, Motorola, iQOO &amp; Nothing — Zero Down-Payment EMI, Old Phone Exchange &amp; 1-Day Home Delivery in Kashipur.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1">
                <Truck className="h-3.5 w-3.5 text-[#ffe500]" />
                1-Day Kashipur Delivery
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1">
                <Wrench className="h-3.5 w-3.5 text-[#ffe500]" />
                60-Min Screen Repair
              </span>
              <a
                href="https://maps.google.com/?q=New+Manish+Mobile+New+Sabji+Mandi+Kashipur"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-[#ffe500] px-2.5 py-1 font-bold text-[#172337]"
              >
                <MapPin className="h-3.5 w-3.5" />
                Kashipur Store Map
              </a>
            </div>
          </div>

          {/* 3D Interactive 360° Phone Stage */}
          <div className="flex flex-col items-center rounded-2xl border border-white/15 bg-black/25 p-4 md:col-span-5">
            <div
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              style={{ perspective: '900px' }}
              className="flex h-44 w-full cursor-grab items-center justify-center touch-pan-y select-none active:cursor-grabbing"
            >
              <div
                style={{
                  transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
                  background: `linear-gradient(145deg, ${stagePhone.grad[0]}, ${stagePhone.grad[1]})`,
                }}
                className="relative flex h-40 w-24 flex-col justify-between rounded-2xl border-2 border-white/40 p-2.5 text-white shadow-2xl transition-transform duration-75"
              >
                <div className="mx-auto h-1 w-7 rounded-full bg-black/50" />
                <div className="text-center">
                  <Smartphone className="mx-auto mb-1 h-7 w-7 text-white/90" />
                  <p className="text-[10px] font-bold tracking-wider uppercase opacity-80">
                    {stagePhone.label}
                  </p>
                  <p className="text-xs font-black">{stagePhone.model}</p>
                </div>
                <p className="text-center text-[8px] font-semibold text-white/85">
                  {stagePhone.sub}
                </p>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
              {STAGE_PHONES.map((sp, idx) => (
                <button
                  key={sp.label}
                  type="button"
                  onClick={() => setStageIdx(idx)}
                  className={`rounded-md px-2 py-1 text-[10px] font-bold transition ${
                    stageIdx === idx ? 'bg-[#ffe500] text-[#172337]' : 'bg-white/15 text-white'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>

            <div className="mt-2 flex items-center gap-2 text-[10px]">
              <button
                type="button"
                onClick={() => setAutoSpin((p) => !p)}
                className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-1 font-semibold hover:bg-white/25"
              >
                {autoSpin ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{autoSpin ? tr.autoOn : tr.autoOff}</span>
              </button>
              <button
                type="button"
                onClick={() => setRot((r) => ({ ...r, y: r.y + 180 }))}
                className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-1 font-semibold hover:bg-white/25"
              >
                <FlipHorizontal className="h-3 w-3" />
                <span>{tr.flip3d}</span>
              </button>
              <span className="text-blue-200">{tr.dragRotate}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Bar + Sort */}
      <div className="border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-1 gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((c) => {
              const active = activeCat === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCat(c.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold transition ${
                    active
                      ? 'bg-[#2874f0] text-white'
                      : 'bg-[#f1f3f6] text-[#212121] hover:bg-blue-50'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            aria-label="Sort products"
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#212121]"
          >
            <option value="popular">Popularity</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="discount">Discount: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <main className="mx-auto max-w-6xl p-4">
        <p className="mb-3 text-xs font-semibold text-slate-600">
          Showing {filteredProducts.length} products · Kashipur Instant Stock
        </p>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((p) => {
              const discountPct = Math.round(((p.mrp - p.price) / p.mrp) * 100);
              return (
                <article
                  key={p.id}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    {/* Visual Product Poster */}
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(p)}
                      style={{
                        background: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})`,
                      }}
                      className="relative mb-3 flex h-32 w-full flex-col items-center justify-center rounded-lg text-white"
                    >
                      <span className="absolute top-2 left-2 rounded bg-black/35 px-1.5 py-0.5 text-[9px] font-bold">
                        {p.badgeText}
                      </span>
                      <span className="absolute top-2 right-2 rounded bg-[#ffe500] px-1.5 py-0.5 text-[9px] font-black text-[#172337]">
                        {discountPct}% OFF
                      </span>
                      <Smartphone className="h-9 w-9 text-white/95" />
                      <span className="mt-1 text-[11px] font-bold tracking-wider uppercase">
                        {p.brand}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedProduct(p)}
                      className="text-left text-xs font-bold leading-snug text-[#212121] hover:text-[#2874f0]"
                    >
                      {p.name}
                    </button>

                    <div className="mt-1.5 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-0.5 rounded bg-[#388e3c] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {p.rating}
                        <Star className="h-2.5 w-2.5 fill-white" />
                      </span>
                      <span className="text-[10px] text-slate-500">({p.reviews})</span>
                    </div>

                    <ul className="mt-2 space-y-0.5 text-[10px] text-slate-600">
                      {p.bullets.slice(0, 2).map((b) => (
                        <li key={b} className="truncate">
                          • {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 border-t border-slate-100 pt-2.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-black text-[#212121] tabular-nums">
                        {formatINR(p.price)}
                      </span>
                      <span className="text-[11px] text-slate-400 line-through tabular-nums">
                        {formatINR(p.mrp)}
                      </span>
                      <span className="text-[10px] font-bold text-[#388e3c]">
                        {discountPct}% off
                      </span>
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => addToBag(p.id)}
                        className="rounded bg-[#ff9f00] py-1.5 text-[11px] font-extrabold text-white hover:brightness-95"
                      >
                        {tr.addToBag}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickWaOrder(p)}
                        className="rounded bg-[#25d366] py-1.5 text-[11px] font-extrabold text-[#052e16] hover:brightness-95"
                      >
                        {tr.waOrder}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="rounded-lg bg-white p-8 text-center text-sm text-slate-500">
            {tr.noProducts}
          </p>
        )}
      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProduct(null);
          }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold text-[#2874f0] uppercase">
                  {selectedProduct.brand} · Assured Kashipur Store
                </p>
                <h3 className="text-base font-extrabold text-[#212121]">
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-3 flex items-baseline gap-2.5">
              <span className="text-xl font-black text-[#212121]">
                {formatINR(selectedProduct.price)}
              </span>
              <span className="text-xs text-slate-400 line-through">
                {formatINR(selectedProduct.mrp)}
              </span>
              <span className="text-xs font-bold text-[#388e3c]">
                Save {formatINR(selectedProduct.mrp - selectedProduct.price)}
              </span>
            </div>

            <p className="mb-3 text-xs leading-relaxed text-slate-600">{selectedProduct.desc}</p>

            <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="mb-1.5 text-xs font-bold text-[#212121]">Key Highlights &amp; Specs</p>
              <ul className="space-y-1 text-xs text-slate-700">
                {selectedProduct.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
              <div className="mt-2.5 grid grid-cols-2 gap-1.5 border-t border-slate-200 pt-2 text-[11px]">
                {selectedProduct.specs.map(([k, v]) => (
                  <div key={k}>
                    <span className="text-slate-500">{k}: </span>
                    <strong className="text-[#212121]">{v}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToBag(selectedProduct.id, true);
                  setSelectedProduct(null);
                }}
                className="rounded-lg bg-[#fb641b] py-2.5 text-xs font-extrabold text-white"
              >
                {tr.buyNow}
              </button>
              <button
                type="button"
                onClick={() => {
                  handleQuickWaOrder(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="rounded-lg bg-[#25d366] py-2.5 text-xs font-extrabold text-[#052e16]"
              >
                {tr.waOrder}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Bag Drawer */}
      {bagOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setBagOpen(false);
          }}
          className="fixed inset-0 z-40 flex justify-end bg-black/50"
        >
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#2874f0] px-4 py-3 text-white">
              <span className="text-sm font-bold">{tr.myBag}</span>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="rounded p-1 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {bagItems.length > 0 ? (
                <div className="space-y-3">
                  {bagItems.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 p-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#212121]">{p.name}</p>
                        <p className="text-xs font-semibold text-[#388e3c]">
                          {formatINR(p.price)} × {bag[p.id]} = {formatINR(p.price * bag[p.id])}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => stepBag(p.id, -1)}
                          className="grid h-7 w-7 place-items-center rounded border border-slate-300"
                        >
                          {bag[p.id] === 1 ? (
                            <Trash2 className="h-3 w-3 text-rose-600" />
                          ) : (
                            <Minus className="h-3 w-3" />
                          )}
                        </button>
                        <span className="w-5 text-center text-xs font-bold">{bag[p.id]}</span>
                        <button
                          type="button"
                          onClick={() => stepBag(p.id, 1)}
                          className="grid h-7 w-7 place-items-center rounded border border-slate-300"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="rounded-lg bg-emerald-50 p-3 text-xs">
                    <div className="flex justify-between font-bold text-[#212121]">
                      <span>{tr.bagTotal}:</span>
                      <span>{formatINR(bagTotal)}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#388e3c]">
                      You save {formatINR(bagSavings)} on this order!
                    </p>
                  </div>

                  <form onSubmit={handleBagCheckout} className="space-y-2.5 border-t pt-3">
                    <input
                      required
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                      placeholder={tr.namePh}
                      className="w-full rounded border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#2874f0]"
                    />
                    <input
                      required
                      type="tel"
                      value={custPhone}
                      onChange={(e) => setCustPhone(e.target.value)}
                      placeholder={tr.phonePh}
                      className="w-full rounded border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#2874f0]"
                    />
                    <textarea
                      required
                      rows={2}
                      value={custAddr}
                      onChange={(e) => setCustAddr(e.target.value)}
                      placeholder={tr.addressPh}
                      className="w-full rounded border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#2874f0]"
                    />
                    <select
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value as PaymentMode)}
                      className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
                    >
                      <option value="COD">{tr.cod}</option>
                      <option value="UPI">{tr.upi}</option>
                      <option value="Pickup">{tr.pickup}</option>
                    </select>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#25d366] py-2.5 text-xs font-extrabold text-[#052e16]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{tr.sendOrder}</span>
                    </button>
                  </form>
                </div>
              ) : (
                <p className="py-12 text-center text-xs text-slate-500">{tr.emptyBag}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
