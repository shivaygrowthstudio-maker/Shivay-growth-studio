import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle,
  Clock,
  Download,
  Eye,
  KeyRound,
  Lock,
  LogOut,
  MapPin,
  Package,
  Phone,
  RefreshCw,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/demos';

interface PartyPilotDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

interface CakeOrder {
  flavor: string;
  weight: string;
  shape: string;
  message: string;
  notes: string;
  photo?: string;
}

interface BouquetOrder {
  type: string;
  color: string;
  message: string;
}

interface PartyItem {
  name: string;
  qty: number;
}

interface PilotOrder {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  occasion: string;
  cake: CakeOrder | null;
  bouquet: BouquetOrder | null;
  party: PartyItem[];
  fulfillment: string;
  date: string;
  time: string;
  address: string;
  advance: number;
  notes: string;
  estimate: number;
  status:
    | 'New'
    | 'Confirmed'
    | 'Design Pending'
    | 'Design Approved'
    | 'Production'
    | 'Ready'
    | 'Out for Delivery'
    | 'Delivered'
    | 'Cancelled';
}

const DBKEY = 'partypilot_v1';
const SETTINGS_KEY = 'partypilot_settings_v1';

const PARTY_CATALOG = [
  'Balloons',
  'Birthday Candles',
  'Banner',
  'Party Caps',
  'Decoration Kit',
  'Raksha Bandhan Special',
];

const STATUS_LIST: PilotOrder['status'][] = [
  'New',
  'Confirmed',
  'Design Pending',
  'Design Approved',
  'Production',
  'Ready',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

const INITIAL_DEMO_ORDERS: PilotOrder[] = [
  {
    id: 'PP83921049',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    name: 'Suresh Chandra',
    phone: '9897123456',
    occasion: 'Birthday',
    cake: {
      flavor: 'Chocolate',
      weight: '1.5',
      shape: 'Round',
      message: 'Happy 10th Birthday Aarav!',
      notes: 'Blue chocolate drip design with stars',
    },
    bouquet: {
      type: 'Chocolate Bouquet',
      color: 'Mixed',
      message: 'Many Happy Returns!',
    },
    party: [
      { name: 'Balloons', qty: 2 },
      { name: 'Birthday Candles', qty: 1 },
      { name: 'Banner', qty: 1 },
    ],
    fulfillment: 'Home Delivery',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '4 PM - 6 PM',
    address: 'Near Gandhi Park, Station Road, Kashipur',
    advance: 500,
    notes: 'Please call 15 mins before delivery',
    estimate: 1150,
    status: 'Confirmed',
  },
  {
    id: 'PP83915820',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    name: 'Pooja Rawat',
    phone: '9837567890',
    occasion: 'Anniversary',
    cake: {
      flavor: 'Red Velvet',
      weight: '2',
      shape: 'Heart',
      message: 'Happy 5th Anniversary Sweetheart',
      notes: 'Fresh cream with red roses garnish',
    },
    bouquet: {
      type: 'Rose Bouquet',
      color: 'Red',
      message: 'Forever & Always',
    },
    party: [{ name: 'Decoration Kit', qty: 1 }],
    fulfillment: 'Shop Pickup',
    date: new Date().toISOString().split('T')[0],
    time: '6 PM - 8 PM',
    address: 'Shop Pickup (Kashipur)',
    advance: 800,
    notes: 'Will collect by car',
    estimate: 1450,
    status: 'Ready',
  },
];

export function PartyPilotDemoSite({ onSubmitToBot }: PartyPilotDemoSiteProps) {
  const [activeTab, setActiveTab] = useState<'customer' | 'about' | 'adminLogin' | 'admin'>('customer');
  const [orders, setOrders] = useState<PilotOrder[]>([]);
  const [settings, setSettings] = useState<{ pin?: string; waNumber?: string }>({
    pin: '1234',
    waNumber: '919876543210',
  });

  // Admin auth
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);

  // Form states
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [occasion, setOccasion] = useState('Birthday');

  // Cake
  const [wantCake, setWantCake] = useState(true);
  const [cakeFlavor, setCakeFlavor] = useState('Chocolate');
  const [cakeWeight, setCakeWeight] = useState('1');
  const [cakeShape, setCakeShape] = useState('Round');
  const [cakeMessage, setCakeMessage] = useState('');
  const [cakeNotes, setCakeNotes] = useState('');
  const [cakePhotoData, setCakePhotoData] = useState('');

  // Bouquet
  const [wantBouquet, setWantBouquet] = useState(false);
  const [bouquetType, setBouquetType] = useState('Rose Bouquet');
  const [bouquetColor, setBouquetColor] = useState('Red');
  const [bouquetMessage, setBouquetMessage] = useState('');

  // Party items
  const [selectedParty, setSelectedParty] = useState<Record<string, { selected: boolean; qty: number }>>(() => {
    const init: Record<string, { selected: boolean; qty: number }> = {};
    PARTY_CATALOG.forEach((item) => {
      init[item] = { selected: false, qty: 1 };
    });
    return init;
  });

  // Delivery
  const [fulfillment, setFulfillment] = useState<'Home Delivery' | 'Shop Pickup' | 'Quick Visit'>('Home Delivery');
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('4 PM - 6 PM');
  const [advance, setAdvance] = useState('0');
  const [address, setAddress] = useState('');
  const [extraNotes, setExtraNotes] = useState('');

  // Toast / Confirmation
  const [confirmationOrder, setConfirmationOrder] = useState<PilotOrder | null>(null);

  // Admin filter & search
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [settingsSavedToast, setSettingsSavedToast] = useState('');
  const [noticeToast, setNoticeToast] = useState<{ text: string; tone: 'error' | 'info' } | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [pendingReset, setPendingReset] = useState(false);

  function showNotice(text: string, tone: 'error' | 'info' = 'error') {
    setNoticeToast({ text, tone });
    window.setTimeout(() => {
      setNoticeToast((prev) => (prev?.text === text ? null : prev));
    }, 3200);
  }

  // Settings inputs
  const [setWaInput, setSetWaInput] = useState('919876543210');
  const [setPinInput, setSetPinInput] = useState('');

  // Load from LocalStorage
  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem(DBKEY);
      if (savedOrders) {
        const parsed = JSON.parse(savedOrders);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setOrders(parsed);
        } else {
          setOrders(INITIAL_DEMO_ORDERS);
          localStorage.setItem(DBKEY, JSON.stringify(INITIAL_DEMO_ORDERS));
        }
      } else {
        setOrders(INITIAL_DEMO_ORDERS);
        localStorage.setItem(DBKEY, JSON.stringify(INITIAL_DEMO_ORDERS));
      }

      const savedSettings = localStorage.getItem(SETTINGS_KEY);
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        setSettings(parsed);
        if (parsed.waNumber) setSetWaInput(parsed.waNumber);
      }
    } catch {
      setOrders(INITIAL_DEMO_ORDERS);
    }
  }, []);

  function saveOrdersToStorage(nextOrders: PilotOrder[]) {
    try {
      localStorage.setItem(DBKEY, JSON.stringify(nextOrders));
      setOrders(nextOrders);
    } catch {
      // Storage quota fallback: trim photos
      const trimmed = nextOrders.map((o, idx) => {
        if (idx > 2 && o.cake?.photo) {
          return { ...o, cake: { ...o.cake, photo: '' } };
        }
        return o;
      });
      try {
        localStorage.setItem(DBKEY, JSON.stringify(trimmed));
        setOrders(trimmed);
      } catch {
        showNotice('Browser storage full! पुराने ऑर्डर हटाएं।', 'error');
      }
    }
  }

  // Calculate live estimate
  const estimatedTotal = (() => {
    let sum = 0;
    if (wantCake) {
      sum += 350 * (Number(cakeWeight) || 1);
    }
    if (wantBouquet) {
      sum += 350;
    }
    Object.values(selectedParty).forEach((p) => {
      if (p.selected) sum += 60 * p.qty;
    });
    return sum;
  })();

  function handlePhotoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      setCakePhotoData('');
      return;
    }
    if (!file.type.startsWith('image/')) {
      showNotice('कृपया केवल फोटो चुनें।', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 600;
        const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const compressed = canvas.toDataURL('image/jpeg', 0.72);
          setCakePhotoData(compressed);
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  function handleCustomerSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = custName.trim();
    const cleanPhone = custPhone.replace(/[^\d]/g, '');
    if (!cleanName || cleanPhone.length < 10) {
      showNotice('कृपया सही नाम और 10 अंकों का मोबाइल नंबर भरें।', 'error');
      return;
    }
    if (!wantCake && !wantBouquet && !Object.values(selectedParty).some((p) => p.selected)) {
      showNotice('कम-से-कम केक, बुके या पार्टी सामान में से एक आइटम चुनें।', 'error');
      return;
    }
    if (fulfillment === 'Home Delivery' && !address.trim()) {
      showNotice('Home Delivery के लिए पूरा पता आवश्यक है।', 'error');
      return;
    }

    const partyItems: PartyItem[] = Object.entries(selectedParty)
      .filter(([, v]) => v.selected)
      .map(([name, v]) => ({ name, qty: v.qty }));

    const newOrder: PilotOrder = {
      id: `PP${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      name: cleanName,
      phone: cleanPhone,
      occasion,
      cake: wantCake
        ? {
            flavor: cakeFlavor,
            weight: cakeWeight,
            shape: cakeShape,
            message: cakeMessage.trim(),
            notes: cakeNotes.trim(),
            photo: cakePhotoData,
          }
        : null,
      bouquet: wantBouquet
        ? {
            type: bouquetType,
            color: bouquetColor,
            message: bouquetMessage.trim(),
          }
        : null,
      party: partyItems,
      fulfillment,
      date: deliveryDate,
      time: timeSlot,
      address: address.trim() || (fulfillment === 'Shop Pickup' ? 'Shop Pickup (Kashipur)' : 'Quick Visit'),
      advance: Number(advance) || 0,
      notes: extraNotes.trim(),
      estimate: estimatedTotal,
      status: 'New',
    };

    const nextList = [newOrder, ...orders];
    saveOrdersToStorage(nextList);
    setConfirmationOrder(newOrder);

    // Build friendly WhatsApp message
    const summaryParts: string[] = [];
    if (newOrder.cake) {
      summaryParts.push(`${newOrder.cake.weight}kg ${newOrder.cake.flavor} Cake`);
    }
    if (newOrder.bouquet) {
      summaryParts.push(`${newOrder.bouquet.color} ${newOrder.bouquet.type}`);
    }
    if (partyItems.length > 0) {
      summaryParts.push(`${partyItems.length} Party Items`);
    }
    const orderSummary = summaryParts.join(' + ');

    const formatted = `नमस्ते Devidass Confectionery & Bakers (PartyPilot)!
🎉 नया पार्टी ऑर्डर:
• Order ID: ${newOrder.id}
• ग्राहक: ${newOrder.name} (${newOrder.phone})
• अवसर: ${newOrder.occasion}
${newOrder.cake ? `• केक: ${newOrder.cake.weight} KG ${newOrder.cake.flavor} (${newOrder.cake.shape}) | संदेश: "${newOrder.cake.message || 'None'}"` : ''}
${newOrder.bouquet ? `• बुके: ${newOrder.bouquet.type} (${newOrder.bouquet.color})` : ''}
${partyItems.length > 0 ? `• पार्टी सामान: ${partyItems.map((p) => `${p.name} (${p.qty})`).join(', ')}` : ''}
• डिलीवरी प्रकार: ${newOrder.fulfillment}
• तारीख व समय: ${newOrder.date} (${newOrder.time})
• पता: ${newOrder.address}
• अनुमानित कुल: ₹${newOrder.estimate} (एडवांस: ₹${newOrder.advance})
कृपया ऑर्डर कन्फर्म करें।`;

    onSubmitToBot(formatted, cleanName, orderSummary);
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    const correctPin = settings.pin || '1234';
    if (adminPinInput === correctPin) {
      setAdminAuthenticated(true);
      setActiveTab('admin');
      setAdminPinInput('');
    } else {
      showNotice('गलत PIN! कृपया सही एडमिन पिन दर्ज करें (Demo PIN: 1234)', 'error');
    }
  }

  function handleLogout() {
    setAdminAuthenticated(false);
    setActiveTab('customer');
  }

  function handleStatusChange(orderId: string, nextStatus: PilotOrder['status']) {
    const updated = orders.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o));
    saveOrdersToStorage(updated);
  }

  function handleDeleteOrder(orderId: string) {
    if (pendingDeleteId !== orderId) {
      setPendingDeleteId(orderId);
      showNotice('डिलीट कन्फर्म करने के लिए दोबारा Delete दबाएं।', 'info');
      window.setTimeout(() => {
        setPendingDeleteId((prev) => (prev === orderId ? null : prev));
      }, 4000);
      return;
    }
    setPendingDeleteId(null);
    const updated = orders.filter((o) => o.id !== orderId);
    saveOrdersToStorage(updated);
    showNotice('ऑर्डर डिलीट हो गया।', 'info');
  }

  function handleSaveSettings() {
    const nextSettings = {
      ...settings,
      waNumber: setWaInput.trim() || '919876543210',
      ...(setPinInput.trim() ? { pin: setPinInput.trim() } : {}),
    };
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(nextSettings));
      setSettings(nextSettings);
      setSetPinInput('');
      setSettingsSavedToast('Settings successfully saved!');
      window.setTimeout(() => setSettingsSavedToast(''), 2500);
    } catch {
      showNotice('Settings save नहीं हो सकीं।', 'error');
    }
  }

  function handleExportBackup() {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(orders, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `partypilot_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  function handleResetDemo() {
    if (!pendingReset) {
      setPendingReset(true);
      showNotice('रीसेट कन्फर्म करने के लिए दोबारा Reset दबाएं।', 'info');
      window.setTimeout(() => setPendingReset(false), 4000);
      return;
    }
    setPendingReset(false);
    saveOrdersToStorage(INITIAL_DEMO_ORDERS);
    showNotice('डिफ़ॉल्ट डेमो ऑर्डर्स लोड हो गए।', 'info');
  }

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      !orderSearch ||
      o.name.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.phone.includes(orderSearch) ||
      o.id.toLowerCase().includes(orderSearch.toLowerCase());
    const matchesStatus = !statusFilter || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalValue = orders.reduce((sum, o) => sum + (o.estimate || 0), 0);
  const newOrdersCount = orders.filter((o) => o.status === 'New').length;

  return (
    <div className="font-sans text-[#211a2d] bg-[#f6f4fb] antialiased">
      {/* Top Header */}
      <header className="bg-gradient-to-r from-[#4c1d95] via-[#6b21a8] to-[#7c3aed] text-white px-4 sm:px-6 py-5 rounded-b-3xl shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎉</span>
              <h1 className="text-xl sm:text-2xl font-black font-display tracking-tight">PartyPilot</h1>
            </div>
            <p className="text-xs sm:text-sm text-[#ede9fe] mt-0.5 font-medium">
              Devidass Confectionery &amp; Bakers · Kashipur, Uttarakhand
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (adminAuthenticated) {
                setActiveTab('admin');
              } else {
                setActiveTab('adminLogin');
              }
            }}
            className="inline-flex items-center gap-1.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs sm:text-sm font-bold px-3.5 py-2 rounded-xl shadow-md transition-all hover:scale-105"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Admin</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-4 pb-16">
        {noticeToast && (
          <div
            role="status"
            className={`mb-4 rounded-xl border px-3.5 py-2.5 text-xs font-bold shadow-sm ${
              noticeToast.tone === 'error'
                ? 'border-red-300 bg-red-50 text-red-800'
                : 'border-violet-300 bg-violet-50 text-violet-900'
            }`}
          >
            {noticeToast.text}
          </div>
        )}
        {/* Navigation Tabs */}
        {activeTab !== 'admin' && activeTab !== 'adminLogin' && (
          <div className="flex gap-2 overflow-x-auto pb-1 mb-4">
            <button
              type="button"
              onClick={() => setActiveTab('customer')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap shadow-sm border ${
                activeTab === 'customer'
                  ? 'bg-[#5b21b6] text-white border-[#5b21b6]'
                  : 'bg-white text-[#5b21b6] border-[#e8e1f0] hover:bg-[#ede9fe]'
              }`}
            >
              Order Book करें
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap shadow-sm border ${
                activeTab === 'about'
                  ? 'bg-[#5b21b6] text-white border-[#5b21b6]'
                  : 'bg-white text-[#5b21b6] border-[#e8e1f0] hover:bg-[#ede9fe]'
              }`}
            >
              जानकारी (About Devidass)
            </button>
          </div>
        )}

        {/* TAB 1: CUSTOMER ORDER FORM */}
        {activeTab === 'customer' && (
          <div>
            {confirmationOrder && (
              <div className="mb-4 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-emerald-900 shadow-sm animate-fade-in">
                <div className="flex items-center gap-2 font-bold text-sm text-emerald-800">
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                  <span>ऑर्डर सफलतापूर्वक दर्ज हो गया! (ID: {confirmationOrder.id})</span>
                </div>
                <p className="text-xs text-emerald-700 mt-1 leading-relaxed">
                  नमस्ते {confirmationOrder.name}! आपका ऑर्डर PartyPilot में सेव हो गया है। साथ ही यह WhatsApp असिस्टेंट चैट पर भी सिंक हो गया है।
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmationOrder(null)}
                    className="text-xs font-bold bg-emerald-700 text-white px-3 py-1.5 rounded-lg"
                  >
                    नया ऑर्डर बनाएं
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `नमस्ते Devidass Bakers! मैंने PartyPilot पर ऑर्डर ${confirmationOrder.id} (${confirmationOrder.name}) सबमिट किया है। कृपया स्टेटस बताएं।`,
                      settings.waNumber || '919876543210'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold bg-[#128c7e] text-white px-3 py-1.5 rounded-lg inline-flex items-center gap-1"
                  >
                    <Send className="h-3 w-3" />
                    <span>दुकान के WhatsApp पर खोलें</span>
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={handleCustomerSubmit} className="space-y-3.5">
              {/* 1. Customer Details */}
              <div className="bg-white border border-[#e8e1f0] rounded-2xl p-4 sm:p-5 shadow-sm">
                <h2 className="text-sm sm:text-base font-bold text-[#211a2d] mb-3 flex items-center gap-1.5">
                  <User className="h-4 w-4 text-[#7c3aed]" />
                  <span>👤 ग्राहक की जानकारी</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#51465e] mb-1">पूरा नाम *</label>
                    <input
                      type="text"
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                      required
                      placeholder="जैसे: राहुल शर्मा"
                      className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#51465e] mb-1">मोबाइल नंबर *</label>
                    <input
                      type="tel"
                      value={custPhone}
                      onChange={(e) => setCustPhone(e.target.value)}
                      required
                      maxLength={15}
                      placeholder="10 digit मोबाइल"
                      className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#51465e] mb-1">ऑर्डर का अवसर</label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none bg-white"
                    >
                      <option>Birthday</option>
                      <option>Anniversary</option>
                      <option>Wedding</option>
                      <option>Engagement</option>
                      <option>Baby Shower</option>
                      <option>Festival</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 2. Cake Customizer */}
              <div className="bg-white border border-[#e8e1f0] rounded-2xl p-4 sm:p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm sm:text-base font-bold text-[#211a2d] flex items-center gap-1.5">
                    <span>🎂 केक कस्टमाइज़र</span>
                  </h2>
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[#5b21b6] bg-[#f4efff] px-3 py-1.5 rounded-full">
                    <input
                      type="checkbox"
                      checked={wantCake}
                      onChange={(e) => setWantCake(e.target.checked)}
                      className="rounded text-[#7c3aed]"
                    />
                    <span>केक ऑर्डर करना है</span>
                  </label>
                </div>

                {wantCake && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-[#f1eafe]">
                    <div>
                      <label className="block text-xs font-bold text-[#51465e] mb-1">Flavour</label>
                      <select
                        value={cakeFlavor}
                        onChange={(e) => setCakeFlavor(e.target.value)}
                        className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none bg-white"
                      >
                        <option>Chocolate</option>
                        <option>Vanilla</option>
                        <option>Black Forest</option>
                        <option>Butterscotch</option>
                        <option>Strawberry</option>
                        <option>Red Velvet</option>
                        <option>Fruit Cake</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#51465e] mb-1">वजन (Weight)</label>
                      <select
                        value={cakeWeight}
                        onChange={(e) => setCakeWeight(e.target.value)}
                        className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none bg-white"
                      >
                        <option value="0.5">0.5 Kg (₹175)</option>
                        <option value="1">1 Kg (₹350)</option>
                        <option value="1.5">1.5 Kg (₹525)</option>
                        <option value="2">2 Kg (₹700)</option>
                        <option value="3">3 Kg (₹1,050)</option>
                        <option value="4">4 Kg (₹1,400)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#51465e] mb-1">Shape</label>
                      <select
                        value={cakeShape}
                        onChange={(e) => setCakeShape(e.target.value)}
                        className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none bg-white"
                      >
                        <option>Round</option>
                        <option>Heart</option>
                        <option>Square</option>
                        <option>Custom</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#51465e] mb-1">केक पर संदेश (Message)</label>
                      <input
                        type="text"
                        value={cakeMessage}
                        onChange={(e) => setCakeMessage(e.target.value)}
                        maxLength={60}
                        placeholder="Happy Birthday Aarav..."
                        className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#51465e] mb-1">
                        Reference Photo (वैकल्पिक — auto compressed)
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="w-full text-xs text-[#51465e] file:mr-2.5 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#f1eafe] file:text-[#5b21b6] hover:file:bg-[#e9d5ff]"
                      />
                      {cakePhotoData && (
                        <div className="mt-2 flex items-center gap-2">
                          <img
                            src={cakePhotoData}
                            alt="Cake Preview"
                            className="h-20 w-20 object-cover rounded-xl border border-[#7c3aed]/30 shadow-sm"
                          />
                          <span className="text-[11px] text-emerald-700 font-medium">✓ फोटो अपलोड हो गई</span>
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#51465e] mb-1">केक डिजाइन / विशेष निर्देश</label>
                      <textarea
                        value={cakeNotes}
                        onChange={(e) => setCakeNotes(e.target.value)}
                        rows={2}
                        placeholder="रंग, थीम, स्पेशल डेकोरेशन या निर्देश लिखें..."
                        className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Bouquet Builder */}
              <div className="bg-white border border-[#e8e1f0] rounded-2xl p-4 sm:p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm sm:text-base font-bold text-[#211a2d] flex items-center gap-1.5">
                    <span>💐 Bouquet Builder</span>
                  </h2>
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[#5b21b6] bg-[#f4efff] px-3 py-1.5 rounded-full">
                    <input
                      type="checkbox"
                      checked={wantBouquet}
                      onChange={(e) => setWantBouquet(e.target.checked)}
                      className="rounded text-[#7c3aed]"
                    />
                    <span>Bouquet भी चाहिए (+₹350)</span>
                  </label>
                </div>

                {wantBouquet && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-[#f1eafe]">
                    <div>
                      <label className="block text-xs font-bold text-[#51465e] mb-1">बुके प्रकार</label>
                      <select
                        value={bouquetType}
                        onChange={(e) => setBouquetType(e.target.value)}
                        className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none bg-white"
                      >
                        <option>Rose Bouquet</option>
                        <option>Mixed Flowers</option>
                        <option>Artificial Flowers</option>
                        <option>Chocolate Bouquet</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#51465e] mb-1">रंग</label>
                      <select
                        value={bouquetColor}
                        onChange={(e) => setBouquetColor(e.target.value)}
                        className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none bg-white"
                      >
                        <option>Red</option>
                        <option>Pink</option>
                        <option>Yellow</option>
                        <option>White</option>
                        <option>Mixed</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#51465e] mb-1">Greeting Card Message</label>
                      <input
                        type="text"
                        value={bouquetMessage}
                        onChange={(e) => setBouquetMessage(e.target.value)}
                        placeholder="कार्ड पर लिखने का संदेश..."
                        className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Party Products */}
              <div className="bg-white border border-[#e8e1f0] rounded-2xl p-4 sm:p-5 shadow-sm">
                <h2 className="text-sm sm:text-base font-bold text-[#211a2d] mb-1">🎈 Party Products</h2>
                <p className="text-xs text-[#71677d] mb-3">जो सामान चाहिए, उसकी मात्रा चुनें (अनुमानित ₹60/item)।</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PARTY_CATALOG.map((item) => {
                    const current = selectedParty[item] || { selected: false, qty: 1 };
                    return (
                      <div
                        key={item}
                        className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                          current.selected
                            ? 'border-[#7c3aed] bg-[#f5efff]'
                            : 'border-[#e8e1f0] bg-white hover:border-[#c4b5fd]'
                        }`}
                      >
                        <label className="flex items-center gap-2 text-xs font-semibold text-[#211a2d] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={current.selected}
                            onChange={(e) =>
                              setSelectedParty((prev) => ({
                                ...prev,
                                [item]: { ...current, selected: e.target.checked },
                              }))
                            }
                            className="rounded text-[#7c3aed]"
                          />
                          <span>{item}</span>
                        </label>

                        {current.selected && (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] text-[#71677d]">Qty:</span>
                            <input
                              type="number"
                              min={1}
                              max={50}
                              value={current.qty}
                              onChange={(e) =>
                                setSelectedParty((prev) => ({
                                  ...prev,
                                  [item]: { ...current, qty: Math.max(1, Number(e.target.value) || 1) },
                                }))
                              }
                              className="w-14 p-1 text-center text-xs border border-[#d9d0e3] rounded-lg bg-white"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 5. Delivery / Pickup */}
              <div className="bg-white border border-[#e8e1f0] rounded-2xl p-4 sm:p-5 shadow-sm">
                <h2 className="text-sm sm:text-base font-bold text-[#211a2d] mb-3 flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#7c3aed]" />
                  <span>🚚 Delivery / Pickup विवरण</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#51465e] mb-1">ऑर्डर लेने का तरीका</label>
                    <select
                      value={fulfillment}
                      onChange={(e) => setFulfillment(e.target.value as any)}
                      className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none bg-white"
                    >
                      <option value="Home Delivery">Home Delivery (कशीपुर)</option>
                      <option value="Shop Pickup">Shop Pickup (दुकान से)</option>
                      <option value="Quick Visit">Quick Visit (तुरंत विज़िट)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#51465e] mb-1">Delivery Date *</label>
                    <input
                      type="date"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      required
                      className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#51465e] mb-1">Time Slot</label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none bg-white"
                    >
                      <option>8 AM - 10 AM</option>
                      <option>10 AM - 12 PM</option>
                      <option>12 PM - 2 PM</option>
                      <option>2 PM - 4 PM</option>
                      <option>4 PM - 6 PM</option>
                      <option>6 PM - 8 PM</option>
                      <option>8 PM - 9 PM</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#51465e] mb-1">Advance Payment (₹)</label>
                    <input
                      type="number"
                      min={0}
                      value={advance}
                      onChange={(e) => setAdvance(e.target.value)}
                      className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#51465e] mb-1">
                      {fulfillment === 'Home Delivery' ? 'पूरा पता * (Home Delivery के लिए)' : 'पता / नोट (वैकल्पिक)'}
                    </label>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required={fulfillment === 'Home Delivery'}
                      rows={2}
                      placeholder="मोहल्ला, रोड, landmark, Kashipur..."
                      className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#51465e] mb-1">अतिरिक्त निर्देश</label>
                    <textarea
                      value={extraNotes}
                      onChange={(e) => setExtraNotes(e.target.value)}
                      rows={2}
                      placeholder="अन्य कोई जानकारी या स्पेशल रिक्वेस्ट..."
                      className="w-full p-2.5 text-xs sm:text-sm border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none"
                    />
                  </div>
                </div>

                {/* Estimate Bar */}
                <div className="mt-4 flex items-center justify-between bg-[#f4efff] border border-[#e8e1f0] p-3.5 rounded-xl">
                  <span className="text-xs sm:text-sm font-semibold text-[#51465e]">
                    अनुमानित कुल (केक ₹350/kg आधार):
                  </span>
                  <span className="text-lg sm:text-xl font-black text-[#5b21b6]">₹{estimatedTotal}</span>
                </div>
                <p className="text-[11px] text-[#71677d] mt-1.5">
                  यह केवल शुरुआती अनुमान है। अंतिम कीमत बुके, स्पेशल सजावट व कस्टमाइजेशन के आधार पर दुकान से कन्फर्म होगी।
                </p>

                <button
                  type="submit"
                  className="mt-4 w-full bg-[#5b21b6] hover:bg-[#4c1d95] text-white font-bold py-3.5 rounded-xl text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  <span>ऑर्डर सेव करें और WhatsApp भेजें</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: ABOUT / INFORMATION */}
        {activeTab === 'about' && (
          <div className="bg-white border border-[#e8e1f0] rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-3 border-b border-[#f1eafe] pb-3">
              <span className="text-3xl">🎂</span>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#211a2d]">Devidass Confectionery &amp; Bakers</h2>
                <p className="text-xs text-[#71677d]">PartyPilot Automated Business Portal · Kashipur, Uttarakhand</p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-[#473933] leading-relaxed">
              <p className="flex items-center gap-2">
                <span className="font-bold text-[#5b21b6]">🎂 उत्पाद:</span> Fresh Cream Cakes, Designer Photo Cakes, Fondant Art, Flowers &amp; Bouquets
              </p>
              <p className="flex items-center gap-2">
                <span className="font-bold text-[#5b21b6]">🕒 समय:</span> सुबह 8:00 बजे से रात 9:00 बजे तक (रविवार भी खुला)
              </p>
              <p className="flex items-center gap-2">
                <span className="font-bold text-[#5b21b6]">⏱️ कस्टमाइज़ेशन:</span> कस्टमाइज्ड और फोटो केक के लिए कम-से-कम 1 दिन पूर्व ऑर्डर करें।
              </p>
              <p className="flex items-center gap-2">
                <span className="font-bold text-[#5b21b6]">🚚 होम डिलीवरी:</span> काशीपुर शहर में 5 km तक त्वरित होम डिलीवरी उपलब्ध है।
              </p>
            </div>

            <div className="bg-[#f4efff] rounded-xl p-3.5 border border-[#e8e1f0]">
              <h3 className="text-xs font-bold text-[#5b21b6] mb-1">दुकान से सीधा संपर्क करें:</h3>
              <p className="text-xs text-[#71677d]">फोन / WhatsApp: +91 98765 43210</p>
              <p className="text-xs text-[#71677d]">पता: मेन मार्केट, रेलवे स्टेशन रोड, काशीपुर (उत्तराखंड)</p>
            </div>
          </div>
        )}

        {/* TAB 3: ADMIN LOGIN */}
        {activeTab === 'adminLogin' && (
          <div className="max-w-md mx-auto bg-white border border-[#e8e1f0] rounded-2xl p-6 shadow-md">
            <div className="text-center mb-4">
              <div className="inline-grid place-items-center w-12 h-12 rounded-full bg-[#f4efff] text-[#5b21b6] mb-2">
                <KeyRound className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold text-[#211a2d]">🔐 Admin Login</h2>
              <p className="text-xs text-[#71677d]">PartyPilot Management Dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#51465e] mb-1">Admin Security PIN</label>
                <input
                  type="password"
                  inputMode="numeric"
                  value={adminPinInput}
                  onChange={(e) => setAdminPinInput(e.target.value)}
                  placeholder="Demo PIN: 1234"
                  required
                  className="w-full p-2.5 text-center tracking-widest text-base font-bold border border-[#d9d0e3] rounded-xl focus:border-[#7c3aed] outline-none"
                />
              </div>
              <p className="text-[11px] text-[#71677d] text-center">डिफ़ॉल्ट डेमो पिन: <strong className="text-[#5b21b6]">1234</strong></p>

              <button
                type="submit"
                className="w-full bg-[#5b21b6] hover:bg-[#4c1d95] text-white font-bold py-2.5 rounded-xl text-xs sm:text-sm transition-all shadow-md"
              >
                Login to Dashboard →
              </button>
            </form>

            <button
              type="button"
              onClick={() => setActiveTab('customer')}
              className="mt-3 w-full text-center text-xs font-semibold text-[#71677d] hover:text-[#5b21b6]"
            >
              ← वापस स्टोर पर जाएं
            </button>
          </div>
        )}

        {/* TAB 4: ADMIN DASHBOARD */}
        {activeTab === 'admin' && (
          <div className="space-y-4">
            {/* Header + Stats */}
            <div className="bg-white border border-[#e8e1f0] rounded-2xl p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[#f1eafe] pb-3 mb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#211a2d]">📊 Admin Dashboard</h2>
                  <p className="text-xs text-[#71677d]">Live Order Pipeline &amp; Customer Orders</p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 bg-[#fee2e2] text-[#b91c1c] text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-rose-100"
                >
                  <LogOut className="h-3 w-3" />
                  <span>Logout</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-[#f4efff] p-3 rounded-xl">
                  <span className="block text-xl sm:text-2xl font-black text-[#5b21b6]">{orders.length}</span>
                  <span className="text-[11px] text-[#71677d] font-semibold">Total Orders</span>
                </div>
                <div className="bg-[#f4efff] p-3 rounded-xl">
                  <span className="block text-xl sm:text-2xl font-black text-[#5b21b6]">{newOrdersCount}</span>
                  <span className="text-[11px] text-[#71677d] font-semibold">New Pending</span>
                </div>
                <div className="bg-[#f4efff] p-3 rounded-xl">
                  <span className="block text-xl sm:text-2xl font-black text-[#5b21b6]">₹{totalValue}</span>
                  <span className="text-[11px] text-[#71677d] font-semibold">Order Pipeline</span>
                </div>
              </div>
            </div>

            {/* Orders Management */}
            <div className="bg-white border border-[#e8e1f0] rounded-2xl p-4 sm:p-5 shadow-sm">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 mb-3.5">
                <h3 className="text-sm font-bold text-[#211a2d] flex items-center gap-1.5">
                  <Package className="h-4 w-4 text-[#7c3aed]" />
                  <span>📦 Orders ({filteredOrders.length})</span>
                </h3>

                <div className="flex flex-wrap gap-2">
                  <div className="relative flex-1 sm:w-48">
                    <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      placeholder="Search ID/Name..."
                      className="w-full pl-8 pr-2 py-1.5 text-xs border border-[#d9d0e3] rounded-lg outline-none"
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="p-1.5 text-xs border border-[#d9d0e3] rounded-lg bg-white outline-none"
                  >
                    <option value="">All Statuses</option>
                    {STATUS_LIST.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#71677d]">
                  कोई ऑर्डर नहीं मिला।
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="border border-[#e8e1f0] rounded-xl p-3 sm:p-4 hover:border-[#c4b5fd] transition-all bg-white"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f1eafe] pb-2 mb-2">
                        <div>
                          <span className="text-xs font-extrabold text-[#5b21b6]">{ord.id}</span>
                          <span className="mx-1 text-slate-300">·</span>
                          <span className="text-xs font-bold text-[#211a2d]">{ord.name}</span>
                          <span className="mx-1 text-slate-300">·</span>
                          <span className="text-xs text-[#71677d]">{ord.phone}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="bg-[#f1eafe] text-[#5b21b6] text-[10px] font-bold px-2 py-0.5 rounded-full">
                            {ord.occasion}
                          </span>
                          <span className="text-xs font-black text-emerald-700">₹{ord.estimate}</span>
                        </div>
                      </div>

                      {/* Items info */}
                      <div className="text-xs text-[#51465e] space-y-1 mb-2">
                        {ord.cake && (
                          <div className="flex items-start gap-1">
                            <span>🎂</span>
                            <span>
                              <strong>Cake:</strong> {ord.cake.weight} KG {ord.cake.flavor} ({ord.cake.shape})
                              {ord.cake.message ? ` — "${ord.cake.message}"` : ''}
                            </span>
                          </div>
                        )}
                        {ord.bouquet && (
                          <div className="flex items-start gap-1">
                            <span>💐</span>
                            <span>
                              <strong>Bouquet:</strong> {ord.bouquet.color} {ord.bouquet.type}
                              {ord.bouquet.message ? ` — "${ord.bouquet.message}"` : ''}
                            </span>
                          </div>
                        )}
                        {ord.party.length > 0 && (
                          <div className="flex items-start gap-1">
                            <span>🎈</span>
                            <span>
                              <strong>Party:</strong> {ord.party.map((p) => `${p.name} (${p.qty})`).join(', ')}
                            </span>
                          </div>
                        )}
                        <div className="flex items-start gap-1 text-[11px] text-[#71677d]">
                          <span>🚚</span>
                          <span>
                            {ord.fulfillment} on {ord.date} ({ord.time}) · {ord.address}
                          </span>
                        </div>
                      </div>

                      {ord.cake?.photo && (
                        <div className="mb-2">
                          <img
                            src={ord.cake.photo}
                            alt="Reference Photo"
                            className="h-16 w-16 object-cover rounded-lg border border-slate-200"
                          />
                        </div>
                      )}

                      {/* Actions footer */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#f1eafe]">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-semibold text-[#71677d]">Status:</span>
                          <select
                            value={ord.status}
                            onChange={(e) => handleStatusChange(ord.id, e.target.value as any)}
                            className="text-xs font-bold p-1 rounded-lg border border-[#d9d0e3] bg-white outline-none"
                          >
                            {STATUS_LIST.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <a
                            href={buildWhatsAppUrl(
                              `नमस्ते ${ord.name}! Devidass Confectionery से आपके ऑर्डर ${ord.id} (${ord.occasion}) का स्टेटस: ${ord.status} है।`,
                              ord.phone
                            )}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] font-bold bg-[#128c7e] text-white px-2.5 py-1 rounded-lg inline-flex items-center gap-1"
                          >
                            <Send className="h-3 w-3" />
                            <span>WhatsApp SMS</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeleteOrder(ord.id)}
                            className="text-[11px] text-rose-600 hover:bg-rose-50 p-1 rounded"
                            title="Delete Order"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Settings & Backups */}
            <div className="bg-white border border-[#e8e1f0] rounded-2xl p-4 sm:p-5 shadow-sm">
              <h3 className="text-sm font-bold text-[#211a2d] mb-3">⚙️ Settings &amp; Data Control</h3>
              {settingsSavedToast && (
                <div className="mb-3 p-2 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-semibold">
                  {settingsSavedToast}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-xs font-bold text-[#51465e] mb-1">दुकान का WhatsApp नंबर</label>
                  <input
                    type="text"
                    value={setWaInput}
                    onChange={(e) => setSetWaInput(e.target.value)}
                    placeholder="91XXXXXXXXXX"
                    className="w-full p-2 text-xs border border-[#d9d0e3] rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#51465e] mb-1">नया Admin PIN बदलें</label>
                  <input
                    type="password"
                    inputMode="numeric"
                    value={setPinInput}
                    onChange={(e) => setSetPinInput(e.target.value)}
                    placeholder="नया पिन दर्ज करें"
                    className="w-full p-2 text-xs border border-[#d9d0e3] rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#f1eafe]">
                <button
                  type="button"
                  onClick={handleSaveSettings}
                  className="bg-[#5b21b6] hover:bg-[#4c1d95] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm"
                >
                  Settings Save
                </button>
                <button
                  type="button"
                  onClick={handleExportBackup}
                  className="bg-[#f1eafe] text-[#5b21b6] hover:bg-[#e9d5ff] text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1"
                >
                  <Download className="h-3 w-3" />
                  <span>JSON Backup</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1 ml-auto"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Demo Reset</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
