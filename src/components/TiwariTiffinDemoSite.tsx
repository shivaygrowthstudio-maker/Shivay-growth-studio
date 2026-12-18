import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  BellRing,
  BookOpenText,
  CalendarClock,
  CheckCircle2,
  ChefHat,
  ClipboardList,
  Download,
  IndianRupee,
  LayoutDashboard,
  Send,
  Trash2,
  Upload,
  Users,
  Utensils,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES, WHATSAPP_NUMBER } from '../data/demos';

interface TiwariTiffinDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

type TiffinTab =
  | 'home'
  | 'menu'
  | 'customers'
  | 'orders'
  | 'kitchen'
  | 'subscription'
  | 'payments';

interface TiffinCustomer {
  id: number;
  name: string;
  phone: string;
  address: string;
  plan: number;
  start: string;
}

interface TiffinOrder {
  id: number;
  customerId: number;
  name: string;
  status: 'Confirmed' | 'Skipped';
  extra: number;
  date: string;
}

interface TiffinMenu {
  food: string;
  price: number;
  roti: number;
}

interface TiffinSettings {
  business: string;
  phone: string;
}

type PaymentMap = Record<number, { status: 'Paid' | 'Pending'; date: string }>;

function getTodayIso(): string {
  return new Date().toLocaleDateString('en-CA');
}

function getOffsetIso(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toLocaleDateString('en-CA');
}

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteStorage<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in sandboxed iframes
  }
}

const DEFAULT_MENU: TiffinMenu = {
  food: 'दाल तड़का\nमिक्स वेज\n4 रोटी\nचावल\nसलाद',
  price: 80,
  roti: 5,
};

function createSeedCustomers(): TiffinCustomer[] {
  return [
    {
      id: 101,
      name: 'रोहित शर्मा',
      phone: '919876543201',
      address: 'आवास विकास, काशीपुर',
      plan: 30,
      start: getOffsetIso(28),
    },
    {
      id: 102,
      name: 'अंजलि वर्मा',
      phone: '919876543202',
      address: 'रामनगर रोड, काशीपुर',
      plan: 26,
      start: getOffsetIso(10),
    },
    {
      id: 103,
      name: 'विकास पंत',
      phone: '919876543203',
      address: 'बाजपुर रोड, काशीपुर',
      plan: 15,
      start: getOffsetIso(4),
    },
  ];
}

function createSeedOrders(): TiffinOrder[] {
  const today = getTodayIso();
  return [
    { id: 201, customerId: 101, name: 'रोहित शर्मा', status: 'Confirmed', extra: 2, date: today },
    { id: 202, customerId: 102, name: 'अंजलि वर्मा', status: 'Confirmed', extra: 0, date: today },
    { id: 203, customerId: 103, name: 'विकास पंत', status: 'Skipped', extra: 0, date: today },
  ];
}

function getEndDate(c: TiffinCustomer): Date {
  const d = new Date(`${c.start}T12:00:00`);
  d.setDate(d.getDate() + c.plan);
  return d;
}

function getRemainingDays(c: TiffinCustomer): number {
  return Math.ceil((getEndDate(c).getTime() - Date.now()) / 86400000);
}

export function TiwariTiffinDemoSite({ onSubmitToBot }: TiwariTiffinDemoSiteProps) {
  const [activeTab, setActiveTab] = useState<TiffinTab>('home');
  const [lang, setLang] = useState<'hi' | 'en'>(() =>
    safeReadStorage<'hi' | 'en'>('tjt_lang', 'hi')
  );

  const [customers, setCustomers] = useState<TiffinCustomer[]>(() =>
    safeReadStorage<TiffinCustomer[]>('tjt_customers_v2', createSeedCustomers())
  );
  const [orders, setOrders] = useState<TiffinOrder[]>(() => {
    const saved = safeReadStorage<TiffinOrder[] | null>('tjt_orders_v2', null);
    return saved ?? createSeedOrders();
  });
  const [payments, setPayments] = useState<PaymentMap>(() =>
    safeReadStorage<PaymentMap>('tjt_payments_v2', {
      101: { status: 'Paid', date: getTodayIso() },
      102: { status: 'Pending', date: getTodayIso() },
      103: { status: 'Paid', date: getTodayIso() },
    })
  );
  const [menu, setMenu] = useState<TiffinMenu>(() =>
    safeReadStorage<TiffinMenu>('tjt_menu_v2', DEFAULT_MENU)
  );
  const [settings, setSettings] = useState<TiffinSettings>(() =>
    safeReadStorage<TiffinSettings>('tjt_settings_v2', {
      business: 'Tiwari Ji Tiffin',
      phone: WHATSAPP_NUMBER,
    })
  );

  const [toastMsg, setToastMsg] = useState('');
  const [generatedMsg, setGeneratedMsg] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  // Form states
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cAddress, setCAddress] = useState('');
  const [cPlan, setCPlan] = useState(30);

  const [selectedOrderCustomerId, setSelectedOrderCustomerId] = useState<number>(
    customers[0]?.id ?? 0
  );
  const [orderStatus, setOrderStatus] = useState<'Confirmed' | 'Skipped'>('Confirmed');
  const [extraRoti, setExtraRoti] = useState(0);

  useEffect(() => {
    safeWriteStorage('tjt_customers_v2', customers);
    if (!customers.some((c) => c.id === selectedOrderCustomerId)) {
      setSelectedOrderCustomerId(customers[0]?.id ?? 0);
    }
  }, [customers, selectedOrderCustomerId]);

  useEffect(() => {
    safeWriteStorage('tjt_orders_v2', orders);
  }, [orders]);

  useEffect(() => {
    safeWriteStorage('tjt_payments_v2', payments);
  }, [payments]);

  useEffect(() => {
    safeWriteStorage('tjt_menu_v2', menu);
  }, [menu]);

  useEffect(() => {
    safeWriteStorage('tjt_settings_v2', settings);
  }, [settings]);

  useEffect(() => {
    safeWriteStorage('tjt_lang', lang);
  }, [lang]);

  function showToast(text: string) {
    setToastMsg(text);
    window.setTimeout(() => setToastMsg(''), 2500);
  }

  const todayStr = getTodayIso();
  const todaysOrders = orders.filter((o) => o.date === todayStr);
  const confirmedOrders = todaysOrders.filter((o) => o.status === 'Confirmed');
  const skippedOrders = todaysOrders.filter((o) => o.status === 'Skipped');
  const todaySales = confirmedOrders.reduce(
    (sum, o) => sum + menu.price + o.extra * menu.roti,
    0
  );

  let collectedTotal = 0;
  let pendingTotal = 0;
  customers.forEach((c) => {
    const amount = c.plan * menu.price;
    if (payments[c.id]?.status === 'Paid') {
      collectedTotal += amount;
    } else {
      pendingTotal += amount;
    }
  });

  const platesCount = confirmedOrders.length;
  const extraRotiTotal = confirmedOrders.reduce((sum, o) => sum + o.extra, 0);
  const regularRotiTotal = platesCount * 4;
  const totalRotiNeeded = regularRotiTotal + extraRotiTotal;

  const dueReminders = customers.filter((c) => getRemainingDays(c) <= 3);

  function handleSaveSettings(e: FormEvent) {
    e.preventDefault();
    setSettings((prev) => ({
      business: prev.business.trim() || 'Tiwari Ji Tiffin',
      phone: prev.phone.replace(/\D/g, ''),
    }));
    showToast('Settings Saved');
  }

  function handleSaveMenu() {
    if (menu.price <= 0 || menu.roti < 0) {
      showToast('Enter valid prices');
      return false;
    }
    showToast('Menu Saved');
    return true;
  }

  function handleMakeMessage() {
    if (!handleSaveMenu()) return;
    const msg = `नमस्ते!\n${settings.business}\n\nआज का टिफ़िन मेन्यू\n${menu.food}\n\nकीमत ₹${menu.price}\n\nकृपया Reply करें:\nCONFIRM - टिफ़िन बुक करें\nSKIP - आज का टिफ़िन रोकें\nEXTRA - अतिरिक्त रोटी के लिए`;
    setGeneratedMsg(msg);
  }

  function handleSendBroadcastToBot() {
    if (!generatedMsg) {
      showToast('पहले Message Generate करें');
      return;
    }
    onSubmitToBot(
      generatedMsg,
      settings.business,
      `Daily Menu Broadcast (₹${menu.price})`
    );
  }

  function handleAddCustomer(e: FormEvent) {
    e.preventDefault();
    const cleanName = cName.trim();
    const cleanPhone = cPhone.replace(/\D/g, '');
    if (!cleanName || cleanPhone.length < 10) {
      showToast('सही नाम और मोबाइल नंबर डालें');
      return;
    }
    if (customers.some((c) => c.phone === cleanPhone)) {
      showToast('Customer already exists');
      return;
    }
    const newCustomer: TiffinCustomer = {
      id: Date.now(),
      name: cleanName,
      phone: cleanPhone,
      address: cAddress.trim() || 'Kashipur',
      plan: cPlan,
      start: todayStr,
    };
    setCustomers((prev) => [...prev, newCustomer]);
    setCName('');
    setCPhone('');
    setCAddress('');
    showToast('Customer Added');
  }

  function handleAddOrder(e: FormEvent) {
    e.preventDefault();
    const cust = customers.find((c) => c.id === selectedOrderCustomerId);
    if (!cust) {
      showToast('Add a customer first');
      return;
    }
    const existing = orders.find(
      (o) => o.customerId === cust.id && o.date === todayStr
    );
    if (existing) {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === existing.id
            ? { ...o, status: orderStatus, extra: Math.max(0, extraRoti) }
            : o
        )
      );
      showToast(`${cust.name} Order Updated`);
    } else {
      setOrders((prev) => [
        ...prev,
        {
          id: Date.now(),
          customerId: cust.id,
          name: cust.name,
          status: orderStatus,
          extra: Math.max(0, extraRoti),
          date: todayStr,
        },
      ]);
      showToast('Order Saved');
    }
  }

  function handleExportKitchenCsv() {
    const rows = [
      ['Customer', 'Status', 'Extra Roti', 'Total Roti'],
      ...confirmedOrders.map((o) => [
        o.name,
        o.status,
        String(o.extra),
        String(4 + o.extra),
      ]),
    ];
    const csv = rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Kitchen-Report.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Kitchen CSV Downloaded');
  }

  function handleDownloadBackup() {
    const payload = { customers, orders, payments, menu, settings };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Tiwari-Tiffin-Backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup Downloaded');
  }

  function handleRestoreBackup(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const d = JSON.parse(String(reader.result));
        if (!Array.isArray(d.customers) || !Array.isArray(d.orders)) {
          throw new Error('Invalid');
        }
        setCustomers(d.customers);
        setOrders(d.orders);
        if (d.payments) setPayments(d.payments);
        if (d.menu) setMenu(d.menu);
        if (d.settings) setSettings(d.settings);
        showToast('Backup Restored');
      } catch {
        showToast('Invalid Backup File');
      }
    };
    reader.readAsText(file);
  }

  const tabs: { id: TiffinTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'home', label: lang === 'hi' ? 'डैशबोर्ड' : 'Dashboard', icon: LayoutDashboard },
    { id: 'menu', label: lang === 'hi' ? 'दैनिक मेन्यू' : 'Daily Menu', icon: BookOpenText },
    { id: 'customers', label: lang === 'hi' ? 'ग्राहक' : 'Customers', icon: Users },
    { id: 'orders', label: lang === 'hi' ? 'ऑर्डर' : 'Orders', icon: ClipboardList },
    { id: 'kitchen', label: lang === 'hi' ? 'किचन' : 'Kitchen', icon: ChefHat },
    { id: 'subscription', label: lang === 'hi' ? 'प्लान' : 'Plans', icon: CalendarClock },
    { id: 'payments', label: lang === 'hi' ? 'पेमेंट' : 'Payments', icon: IndianRupee },
  ];

  return (
    <div className="relative bg-[#f3f6f3] text-[#26372e]">
      {/* Forest Green Header */}
      <header className="bg-gradient-to-br from-[#173f32] to-[#245943] px-4 py-4 text-white">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="flex items-center gap-2 font-display text-lg font-extrabold sm:text-xl">
              <Utensils className="h-5 w-5 text-[#ed9145]" aria-hidden="true" />
              <span>{settings.business}</span>
            </h1>
            <p className="mt-0.5 text-xs text-[#d4e5d9]">
              {lang === 'hi'
                ? 'घर जैसा खाना • स्मार्ट बिज़नेस मैनेजमेंट'
                : 'Homely Meals • Smart Business Management'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const next = lang === 'hi' ? 'en' : 'hi';
              setLang(next);
              showToast(next === 'hi' ? 'हिंदी मोड' : 'English Mode');
            }}
            className="rounded-lg bg-[#ed9145] px-3 py-1.5 text-xs font-bold text-[#222] transition-colors hover:bg-[#f2a15e]"
          >
            {lang === 'hi' ? 'English' : 'हिंदी'}
          </button>
        </div>
      </header>

      {/* Official Tiwari Ji Tiffin Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#dce3dd] bg-white p-0">
        <img
          src={STUDIO_IMAGES.tiwariTiffinBanner}
          alt="Tiwari Ji Tiffin — Ghar Ka Swad, Har Din"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Sticky 7-Tab Navigation */}
      <nav
        aria-label="Tiffin management sections"
        className="sticky top-0 z-20 flex gap-1.5 overflow-x-auto border-b border-[#dce3dd] bg-white px-3 py-2.5 shadow-2xs"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-[#173f32] text-white'
                  : 'bg-[#eaf4ed] text-[#173f32] hover:bg-[#d8ebde]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Toast Feedback */}
      {toastMsg && (
        <div
          role="status"
          className="mx-3 mt-3 flex items-center gap-1.5 rounded-xl bg-[#203b2d] px-3.5 py-2 text-xs font-semibold text-white shadow-md sm:mx-4"
        >
          <CheckCircle2 className="h-4 w-4 text-[#ed9145]" aria-hidden="true" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-3xl space-y-3 px-3 py-4 sm:px-4">
        {/* TAB 1: DASHBOARD */}
        {activeTab === 'home' && (
          <>
            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h2 className="font-display text-base font-bold text-[#173f32]">
                {lang === 'hi' ? 'नमस्ते Admin — बिज़नेस ओवरव्यू' : 'Hello Admin — Overview'}
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {[
                  { label: 'Total Customers', val: String(customers.length) },
                  { label: "Today's Orders", val: String(confirmedOrders.length) },
                  { label: 'Skipped Orders', val: String(skippedOrders.length) },
                  { label: "Today's Sales", val: `₹${todaySales}` },
                  { label: 'Collected', val: `₹${collectedTotal.toLocaleString('en-IN')}` },
                  { label: 'Pending Payment', val: `₹${pendingTotal.toLocaleString('en-IN')}` },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-[#eaf4ed] p-3 text-xs text-[#26372e]"
                  >
                    <span>{stat.label}</span>
                    <strong className="mt-1 block font-display text-lg font-extrabold text-[#173f32] tabular-nums">
                      {stat.val}
                    </strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h3 className="font-display text-sm font-bold text-[#173f32]">
                Today&apos;s Menu (₹{menu.price})
              </h3>
              <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-[#3c4f44]">
                {menu.food}
              </p>
            </div>

            <form
              onSubmit={handleSaveSettings}
              className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs"
            >
              <h3 className="font-display text-sm font-bold text-[#173f32]">
                Business Settings
              </h3>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold">Business Name</label>
                  <input
                    type="text"
                    value={settings.business}
                    onChange={(e) =>
                      setSettings((prev) => ({ ...prev, business: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#dce3dd] px-3 py-2 text-xs focus:border-[#173f32] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">
                    WhatsApp Number (91 सहित)
                  </label>
                  <input
                    type="tel"
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#dce3dd] px-3 py-2 text-xs focus:border-[#173f32] focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="mt-3 w-full rounded-lg bg-[#173f32] py-2 text-xs font-bold text-white hover:bg-[#245943]"
              >
                Save Settings
              </button>
            </form>

            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h3 className="font-display text-sm font-bold text-[#173f32]">
                Data Backup &amp; Restore
              </h3>
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadBackup}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#173f32] px-3 py-2 text-xs font-bold text-white hover:bg-[#245943]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Backup (.json)</span>
                </button>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#173f32] bg-[#eaf4ed] px-3 py-2 text-xs font-bold text-[#173f32]">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Restore Backup</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleRestoreBackup}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </>
        )}

        {/* TAB 2: DAILY MENU */}
        {activeTab === 'menu' && (
          <>
            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h2 className="font-display text-base font-bold text-[#173f32]">
                Daily Menu Editor
              </h2>
              <div className="mt-2.5 space-y-2.5 text-xs">
                <div>
                  <label className="mb-1 block font-bold">Menu Items</label>
                  <textarea
                    rows={5}
                    value={menu.food}
                    onChange={(e) => setMenu((prev) => ({ ...prev, food: e.target.value }))}
                    className="w-full rounded-lg border border-[#dce3dd] px-3 py-2 focus:border-[#173f32] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="mb-1 block font-bold">Daily Tiffin Price ₹</label>
                    <input
                      type="number"
                      min={1}
                      value={menu.price}
                      onChange={(e) =>
                        setMenu((prev) => ({ ...prev, price: Number(e.target.value) || 0 }))
                      }
                      className="w-full rounded-lg border border-[#dce3dd] px-3 py-2 tabular-nums focus:border-[#173f32] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold">Extra Roti Price ₹</label>
                    <input
                      type="number"
                      min={0}
                      value={menu.roti}
                      onChange={(e) =>
                        setMenu((prev) => ({ ...prev, roti: Number(e.target.value) || 0 }))
                      }
                      className="w-full rounded-lg border border-[#dce3dd] px-3 py-2 tabular-nums focus:border-[#173f32] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleSaveMenu}
                    className="rounded-lg bg-[#173f32] py-2.5 font-bold text-white hover:bg-[#245943]"
                  >
                    Save Menu
                  </button>
                  <button
                    type="button"
                    onClick={handleMakeMessage}
                    className="rounded-lg bg-[#ed9145] py-2.5 font-bold text-[#222] hover:bg-[#f2a15e]"
                  >
                    Generate WhatsApp Message
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h3 className="font-display text-sm font-bold text-[#173f32]">
                Message Preview
              </h3>
              <p className="mt-2 whitespace-pre-line rounded-xl border border-[#dce3dd] bg-[#f8fbf9] p-3 text-xs leading-relaxed text-[#26372e]">
                {generatedMsg || 'पहले मेन्यू मैसेज बनाएं।'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleSendBroadcastToBot}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#173f32] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#245943]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send to WhatsApp Bot</span>
                </button>
                {generatedMsg && (
                  <a
                    href={buildWhatsAppUrl(generatedMsg, settings.phone || WHATSAPP_NUMBER)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border border-[#173f32] bg-[#eaf4ed] px-3 py-2.5 text-xs font-bold text-[#173f32]"
                  >
                    Open WhatsApp →
                  </a>
                )}
              </div>
              <p className="mt-2 text-[11px] text-[#64736a]">
                यह सामान्य WhatsApp शेयरिंग है। ऑटोमैटिक ब्रॉडकास्ट नहीं।
              </p>
            </div>
          </>
        )}

        {/* TAB 3: CUSTOMERS */}
        {activeTab === 'customers' && (
          <>
            <form
              onSubmit={handleAddCustomer}
              className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs"
            >
              <h2 className="font-display text-base font-bold text-[#173f32]">
                Add New Customer
              </h2>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
                <input
                  type="text"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  placeholder="Customer Name *"
                  className="rounded-lg border border-[#dce3dd] px-3 py-2 focus:border-[#173f32] focus:outline-none"
                />
                <input
                  type="tel"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                  placeholder="Mobile Number (10+ digits) *"
                  className="rounded-lg border border-[#dce3dd] px-3 py-2 focus:border-[#173f32] focus:outline-none"
                />
                <input
                  type="text"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                  placeholder="Delivery Address"
                  className="rounded-lg border border-[#dce3dd] px-3 py-2 focus:border-[#173f32] focus:outline-none"
                />
                <select
                  value={cPlan}
                  onChange={(e) => setCPlan(Number(e.target.value))}
                  className="rounded-lg border border-[#dce3dd] bg-white px-3 py-2 focus:border-[#173f32] focus:outline-none"
                >
                  <option value={30}>30 Days Monthly Plan</option>
                  <option value={26}>26 Days Working Plan</option>
                  <option value={15}>15 Days Half Plan</option>
                </select>
              </div>
              <button
                type="submit"
                className="mt-3 w-full rounded-lg bg-[#173f32] py-2.5 text-xs font-bold text-white hover:bg-[#245943]"
              >
                Add Customer
              </button>
            </form>

            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h3 className="font-display text-sm font-bold text-[#173f32]">
                Customer List ({customers.length})
              </h3>
              <div className="mt-2 divide-y divide-[#edf2ed]">
                {customers.length > 0 ? (
                  customers.map((c) => {
                    const msgText = `नमस्ते ${c.name}, आज का मेन्यू:\n${menu.food}\nकीमत: ₹${menu.price}`;
                    return (
                      <div key={c.id} className="py-3 text-xs">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-bold text-[#173f32]">{c.name}</p>
                            <p className="text-[11px] text-[#64736a]">
                              {c.phone} · {c.address}
                            </p>
                            <span className="mt-1 inline-block rounded-full bg-[#eaf4ed] px-2.5 py-0.5 text-[10px] font-bold text-[#173f32]">
                              {c.plan} Days
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                onSubmitToBot(msgText, c.name, `${c.plan} Days Plan`)
                              }
                              className="rounded-lg bg-[#173f32] px-2.5 py-1.5 text-[11px] font-bold text-white"
                            >
                              WhatsApp Bot
                            </button>
                            {confirmDeleteId === c.id ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setCustomers((prev) =>
                                    prev.filter((item) => item.id !== c.id)
                                  );
                                  setConfirmDeleteId(null);
                                  showToast('Customer Deleted');
                                }}
                                className="rounded-lg bg-[#c43b3b] px-2.5 py-1.5 text-[11px] font-bold text-white"
                              >
                                Confirm?
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(c.id)}
                                aria-label={`Delete ${c.name}`}
                                className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-[#c43b3b]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="py-4 text-center text-xs text-[#64736a]">
                    No Customers Yet
                  </p>
                )}
              </div>
            </div>
          </>
        )}

        {/* TAB 4: ORDERS */}
        {activeTab === 'orders' && (
          <>
            <form
              onSubmit={handleAddOrder}
              className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs"
            >
              <h2 className="font-display text-base font-bold text-[#173f32]">
                Create Daily Order
              </h2>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-bold">Customer</label>
                  <select
                    value={selectedOrderCustomerId}
                    onChange={(e) => setSelectedOrderCustomerId(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#dce3dd] bg-white px-2.5 py-2 focus:border-[#173f32] focus:outline-none"
                  >
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold">Order Status</label>
                  <select
                    value={orderStatus}
                    onChange={(e) =>
                      setOrderStatus(e.target.value as 'Confirmed' | 'Skipped')
                    }
                    className="w-full rounded-lg border border-[#dce3dd] bg-white px-2.5 py-2 focus:border-[#173f32] focus:outline-none"
                  >
                    <option value="Confirmed">Confirmed</option>
                    <option value="Skipped">Skipped</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold">Extra Roti</label>
                  <input
                    type="number"
                    min={0}
                    value={extraRoti}
                    onChange={(e) => setExtraRoti(Number(e.target.value) || 0)}
                    className="w-full rounded-lg border border-[#dce3dd] px-3 py-2 tabular-nums focus:border-[#173f32] focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="mt-3 w-full rounded-lg bg-[#173f32] py-2.5 text-xs font-bold text-white hover:bg-[#245943]"
              >
                Save / Update Order
              </button>
            </form>

            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h3 className="font-display text-sm font-bold text-[#173f32]">
                Today&apos;s Orders ({todaysOrders.length})
              </h3>
              <div className="mt-2 divide-y divide-[#edf2ed]">
                {todaysOrders.length > 0 ? (
                  todaysOrders.map((o) => (
                    <div
                      key={o.id}
                      className="flex items-center justify-between gap-2 py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-bold text-[#173f32]">{o.name}</p>
                        <p className="text-[11px] text-[#64736a]">
                          Status:{' '}
                          <span
                            className={
                              o.status === 'Confirmed'
                                ? 'font-bold text-[#173f32]'
                                : 'font-bold text-[#c43b3b]'
                            }
                          >
                            {o.status}
                          </span>{' '}
                          · Extra Roti: <span className="tabular-nums">{o.extra}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onSubmitToBot(
                            `नमस्ते ${o.name}! आपका आज का टिफ़िन ऑर्डर ${o.status} है (Extra Roti: ${o.extra})।`,
                            o.name,
                            `${o.status} · Extra Roti ${o.extra}`
                          )
                        }
                        className="rounded-lg bg-[#173f32] px-2.5 py-1.5 text-[11px] font-bold text-white"
                      >
                        Send Status
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="py-4 text-center text-xs text-[#64736a]">
                    No Orders Today
                  </p>
                )}
              </div>
            </div>
          </>
        )}

        {/* TAB 5: KITCHEN REPORT */}
        {activeTab === 'kitchen' && (
          <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
            <h2 className="font-display text-base font-bold text-[#173f32]">
              Kitchen Prep Report
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: 'Total Plates', val: platesCount },
                { label: 'Total Roti', val: totalRotiNeeded },
                { label: 'Extra Roti', val: extraRotiTotal },
                { label: 'Regular Roti', val: regularRotiTotal },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-[#eaf4ed] p-3 text-xs">
                  <span>{s.label}</span>
                  <strong className="mt-1 block font-display text-xl font-extrabold text-[#173f32] tabular-nums">
                    {s.val}
                  </strong>
                </div>
              ))}
            </div>
            <p className="mt-3 rounded-lg bg-[#f8fbf9] p-2.5 text-xs font-semibold text-[#173f32]">
              दाल और सब्जी तैयारी: {platesCount} प्लेट
            </p>
            <button
              type="button"
              onClick={handleExportKitchenCsv}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#173f32] py-2.5 text-xs font-bold text-white hover:bg-[#245943]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Kitchen CSV</span>
            </button>
          </div>
        )}

        {/* TAB 6: SUBSCRIPTIONS & REMINDERS */}
        {activeTab === 'subscription' && (
          <>
            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h2 className="font-display text-base font-bold text-[#173f32]">
                Monthly Subscriptions
              </h2>
              <div className="mt-2 divide-y divide-[#edf2ed]">
                {customers.map((c) => {
                  const daysLeft = getRemainingDays(c);
                  return (
                    <div key={c.id} className="py-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <strong className="text-[#173f32]">{c.name}</strong>
                        <span
                          className={`font-bold tabular-nums ${
                            daysLeft <= 3 ? 'text-[#c43b3b]' : 'text-[#173f32]'
                          }`}
                        >
                          {daysLeft} Days Left
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#64736a]">
                        Plan: {c.plan} Days · Start: {c.start} · End:{' '}
                        {getEndDate(c).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#173f32]">
                <BellRing className="h-4 w-4 text-[#ed9145]" aria-hidden="true" />
                <span>Renewal Reminders ({dueReminders.length})</span>
              </h3>
              <div className="mt-2 divide-y divide-[#edf2ed]">
                {dueReminders.length > 0 ? (
                  dueReminders.map((c) => {
                    const daysLeft = getRemainingDays(c);
                    return (
                      <div
                        key={c.id}
                        className="flex items-center justify-between gap-2 py-2.5 text-xs"
                      >
                        <div>
                          <strong className="text-[#173f32]">{c.name}</strong>
                          <span className="ml-1.5 text-[#c43b3b] tabular-nums">
                            ({daysLeft} days left)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onSubmitToBot(
                              `नमस्ते ${c.name}, आपका ${settings.business} Subscription (${c.plan} Days) समाप्त होने वाला है (${daysLeft} दिन शेष)। कृपया Renewal के लिए संपर्क करें।`,
                              c.name,
                              `Renewal Reminder (${daysLeft}d left)`
                            )
                          }
                          className="rounded-lg bg-[#ed9145] px-2.5 py-1.5 text-[11px] font-bold text-[#222]"
                        >
                          Send Reminder
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <p className="py-3 text-xs text-[#64736a]">No reminders due</p>
                )}
              </div>
            </div>
          </>
        )}

        {/* TAB 7: PAYMENTS */}
        {activeTab === 'payments' && (
          <>
            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h2 className="font-display text-base font-bold text-[#173f32]">
                Payment Summary
              </h2>
              <p className="mt-1.5 text-xs font-semibold text-[#26372e] tabular-nums">
                Collected: ₹{collectedTotal.toLocaleString('en-IN')} | Pending: ₹
                {pendingTotal.toLocaleString('en-IN')}
              </p>
            </div>

            <div className="rounded-2xl border border-[#e3eae4] bg-white p-4 shadow-2xs">
              <h3 className="font-display text-sm font-bold text-[#173f32]">
                Customer Payment Records
              </h3>
              <div className="mt-2 divide-y divide-[#edf2ed]">
                {customers.map((c) => {
                  const amount = c.plan * menu.price;
                  const status = payments[c.id]?.status ?? 'Pending';
                  return (
                    <div
                      key={c.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
                    >
                      <div>
                        <p className="font-bold text-[#173f32]">{c.name}</p>
                        <p className="text-[11px] text-[#64736a] tabular-nums">
                          Subscription: ₹{amount.toLocaleString('en-IN')} · Status:{' '}
                          <strong
                            className={
                              status === 'Paid' ? 'text-[#173f32]' : 'text-[#c43b3b]'
                            }
                          >
                            {status}
                          </strong>
                        </p>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setPayments((prev) => ({
                              ...prev,
                              [c.id]: { status: 'Paid', date: todayStr },
                            }))
                          }
                          className="rounded-lg bg-[#173f32] px-2.5 py-1.5 text-[11px] font-bold text-white"
                        >
                          Mark Paid
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPayments((prev) => ({
                              ...prev,
                              [c.id]: { status: 'Pending', date: todayStr },
                            }))
                          }
                          className="rounded-lg bg-[#ed9145] px-2.5 py-1.5 text-[11px] font-bold text-[#222]"
                        >
                          Pending
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="py-5 text-center text-[11px] text-[#64736a]">
        Shivay Growth Studio | Tiwari Ji Tiffin V2 · Demo Management System
      </footer>
    </div>
  );
}
