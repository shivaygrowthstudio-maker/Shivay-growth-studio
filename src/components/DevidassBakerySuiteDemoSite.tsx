import { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Cake,
  Check,
  CheckCheck,
  Crown,
  Heart,
  Image as ImageIcon,
  Inbox,
  Leaf,
  MessageSquare,
  Package,
  Paperclip,
  Phone,
  Search,
  Send,
  Sparkles,
  Store,
  Truck,
  User,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface DevidassBakerySuiteDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

type PortalView = 'customer' | 'admin';
type InquiryStatus = 'New' | 'Quoted' | 'Confirmed' | 'Baking' | 'Ready';

interface ChatMessage {
  id: string;
  sender: 'customer' | 'admin';
  text: string;
  time: string;
}

interface BakeryInquiry {
  id: string;
  customerName: string;
  phone: string;
  occasion: string;
  weight: string;
  diet: string;
  flavour: string;
  designStyle: string;
  messageOnCake: string;
  deliveryDate: string;
  fulfillment: string;
  estimateMin: number;
  estimateMax: number;
  photoName?: string;
  status: InquiryStatus;
  unread: boolean;
  createdAt: string;
  messages: ChatMessage[];
}

const OCCASIONS = [
  { label: 'Birthday Cake', short: 'Birthday', icon: Cake },
  { label: 'Anniversary Cake', short: 'Anniversary', icon: Heart },
  { label: 'Wedding / Theme', short: 'Wedding/Theme', icon: Crown },
  { label: 'Bulk Snacks Box', short: 'Party/Bulk Box', icon: Package },
] as const;

const WEIGHTS = [
  { label: '0.5 kg', price: 450 },
  { label: '1 kg', price: 850 },
  { label: '2 kg', price: 1650 },
  { label: '3+ kg / Bulk', price: 2500 },
] as const;

const FLAVOURS = [
  { label: 'Belgian Chocolate Truffle', addon: 100 },
  { label: 'Fresh Pineapple Cream', addon: 0 },
  { label: 'Butterscotch Crunch', addon: 50 },
  { label: 'Red Velvet Cheese Cream', addon: 150 },
  { label: 'Rasmalai Pistachio Fusion', addon: 200 },
  { label: 'Assorted Snacks & Pastries', addon: 0 },
] as const;

const DESIGN_STYLES = [
  { label: 'Classic Whipped Cream & Berries', addon: 0 },
  { label: 'Edible Photo Print Cake', addon: 200 },
  { label: 'Custom Fondant Theme', addon: 350 },
  { label: 'Floral Gold Leaf Drip', addon: 250 },
  { label: 'Custom Reference Photo', addon: 150 },
] as const;

const SEED_INQUIRIES: BakeryInquiry[] = [
  {
    id: 'DB-2409',
    customerName: 'Priya Sharma',
    phone: '9837412560',
    occasion: 'Birthday Cake',
    weight: '2 kg',
    diet: '100% Eggless',
    flavour: 'Belgian Chocolate Truffle',
    designStyle: 'Custom Fondant Theme',
    messageOnCake: 'Happy 5th Birthday Aarav!',
    deliveryDate: '2026-12-18',
    fulfillment: 'Home Delivery (Kashipur)',
    estimateMin: 2100,
    estimateMax: 2350,
    photoName: 'jungle-safari-cake-ref.jpg',
    status: 'New',
    unread: true,
    createdAt: '5 mins ago',
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        text: 'Hi! Looking for a 2 kg Eggless Belgian Chocolate Truffle cake with jungle safari fondant animals for Aarav’s 5th birthday.',
        time: '11:24 AM',
      },
      {
        id: 'm2',
        sender: 'admin',
        text: 'Namaste Priya ji! Welcome to Devidass Bakery Kashipur. Your request #DB-2409 is received. Our chef is reviewing the safari fondant detailing.',
        time: '11:25 AM',
      },
    ],
  },
  {
    id: 'DB-2408',
    customerName: 'Rohit Mehra',
    phone: '9719204411',
    occasion: 'Anniversary Cake',
    weight: '1 kg',
    diet: '100% Eggless',
    flavour: 'Red Velvet Cheese Cream',
    designStyle: 'Floral Gold Leaf Drip',
    messageOnCake: 'Happy Anniversary Mom & Dad',
    deliveryDate: '2026-12-17',
    fulfillment: 'Store Pickup (Main Bazaar)',
    estimateMin: 1250,
    estimateMax: 1400,
    status: 'New',
    unread: true,
    createdAt: '22 mins ago',
    messages: [
      {
        id: 'm3',
        sender: 'customer',
        text: 'Please confirm if golden roses + white pearl drip is possible by 5 PM tomorrow.',
        time: '11:08 AM',
      },
    ],
  },
  {
    id: 'DB-2405',
    customerName: 'Anjali Rawat',
    phone: '9412088321',
    occasion: 'Bulk Snacks Box',
    weight: '3+ kg / Bulk',
    diet: '100% Eggless',
    flavour: 'Assorted Snacks & Pastries',
    designStyle: 'Classic Whipped Cream & Berries',
    messageOnCake: '40 Party Boxes (Patties, Dhokla, Gulab Jamun, Pastry)',
    deliveryDate: '2026-12-19',
    fulfillment: 'Home Delivery (Kashipur)',
    estimateMin: 2500,
    estimateMax: 2900,
    status: 'Confirmed',
    unread: false,
    createdAt: 'Yesterday',
    messages: [
      {
        id: 'm4',
        sender: 'customer',
        text: 'Advance ₹1,000 paid via UPI. Please keep boxes ready by 3 PM.',
        time: 'Yesterday',
      },
      {
        id: 'm5',
        sender: 'admin',
        text: 'Received ₹1,000 advance! All 40 celebration boxes confirmed for 3 PM delivery at Vaishali Colony.',
        time: 'Yesterday',
      },
    ],
  },
];

function getStatusBadgeClass(status: InquiryStatus): string {
  switch (status) {
    case 'New':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    case 'Quoted':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'Confirmed':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'Baking':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'Ready':
      return 'bg-sky-100 text-sky-800 border-sky-200';
  }
}

export function DevidassBakerySuiteDemoSite({
  onSubmitToBot,
}: DevidassBakerySuiteDemoSiteProps) {
  const [activeView, setActiveView] = useState<PortalView>('customer');
  const [inquiries, setInquiries] = useState<BakeryInquiry[]>(SEED_INQUIRIES);
  const [selectedInquiryId, setSelectedInquiryId] = useState<string>(SEED_INQUIRIES[0].id);
  const [adminSearch, setAdminSearch] = useState('');
  const [adminStatusFilter, setAdminStatusFilter] = useState<'All' | InquiryStatus>('All');
  const [adminReplyInput, setAdminReplyInput] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Customer Portal Form State
  const [occasion, setOccasion] = useState<string>('Birthday Cake');
  const [weight, setWeight] = useState<string>('1 kg');
  const [diet, setDiet] = useState<string>('100% Eggless');
  const [flavour, setFlavour] = useState<string>(FLAVOURS[0].label);
  const [designStyle, setDesignStyle] = useState<string>(DESIGN_STYLES[0].label);
  const [photoName, setPhotoName] = useState<string>('');
  const [cakeMessage, setCakeMessage] = useState<string>('');
  const [deliveryDate, setDeliveryDate] = useState<string>('2026-12-20');
  const [fulfillment, setFulfillment] = useState<string>('Store Pickup (Main Bazaar)');
  const [custName, setCustName] = useState<string>('');
  const [custPhone, setCustPhone] = useState<string>('');
  const [lastSubmittedTicket, setLastSubmittedTicket] = useState<BakeryInquiry | null>(null);

  const unreadCount = useMemo(
    () => inquiries.filter((inq) => inq.unread).length,
    [inquiries]
  );

  const estimate = useMemo(() => {
    const wPrice = WEIGHTS.find((w) => w.label === weight)?.price ?? 850;
    const fAddon = FLAVOURS.find((f) => f.label === flavour)?.addon ?? 0;
    const dAddon = DESIGN_STYLES.find((d) => d.label === designStyle)?.addon ?? 0;
    const min = wPrice + fAddon + dAddon;
    const max = min + 150;
    return { min, max };
  }, [weight, flavour, designStyle]);

  const filteredInquiries = useMemo(() => {
    const q = adminSearch.trim().toLowerCase();
    return inquiries.filter((inq) => {
      const matchStatus = adminStatusFilter === 'All' || inq.status === adminStatusFilter;
      const matchSearch =
        !q ||
        inq.customerName.toLowerCase().includes(q) ||
        inq.id.toLowerCase().includes(q) ||
        inq.flavour.toLowerCase().includes(q) ||
        inq.occasion.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [inquiries, adminSearch, adminStatusFilter]);

  const activeInquiry = useMemo(
    () => inquiries.find((inq) => inq.id === selectedInquiryId) ?? inquiries[0],
    [inquiries, selectedInquiryId]
  );

  function showToast(msg: string) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  }

  function handlePhotoAttach(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoName(file.name);
      showToast(`Attached reference image: ${file.name}`);
    }
  }

  function handleCustomerSubmit(e: FormEvent) {
    e.preventDefault();
    if (!custName.trim() || !custPhone.trim()) return;

    const newId = `DB-${Math.floor(2410 + Math.random() * 500)}`;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const formattedMsg = [
      `🎂 *Devidass Bakery — New Inquiry (${newId})*`,
      `• Customer: ${custName.trim()} (+91 ${custPhone.trim()})`,
      `• Occasion: ${occasion}`,
      `• Weight & Diet: ${weight} · ${diet}`,
      `• Flavour: ${flavour}`,
      `• Design Style: ${designStyle}${photoName ? ` (Photo: ${photoName})` : ''}`,
      `• Message/Notes: ${cakeMessage.trim() || 'Standard greeting'}`,
      `• Date & Mode: ${deliveryDate} · ${fulfillment}`,
      `• Estimated Quote: ₹${estimate.min} – ₹${estimate.max}`,
    ].join('\n');

    const newInquiry: BakeryInquiry = {
      id: newId,
      customerName: custName.trim(),
      phone: custPhone.trim(),
      occasion,
      weight,
      diet,
      flavour,
      designStyle,
      messageOnCake: cakeMessage.trim() || 'No text requested',
      deliveryDate,
      fulfillment,
      estimateMin: estimate.min,
      estimateMax: estimate.max,
      photoName: photoName || undefined,
      status: 'New',
      unread: true,
      createdAt: 'Just now',
      messages: [
        {
          id: `msg-${Date.now()}-1`,
          sender: 'customer',
          text: `Hi Devidass Bakery! I just submitted inquiry #${newId} for a ${weight} ${diet} ${flavour} (${occasion}) for ${deliveryDate}.`,
          time: nowTime,
        },
        {
          id: `msg-${Date.now()}-2`,
          sender: 'admin',
          text: `Namaste ${custName.trim()} ji! Thank you for inquiring with Devidass Bakery. Estimated range is ₹${estimate.min}–₹${estimate.max}. Our team will confirm final design within 10 minutes!`,
          time: nowTime,
        },
      ],
    };

    setInquiries((prev) => [newInquiry, ...prev]);
    setSelectedInquiryId(newId);
    setLastSubmittedTicket(newInquiry);
    showToast(`Inquiry #${newId} synced to Bakery Admin Inbox!`);

    // Also allow testing inside parent modal WhatsApp simulator if user triggers bot sync
    onSubmitToBot(formattedMsg, custName.trim(), `${occasion} · ${weight} (₹${estimate.min})`);
  }

  function handleSelectInquiry(id: string) {
    setSelectedInquiryId(id);
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, unread: false } : inq))
    );
  }

  function handleStatusChange(id: string, nextStatus: InquiryStatus) {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status: nextStatus, unread: false } : inq))
    );
    showToast(`Ticket #${id} marked as ${nextStatus}`);
  }

  function sendAdminMessage(text: string) {
    if (!text.trim() || !activeInquiry) return;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setInquiries((prev) =>
      prev.map((inq) =>
        inq.id === activeInquiry.id
          ? {
              ...inq,
              status: inq.status === 'New' ? 'Quoted' : inq.status,
              unread: false,
              messages: [
                ...inq.messages,
                {
                  id: `reply-${Date.now()}`,
                  sender: 'admin',
                  text: text.trim(),
                  time: nowTime,
                },
              ],
            }
          : inq
      )
    );
    setAdminReplyInput('');
    showToast(`WhatsApp message dispatched to ${activeInquiry.customerName}`);
  }

  return (
    <div className="relative flex flex-col bg-[#FDF8F0] text-[#2C1810] font-sans min-h-[680px]">
      {/* Toast Notification Banner */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-[#2C1810] px-4 py-3 text-xs font-semibold text-[#FFFDF9] shadow-2xl border border-[#D49A3A]/50">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top SaaS Navigation & Dual-View Switcher */}
      <header className="sticky top-0 z-30 border-b border-[#5C3A28] bg-[#2C1810] px-4 py-3 text-[#FFFDF9] shadow-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
          {/* Brand Identity */}
          <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-start">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#E5B25D] to-[#C83E59] text-white shadow-inner">
                <Cake className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-serif text-lg font-bold tracking-tight text-white">
                    Devidass Bakery
                  </h2>
                  <span className="rounded-full border border-[#E5B25D]/30 bg-[#D49A3A]/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E5B25D]">
                    SaaS Live
                  </span>
                </div>
                <p className="text-[11px] text-[#EFE0CA]/80">
                  Kashipur · Custom Orders &amp; WhatsApp CRM
                </p>
              </div>
            </div>
          </div>

          {/* Dual-View Switcher Tabs */}
          <div className="flex w-full items-center rounded-2xl border border-[#5C3A28] bg-[#432818] p-1 shadow-inner md:w-auto">
            <button
              type="button"
              onClick={() => setActiveView('customer')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all md:flex-initial ${
                activeView === 'customer'
                  ? 'bg-[#FFFDF9] text-[#2C1810] shadow'
                  : 'text-[#F7EDE0] hover:text-white'
              }`}
            >
              <Store className="h-3.5 w-3.5 text-[#C83E59]" />
              <span>Customer Inquiry Portal</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveView('admin')}
              className={`relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all md:flex-initial ${
                activeView === 'admin'
                  ? 'bg-[#FFFDF9] text-[#2C1810] shadow'
                  : 'text-[#F7EDE0] hover:text-white'
              }`}
            >
              <Inbox className="h-3.5 w-3.5 text-[#E5B25D]" />
              <span>Bakery Admin Inbox</span>
              {unreadCount > 0 && (
                <span className="ml-1 rounded-full bg-[#C83E59] px-1.5 py-0.5 text-[10px] font-bold text-white shadow">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* Desktop Live Status */}
          <div className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1.5 text-[11px] text-emerald-300 lg:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span>WhatsApp API Connected</span>
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* VIEW 1: CUSTOMER INQUIRY & CUSTOM ORDER PORTAL                        */}
      {/* ===================================================================== */}
      {activeView === 'customer' && (
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
          {/* Official Devidass Bakery SaaS Banner */}
          <div className="mb-6 overflow-hidden rounded-2xl border border-[#e6d8bd] bg-white p-0 shadow-md">
            <img
              src={STUDIO_IMAGES.devidassSaasBanner}
              alt="Devidass Bakery SaaS — Grow Your Bakery Dashboard Showcase"
              loading="lazy"
              decoding="async"
              className="m-0 block h-auto w-full max-w-full p-0"
            />
          </div>

          {/* Hero Storefront Banner */}
          <div className="relative mb-6 overflow-hidden rounded-3xl bg-gradient-to-r from-[#2C1810] via-[#432818] to-[#882035] p-6 text-white shadow-lg sm:p-8">
            <div className="relative z-10 max-w-2xl">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#E5B25D] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Freshly Baked in Kashipur Since 1988</span>
              </span>
              <h3 className="mb-2 font-serif text-2xl font-bold leading-tight sm:text-3xl">
                Custom Cakes &amp; Celebration Boxes, Made to Order
              </h3>
              <p className="mb-4 text-xs leading-relaxed text-[#F7EDE0] sm:text-sm">
                Share your dream cake design or party snack requirement below. Get an instant price estimate and direct WhatsApp confirmation from our master bakers within 10 minutes!
              </p>
              <div className="flex flex-wrap gap-2.5 text-[11px] text-[#FDF8F0]">
                <span className="flex items-center gap-1.5 rounded-xl bg-black/25 px-3 py-1.5">
                  <Leaf className="h-3.5 w-3.5 text-emerald-400" /> 100% Eggless Available
                </span>
                <span className="flex items-center gap-1.5 rounded-xl bg-black/25 px-3 py-1.5">
                  <MessageSquare className="h-3.5 w-3.5 text-[#25D366]" /> Instant WhatsApp Quote
                </span>
                <span className="flex items-center gap-1.5 rounded-xl bg-black/25 px-3 py-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#E5B25D]" /> Kashipur Home Delivery &amp; Pickup
                </span>
              </div>
            </div>
            <Cake className="pointer-events-none absolute -bottom-6 -right-6 h-44 w-44 text-white/5" />
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left Column: Custom Cake & Bulk Inquiry Form */}
            <div className="rounded-3xl border border-[#EFE0CA] bg-white p-5 shadow-sm sm:p-7 lg:col-span-7">
              <div className="mb-5 flex items-center justify-between border-b border-[#F7EDE0] pb-4">
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#2C1810]">
                    Build Your Order Inquiry
                  </h4>
                  <p className="text-xs text-[#5C3A28]/80">
                    Customize every detail — no advance payment needed to inquire.
                  </p>
                </div>
                <span className="rounded-full bg-[#F7EDE0] px-3 py-1 text-xs font-semibold text-[#432818]">
                  Live Quote
                </span>
              </div>

              <form onSubmit={handleCustomerSubmit} className="space-y-5">
                {/* 1. Occasion */}
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#5C3A28]">
                    1. Select Occasion / Order Type
                  </label>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {OCCASIONS.map((item) => {
                      const Icon = item.icon;
                      const active = occasion === item.label;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setOccasion(item.label)}
                          className={`flex flex-col items-center gap-1.5 rounded-2xl p-3 text-xs font-semibold transition ${
                            active
                              ? 'border-2 border-[#C83E59] bg-[#C83E59]/10 text-[#2C1810]'
                              : 'border border-[#EFE0CA] bg-[#FFFDF9] text-[#432818] hover:bg-[#F7EDE0]'
                          }`}
                        >
                          <Icon className="h-4 w-4 text-[#C83E59]" />
                          <span>{item.short}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Weight & 3. Dietary */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#5C3A28]">
                      2. Cake Weight / Quantity
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {WEIGHTS.map((w) => {
                        const active = weight === w.label;
                        return (
                          <button
                            key={w.label}
                            type="button"
                            onClick={() => setWeight(w.label)}
                            className={`rounded-xl px-1.5 py-2.5 text-xs font-semibold transition ${
                              active
                                ? 'border-2 border-[#C83E59] bg-[#C83E59]/10 font-bold text-[#2C1810]'
                                : 'border border-[#EFE0CA] bg-[#FFFDF9] text-[#432818] hover:bg-[#F7EDE0]'
                            }`}
                          >
                            {w.label.replace(' / Bulk', '')}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#5C3A28]">
                      3. Dietary Preference
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDiet('100% Eggless')}
                        className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                          diet === '100% Eggless'
                            ? 'border-2 border-emerald-600 bg-emerald-50 text-emerald-900'
                            : 'border border-[#EFE0CA] bg-[#FFFDF9] text-[#432818]'
                        }`}
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                        <span>100% Eggless</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDiet('Contains Egg')}
                        className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                          diet === 'Contains Egg'
                            ? 'border-2 border-amber-600 bg-amber-50 text-amber-900'
                            : 'border border-[#EFE0CA] bg-[#FFFDF9] text-[#432818]'
                        }`}
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-600" />
                        <span>With Egg</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* 4. Flavour & 5. Design */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#5C3A28]">
                      4. Flavour Selection
                    </label>
                    <select
                      value={flavour}
                      onChange={(e) => setFlavour(e.target.value)}
                      className="w-full rounded-xl border border-[#EFE0CA] bg-[#FFFDF9] px-3 py-2.5 text-xs font-medium text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C83E59]"
                    >
                      {FLAVOURS.map((f) => (
                        <option key={f.label} value={f.label}>
                          {f.label} {f.addon > 0 ? `(+₹${f.addon})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#5C3A28]">
                      5. Design / Reference Style
                    </label>
                    <select
                      value={designStyle}
                      onChange={(e) => setDesignStyle(e.target.value)}
                      className="w-full rounded-xl border border-[#EFE0CA] bg-[#FFFDF9] px-3 py-2.5 text-xs font-medium text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C83E59]"
                    >
                      {DESIGN_STYLES.map((d) => (
                        <option key={d.label} value={d.label}>
                          {d.label} {d.addon > 0 ? `(+₹${d.addon})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Reference Photo Attachment */}
                <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-dashed border-[#5C3A28]/30 bg-[#FFFDF9] p-3.5 sm:flex-row">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F7EDE0] text-[#432818]">
                      <ImageIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#2C1810]">
                        {photoName
                          ? `Attached: ${photoName}`
                          : 'Have a Pinterest/Instagram cake photo? (Optional)'}
                      </p>
                      <p className="text-[11px] text-[#5C3A28]/75">
                        Attach a design reference or share directly on WhatsApp.
                      </p>
                    </div>
                  </div>
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#EFE0CA] bg-white px-3 py-2 text-xs font-semibold text-[#2C1810] shadow-sm transition hover:bg-[#F7EDE0]">
                    <Paperclip className="h-3.5 w-3.5 text-[#C83E59]" />
                    <span>{photoName ? 'Change Image' : 'Choose Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handlePhotoAttach}
                    />
                  </label>
                </div>

                {/* 6. Cake Message & 7. Date */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#5C3A28]">
                      6. Message on Cake / Notes
                    </label>
                    <input
                      type="text"
                      value={cakeMessage}
                      onChange={(e) => setCakeMessage(e.target.value)}
                      placeholder="e.g., Happy Birthday Aarav! Less sweet"
                      className="w-full rounded-xl border border-[#EFE0CA] bg-[#FFFDF9] px-3 py-2.5 text-xs text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C83E59]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#5C3A28]">
                      7. Delivery / Pickup Date &amp; Mode
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="date"
                        required
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        className="w-full rounded-xl border border-[#EFE0CA] bg-[#FFFDF9] px-2.5 py-2 text-xs text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C83E59]"
                      />
                      <select
                        value={fulfillment}
                        onChange={(e) => setFulfillment(e.target.value)}
                        className="rounded-xl border border-[#EFE0CA] bg-[#FFFDF9] px-2 py-2 text-xs font-semibold text-[#2C1810]"
                      >
                        <option value="Store Pickup (Main Bazaar)">Pickup</option>
                        <option value="Home Delivery (Kashipur)">Delivery</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 8. Contact Details */}
                <div className="border-t border-[#F7EDE0] pt-3">
                  <label className="mb-2.5 block text-[11px] font-bold uppercase tracking-wider text-[#5C3A28]">
                    8. Your Contact Details (For Instant WhatsApp Quote)
                  </label>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                      placeholder="Your Full Name (e.g., Priya Sharma)"
                      className="w-full rounded-xl border border-[#EFE0CA] bg-[#FFFDF9] px-3.5 py-2.5 text-xs text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C83E59]"
                    />
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-xs font-semibold text-[#5C3A28]">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={custPhone}
                        onChange={(e) => setCustPhone(e.target.value.replace(/\D/g, ''))}
                        placeholder="WhatsApp Number (10 digits)"
                        className="w-full rounded-xl border border-[#EFE0CA] bg-[#FFFDF9] py-2.5 pl-10 pr-3.5 text-xs text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C83E59]"
                      />
                    </div>
                  </div>
                </div>

                {/* Estimated Price & Submit CTA */}
                <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#EFE0CA] bg-[#F7EDE0]/80 p-4 sm:flex-row">
                  <div>
                    <span className="block text-[11px] font-semibold text-[#5C3A28]">
                      Estimated Price Range
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-2xl font-bold text-[#2C1810] tabular-nums">
                        ₹{estimate.min} – ₹{estimate.max}
                      </span>
                      <span className="text-[11px] text-[#5C3A28]/70">incl. custom box</span>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C83E59] px-5 py-3 text-xs font-bold text-white shadow-md transition hover:bg-[#A92D46] sm:w-auto"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Inquiry &amp; Get Quote</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right Column: Live Automated Ticket Preview & WhatsApp Bot Flow */}
            <div className="space-y-5 lg:col-span-5">
              {/* Live Ticket Preview Card */}
              <div className="rounded-3xl border border-[#EFE0CA] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-[#F7EDE0] pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5C3A28]">
                    Live Inquiry Summary
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                    Auto-Synced to CRM
                  </span>
                </div>
                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#5C3A28]/75">Occasion:</span>
                    <span className="font-semibold">{occasion}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C3A28]/75">Weight &amp; Diet:</span>
                    <span className="font-semibold">
                      {weight} · {diet}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C3A28]/75">Flavour:</span>
                    <span className="font-semibold">{flavour}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C3A28]/75">Design:</span>
                    <span className="font-semibold">{designStyle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C3A28]/75">Fulfillment:</span>
                    <span className="font-semibold">
                      {deliveryDate} ({fulfillment.includes('Pickup') ? 'Pickup' : 'Delivery'})
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#F7EDE0] pt-2.5 text-sm font-bold text-[#C83E59]">
                    <span>Estimated Total:</span>
                    <span>
                      ₹{estimate.min} – ₹{estimate.max}
                    </span>
                  </div>
                </div>
              </div>

              {/* Automated WhatsApp Confirmation Preview */}
              {lastSubmittedTicket && (
                <div className="rounded-3xl border-2 border-emerald-500/40 bg-emerald-50 p-5 shadow-md">
                  <div className="flex items-center gap-2 text-emerald-800">
                    <CheckCheck className="h-5 w-5" />
                    <h4 className="font-serif text-base font-bold">
                      Ticket #{lastSubmittedTicket.id} Created!
                    </h4>
                  </div>
                  <p className="mt-1.5 text-xs text-emerald-900/80">
                    Sent to Bakery Admin Inbox &amp; WhatsApp quote prepared for{' '}
                    <strong>{lastSubmittedTicket.customerName}</strong>.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveView('admin')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#2C1810] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#432818]"
                    >
                      <Inbox className="h-3.5 w-3.5 text-[#E5B25D]" />
                      <span>Open in Admin Inbox</span>
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Namaste Devidass Bakery! My inquiry ticket is #${lastSubmittedTicket.id} (${lastSubmittedTicket.weight} ${lastSubmittedTicket.flavour}). Please confirm quote ₹${lastSubmittedTicket.estimateMin}–₹${lastSubmittedTicket.estimateMax}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#128C7E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#075E54]"
                    >
                      <span>Open Real WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* SaaS Automation Highlights */}
              <div className="rounded-3xl border border-[#EFE0CA] bg-[#2C1810] p-5 text-[#FDF8F0]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#E5B25D]">
                  Bakery Automation Features
                </p>
                <ul className="mt-3 space-y-2 text-xs text-[#F7EDE0]/90">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Zero manual rate guessing — instant price calculator</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Switch to &ldquo;Bakery Admin Inbox&rdquo; above to reply via WhatsApp CRM</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Live order pipeline tracking (New → Quoted → Baking → Ready)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 2: BAKERY ADMIN INBOX & WHATSAPP CRM CHAT                        */}
      {/* ===================================================================== */}
      {activeView === 'admin' && (
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#EFE0CA] bg-white shadow-lg lg:grid-cols-12 min-h-[580px]">
            {/* Left Sidebar: Inquiry Queue */}
            <div className="flex flex-col border-b border-[#EFE0CA] bg-[#FFFDF9] lg:col-span-4 lg:border-b-0 lg:border-r">
              <div className="border-b border-[#EFE0CA] p-4">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#5C3A28]/60" />
                  <input
                    type="search"
                    value={adminSearch}
                    onChange={(e) => setAdminSearch(e.target.value)}
                    placeholder="Search customer, flavour, ticket..."
                    className="w-full rounded-xl border border-[#EFE0CA] bg-white py-2 pl-9 pr-3 text-xs text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C83E59]"
                  />
                </div>
                <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1">
                  {(['All', 'New', 'Quoted', 'Confirmed'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setAdminStatusFilter(status)}
                      className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                        adminStatusFilter === status
                          ? 'bg-[#2C1810] text-white'
                          : 'bg-[#F7EDE0] text-[#432818] hover:bg-[#EFE0CA]'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 divide-y divide-[#F7EDE0] overflow-y-auto max-h-[480px]">
                {filteredInquiries.map((inq) => {
                  const selected = activeInquiry?.id === inq.id;
                  return (
                    <button
                      key={inq.id}
                      type="button"
                      onClick={() => handleSelectInquiry(inq.id)}
                      className={`flex w-full flex-col gap-1.5 p-4 text-left transition ${
                        selected ? 'bg-[#F7EDE0]/80' : 'hover:bg-[#FDF8F0]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-[#2C1810]">
                          {inq.unread && (
                            <span className="h-2 w-2 rounded-full bg-[#C83E59]" />
                          )}
                          <span>{inq.customerName}</span>
                        </span>
                        <span className="text-[10px] text-[#5C3A28]/70">{inq.createdAt}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-medium text-[#5C3A28]">
                          {inq.occasion} · {inq.weight}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${getStatusBadgeClass(
                            inq.status
                          )}`}
                        >
                          {inq.status}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-[#5C3A28]/75">
                        {inq.flavour} • Est. ₹{inq.estimateMin}–₹{inq.estimateMax}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Pane: Inquiry Detail + WhatsApp CRM Chat Thread */}
            {activeInquiry ? (
              <div className="flex flex-col lg:col-span-8">
                {/* Detail Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE0CA] bg-white p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7EDE0] text-[#2C1810] font-bold">
                      <User className="h-5 w-5 text-[#C83E59]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif text-base font-bold text-[#2C1810]">
                          {activeInquiry.customerName}
                        </h4>
                        <span className="font-mono text-[11px] font-semibold text-[#5C3A28]/70">
                          #{activeInquiry.id}
                        </span>
                      </div>
                      <p className="flex items-center gap-2 text-[11px] text-[#5C3A28]/80">
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3 w-3" /> +91 {activeInquiry.phone}
                        </span>
                        <span>·</span>
                        <span>{activeInquiry.fulfillment}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={activeInquiry.status}
                      onChange={(e) =>
                        handleStatusChange(activeInquiry.id, e.target.value as InquiryStatus)
                      }
                      className="rounded-xl border border-[#EFE0CA] bg-[#FFFDF9] px-3 py-1.5 text-xs font-bold text-[#2C1810]"
                    >
                      {(['New', 'Quoted', 'Confirmed', 'Baking', 'Ready'] as InquiryStatus[]).map(
                        (s) => (
                          <option key={s} value={s}>
                            Status: {s}
                          </option>
                        )
                      )}
                    </select>
                    <a
                      href={buildWhatsAppUrl(
                        `Namaste ${activeInquiry.customerName} ji! Regarding Devidass Bakery Inquiry #${activeInquiry.id} (${activeInquiry.weight} ${activeInquiry.flavour}): Your confirmed quote is ₹${activeInquiry.estimateMin}.`,
                        `91${activeInquiry.phone}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#128C7E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#075E54]"
                    >
                      <span>Open WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Specification Ribbon */}
                <div className="grid grid-cols-2 gap-2 border-b border-[#EFE0CA] bg-[#FDF8F0] px-4 py-3 text-[11px] sm:grid-cols-4">
                  <div>
                    <span className="block text-[#5C3A28]/65">Cake Spec</span>
                    <span className="font-bold text-[#2C1810]">
                      {activeInquiry.weight} · {activeInquiry.diet}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#5C3A28]/65">Flavour</span>
                    <span className="font-bold text-[#2C1810]">{activeInquiry.flavour}</span>
                  </div>
                  <div>
                    <span className="block text-[#5C3A28]/65">Date &amp; Message</span>
                    <span className="font-bold text-[#2C1810]">
                      {activeInquiry.deliveryDate}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#5C3A28]/65">Est. Range</span>
                    <span className="font-bold text-[#C83E59]">
                      ₹{activeInquiry.estimateMin} – ₹{activeInquiry.estimateMax}
                    </span>
                  </div>
                </div>

                {/* WhatsApp Chat Wallpaper Feed */}
                <div
                  className="flex-1 space-y-3 overflow-y-auto p-4 min-h-[260px] max-h-[320px]"
                  style={{
                    backgroundColor: '#EFEAE2',
                    backgroundImage: 'radial-gradient(#D5CCC1 0.85px, transparent 0.85px)',
                    backgroundSize: '16px 16px',
                  }}
                >
                  {activeInquiry.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs shadow-sm ${
                          msg.sender === 'admin'
                            ? 'rounded-tr-none bg-[#DCF8C6] text-[#111b21]'
                            : 'rounded-tl-none bg-white text-[#111b21]'
                        }`}
                      >
                        <p className="leading-relaxed">{msg.text}</p>
                        <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-500">
                          <span>{msg.time}</span>
                          {msg.sender === 'admin' && (
                            <CheckCheck className="h-3 w-3 text-sky-600" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Templates + Composer */}
                <div className="border-t border-[#EFE0CA] bg-white p-3 space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        sendAdminMessage(
                          `Namaste ${activeInquiry.customerName} ji! Your quote for #${activeInquiry.id} (${activeInquiry.weight} ${activeInquiry.flavour}) is ₹${activeInquiry.estimateMin}. Reply YES to confirm!`
                        )
                      }
                      className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                      + Send Quote (₹{activeInquiry.estimateMin})
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        sendAdminMessage(
                          `Please pay 30% booking advance (₹${Math.round(
                            activeInquiry.estimateMin * 0.3
                          )}) via UPI to lock your slot for ${activeInquiry.deliveryDate}.`
                        )
                      }
                      className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-100"
                    >
                      + Request 30% UPI Advance
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        sendAdminMessage(
                          `Order #${activeInquiry.id} is FRESHLY BAKED & READY at Devidass Bakery Main Bazaar!`
                        )
                      }
                      className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-800 hover:bg-sky-100"
                    >
                      + Ready for Pickup Notice
                    </button>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendAdminMessage(adminReplyInput);
                    }}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={adminReplyInput}
                      onChange={(e) => setAdminReplyInput(e.target.value)}
                      placeholder="Type a WhatsApp reply to customer..."
                      className="flex-1 rounded-xl border border-[#EFE0CA] bg-[#FFFDF9] px-3.5 py-2.5 text-xs text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#128C7E]"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#128C7E] px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-[#075E54]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send</span>
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-10 text-center lg:col-span-8">
                <Inbox className="h-10 w-10 text-[#C83E59]/40" />
                <p className="mt-2 text-sm font-semibold text-[#2C1810]">
                  Select an inquiry from the inbox
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
