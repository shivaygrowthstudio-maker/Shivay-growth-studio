import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  BellRing,
  Bot,
  CalendarDays,
   Check,
  Copy,
  DollarSign,
  MessageCircle,
  Plus,
  RefreshCw,
  Search,
  Send,
  ShoppingBag,
  Trash2,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/demos';

interface VyaparWaDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

type VyaparTab = 'crm' | 'bookings' | 'payments' | 'catalogue' | 'bot';
type BusinessPreset = 'kirana' | 'clinic' | 'salon' | 'coaching';

interface CrmCustomer {
  id: string;
  name: string;
  phone: string;
  tag: 'Regular' | 'VIP' | 'New';
  due: number;
  note: string;
}

interface AppointmentBooking {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  amount: number;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

interface CatalogueItem {
  id: string;
  name: string;
  category: string;
  price: number;
  selected: boolean;
}

interface ChatMessage {
  sender: 'in' | 'out';
  text: string;
  time: string;
}

interface BusinessProfile {
  typeLabel: string;
  bizName: string;
  upi: string;
  timing: string;
  payTemplate: string;
  botWelcome: string;
  botBookingReply: string;
  messagesSent: number;
  customers: CrmCustomer[];
  bookings: AppointmentBooking[];
  catalogue: CatalogueItem[];
  chatHistory: ChatMessage[];
}

const PRESETS: Record<BusinessPreset, BusinessProfile> = {
  kirana: {
    typeLabel: 'Kirana Store',
    bizName: 'Sharma Kirana & General Store',
    upi: 'sharmakirana@upi',
    timing: '8:00 AM – 10:00 PM (Free Home Delivery)',
    payTemplate:
      'नमस्ते {name} जी! 🙏\n*{business}* की तरफ से polite reminder है कि आपका महीने का किराना उधार *₹{amount}* pending है।\n\nकृपया GPay / PhonePe / Paytm से नीचे दिए UPI ID पर payment करें:\n💳 UPI ID: *{upi}*\n\nPayment के बाद screenshot भेज दें। धन्यवाद! 😊',
    botWelcome:
      'नमस्ते! 🙏 *Sharma Kirana & General Store* में आपका स्वागत है।\n\nनीचे दिए गए options type करें:\n1️⃣ *Catalogue* — आज की rate list देखने के लिए\n2️⃣ *Book* — Home delivery order लिखवाने के लिए\n3️⃣ *Payment* — UPI ID / QR details के लिए',
    botBookingReply:
      '🛒 *Home Delivery Order Booking*\nअपनी grocery list इसी chat में लिख कर भेज दें! हम 45 minutes में delivery dispatch कर देंगे। Free delivery ₹300+ के order पर!',
    messagesSent: 14,
    customers: [
      { id: 'c1', name: 'Ramesh Verma', phone: '9876543210', tag: 'Regular', due: 1250, note: 'Monthly ration + dairy' },
      { id: 'c2', name: 'Sunita Devi', phone: '9811223344', tag: 'VIP', due: 0, note: 'Prefers Aashirvaad Atta & Amul' },
      { id: 'c3', name: 'Amitabh Joshi', phone: '9922334455', tag: 'Regular', due: 680, note: 'Evening delivery after 7 PM' },
      { id: 'c4', name: 'Priya Nair', phone: '9765432109', tag: 'New', due: 0, note: 'Enquired about organic pulses' },
    ],
    bookings: [
      { id: 'b1', name: 'Sunita Devi', phone: '9811223344', service: 'Monthly Ration Box (12 Items)', date: '2026-12-13', time: '06:30 PM', amount: 1850, status: 'Confirmed' },
      { id: 'b2', name: 'Ramesh Verma', phone: '9876543210', service: 'Milk, Bread & Toor Dal Delivery', date: '2026-12-13', time: '08:00 PM', amount: 420, status: 'Confirmed' },
    ],
    catalogue: [
      { id: 'p1', name: 'Aashirvaad Shudh Chakki Atta (10kg)', category: 'Staples', price: 465, selected: true },
      { id: 'p2', name: 'Fortune Sunlite Refined Oil (1L)', category: 'Oil & Ghee', price: 145, selected: true },
      { id: 'p3', name: 'India Gate Basmati Rice (5kg)', category: 'Grains', price: 540, selected: true },
      { id: 'p4', name: 'Tata Tea Gold (500g)', category: 'Beverages', price: 280, selected: true },
      { id: 'p5', name: 'Amul Pure Desi Ghee (1L)', category: 'Oil & Ghee', price: 610, selected: false },
    ],
    chatHistory: [{ sender: 'in', text: 'नमस्ते! 🙏 Sharma Kirana & General Store में आपका स्वागत है।', time: '10:00 AM' }],
  },
  clinic: {
    typeLabel: 'Clinic / Doctor',
    bizName: 'Dr. Mehta Care & Dental Clinic',
    upi: 'drmehtaclinic@okicici',
    timing: '10:00 AM – 2:00 PM & 5:00 PM – 8:30 PM',
    payTemplate:
      'नमस्ते {name} जी! 🙏\n*{business}* से reminder है कि आपकी consultation / lab test fees *₹{amount}* due है।\n\nOnline payment के लिए UPI ID use करें:\n💳 UPI ID: *{upi}*\n\nजल्दी स्वस्थ होने की शुभकामनाएं! 🩺',
    botWelcome:
      'नमस्ते! 🩺 *Dr. Mehta Care & Dental Clinic* में आपका स्वागत है।\n\nReply करें:\n1️⃣ *Book* — Doctor appointment slot लेने के लिए\n2️⃣ *Catalogue* — Consultation & Lab test fees के लिए\n3️⃣ *Payment* — Online UPI payment के लिए',
    botBookingReply:
      '📅 *Appointment Slot Booking*\nआज के available slots: *11:30 AM, 12:45 PM, 06:00 PM, 07:15 PM*.\nअपना नाम और preferred time reply करें, हमारा reception तुरंत token confirm कर देगा!',
    messagesSent: 9,
    customers: [
      { id: 'c1', name: 'Vikram Malhotra', phone: '9810011223', tag: 'VIP', due: 0, note: 'BP & Diabetes routine checkup' },
      { id: 'c2', name: 'Neha Agarwal', phone: '9820044556', tag: 'Regular', due: 500, note: 'Dental scaling follow-up' },
      { id: 'c3', name: 'Suresh Chandra', phone: '9830077889', tag: 'New', due: 800, note: 'Blood profile lab test due' },
    ],
    bookings: [
      { id: 'b1', name: 'Vikram Malhotra', phone: '9810011223', service: 'General Physician Consultation (Token #4)', date: '2026-12-13', time: '11:30 AM', amount: 400, status: 'Confirmed' },
      { id: 'b2', name: 'Neha Agarwal', phone: '9820044556', service: 'Root Canal Follow-up Checkup', date: '2026-12-13', time: '06:15 PM', amount: 500, status: 'Confirmed' },
    ],
    catalogue: [
      { id: 'p1', name: 'General OPD Consultation', category: 'Consultation', price: 400, selected: true },
      { id: 'p2', name: 'Dental Checkup & Digital X-Ray', category: 'Dental', price: 500, selected: true },
      { id: 'p3', name: 'Complete Blood Count (CBC) + Sugar', category: 'Diagnostics', price: 650, selected: true },
      { id: 'p4', name: 'Full Body Preventive Health Checkup', category: 'Packages', price: 1499, selected: false },
    ],
    chatHistory: [{ sender: 'in', text: 'नमस्ते! 🩺 Dr. Mehta Care & Dental Clinic में आपका स्वागत है।', time: '10:00 AM' }],
  },
  salon: {
    typeLabel: 'Salon & Spa',
    bizName: 'Glow & Style Unisex Salon',
    upi: 'glowsalon@ybl',
    timing: '10:00 AM – 8:30 PM (Open All 7 Days)',
    payTemplate:
      'Hi {name}! ✨\nThank you for visiting *{business}*. आपका salon service balance *₹{amount}* pending है।\n\nआप नीचे दिए UPI ID पर GPay/PhonePe से pay कर सकते हैं:\n💳 UPI ID: *{upi}*\n\nSee you soon! 💇‍♀️💅',
    botWelcome:
      'Hello & Welcome to *Glow & Style Unisex Salon*! 💇‍♀️✨\n\nType करें:\n1️⃣ *Catalogue* — Hair, Skin & Bridal rate card\n2️⃣ *Book* — अपना salon slot reserve करने के लिए\n3️⃣ *Payment* — UPI payment details के लिए',
    botBookingReply:
      '💇‍♀️ *Salon Slot Reservation*\nआज *02:00 PM, 04:30 PM और 06:30 PM* पर stylist slots available हैं। Service का नाम और time reply करें!',
    messagesSent: 11,
    customers: [
      { id: 'c1', name: 'Ananya Kapoor', phone: '9871122334', tag: 'VIP', due: 0, note: 'Keratin treatment & O3 facial' },
      { id: 'c2', name: 'Rohan Sharma', phone: '9818899001', tag: 'Regular', due: 350, note: 'Haircut + Beard styling' },
      { id: 'c3', name: 'Kritika Sen', phone: '9958877665', tag: 'New', due: 1500, note: 'Bridal pre-grooming package' },
    ],
    bookings: [
      { id: 'b1', name: 'Ananya Kapoor', phone: '9871122334', service: "L'Oreal Hair Spa + Cleanup", date: '2026-12-13', time: '03:00 PM', amount: 1499, status: 'Confirmed' },
      { id: 'b2', name: 'Rohan Sharma', phone: '9818899001', service: 'Executive Haircut & Beard Trim', date: '2026-12-13', time: '06:00 PM', amount: 350, status: 'Confirmed' },
    ],
    catalogue: [
      { id: 'p1', name: 'Stylist Haircut + Wash + Blowdry', category: 'Hair', price: 399, selected: true },
      { id: 'p2', name: "L'Oreal Nourishing Hair Spa", category: 'Hair Care', price: 999, selected: true },
      { id: 'p3', name: 'O3+ Radiance Glow Facial', category: 'Skin', price: 1499, selected: true },
      { id: 'p4', name: 'Deluxe Manicure & Pedicure Combo', category: 'Hands & Feet', price: 899, selected: true },
    ],
    chatHistory: [{ sender: 'in', text: 'Hello & Welcome to Glow & Style Unisex Salon! 💇‍♀️✨', time: '10:00 AM' }],
  },
  coaching: {
    typeLabel: 'Coaching Institute',
    bizName: 'Apex Career Coaching Institute',
    upi: 'apexcoaching@paytm',
    timing: '7:00 AM – 7:30 PM (Morning & Evening Batches)',
    payTemplate:
      'Dear Parent / {name} 🙏,\n*{business}* से reminder है कि इस महीने की tuition fee *₹{amount}* due है।\n\nकृपया UPI के माध्यम से fee जमा करें:\n💳 UPI ID: *{upi}*\n\nFee receipt WhatsApp पर भेज दी जाएगी। धन्यवाद! 📚',
    botWelcome:
      'Namaste! 📚 *Apex Career Coaching Institute* में आपका स्वागत है।\n\nInformation के लिए type करें:\n1️⃣ *Catalogue* — Class 9–12 & JEE/NEET batch fees\n2️⃣ *Book* — Free Demo Class / Counselling slot\n3️⃣ *Payment* — Online fee UPI details',
    botBookingReply:
      '🎓 *Free Demo Class & Parent Counselling*\nकल *04:00 PM* और *05:30 PM* पर demo class available है। Student का नाम और class reply करें!',
    messagesSent: 18,
    customers: [
      { id: 'c1', name: 'Aarav Gupta (Parent: Mr. Gupta)', phone: '9811100223', tag: 'Regular', due: 2500, note: 'Class 12th PCM Batch' },
      { id: 'c2', name: 'Diya Tiwari', phone: '9873344556', tag: 'VIP', due: 0, note: 'NEET Foundation Batch - Paid' },
      { id: 'c3', name: 'Kabir Singhania', phone: '9910099887', tag: 'New', due: 1800, note: 'Class 10th Board Booster' },
    ],
    bookings: [
      { id: 'b1', name: 'Kabir Singhania', phone: '9910099887', service: 'Free Maths & Science Demo Class', date: '2026-12-13', time: '04:30 PM', amount: 0, status: 'Confirmed' },
      { id: 'b2', name: 'Aarav Gupta (Parent: Mr. Gupta)', phone: '9811100223', service: 'Parent-Teacher Test Performance Review', date: '2026-12-13', time: '06:00 PM', amount: 0, status: 'Confirmed' },
    ],
    catalogue: [
      { id: 'p1', name: 'Class 10th All-Subjects Board Batch (Monthly)', category: 'Foundation', price: 1800, selected: true },
      { id: 'p2', name: 'Class 12th Physics + Chemistry + Maths', category: 'Senior Sec', price: 2500, selected: true },
      { id: 'p3', name: 'JEE / NEET Weekend Test Series', category: 'Competitive', price: 1200, selected: true },
      { id: 'p4', name: 'Spoken English & Personality Course', category: 'Skill', price: 999, selected: false },
    ],
    chatHistory: [{ sender: 'in', text: 'Namaste! 📚 Apex Career Coaching Institute में आपका स्वागत है।', time: '10:00 AM' }],
  },
};

function cleanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  return digits;
}

export function VyaparWaDemoSite({ onSubmitToBot }: VyaparWaDemoSiteProps) {
  const [presetKey, setPresetKey] = useState<BusinessPreset>('kirana');
  const [profile, setProfile] = useState<BusinessProfile>(PRESETS.kirana);
  const [activeTab, setActiveTab] = useState<VyaparTab>('crm');

  // CRM form
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custTag, setCustTag] = useState<'Regular' | 'VIP' | 'New'>('Regular');
  const [custDue, setCustDue] = useState('0');
  const [custNote, setCustNote] = useState('');
  const [crmSearch, setCrmSearch] = useState('');
  const [crmFilter, setCrmFilter] = useState('ALL');

  // Bookings form
  const [bookCustId, setBookCustId] = useState('');
  const [bookName, setBookName] = useState('');
  const [bookPhone, setBookPhone] = useState('');
  const [bookService, setBookService] = useState('');
  const [bookDate, setBookDate] = useState(() => new Date().toLocaleDateString('en-CA'));
  const [bookTime, setBookTime] = useState('05:30 PM');
  const [bookAmount, setBookAmount] = useState('500');

  // Payments form
  const [payUpi, setPayUpi] = useState(profile.upi);
  const [payTemplate, setPayTemplate] = useState(profile.payTemplate);

  // Catalogue form
  const [catName, setCatName] = useState('');
  const [catPrice, setCatPrice] = useState('');
  const [catCategory, setCatCategory] = useState('Featured');
  const [catTargetPhone, setCatTargetPhone] = useState('');
  const [catPickCustId, setCatPickCustId] = useState('');

  // Bot chat
  const [botInput, setBotInput] = useState('');
  const [botWelcome, setBotWelcome] = useState(profile.botWelcome);
  const [botBookingReply, setBotBookingReply] = useState(profile.botBookingReply);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Settings modal
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [setBizName, setSetBizName] = useState(profile.bizName);
  const [setBizUpi, setSetBizUpi] = useState(profile.upi);
  const [setBizTiming, setSetBizTiming] = useState(profile.timing);

  // WA Modal
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [waModalTitle, setWaModalTitle] = useState('');
  const [waModalRecipient, setWaModalRecipient] = useState('');
  const [waModalPhone, setWaModalPhone] = useState('');
  const [waModalText, setWaModalText] = useState('');

  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    setPayUpi(profile.upi);
    setPayTemplate(profile.payTemplate);
    setBotWelcome(profile.botWelcome);
    setBotBookingReply(profile.botBookingReply);
    setSetBizName(profile.bizName);
    setSetBizUpi(profile.upi);
    setSetBizTiming(profile.timing);
  }, [profile]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [profile.chatHistory]);

  function showToast(msg: string) {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(''), 2200);
  }

  function switchPreset(key: BusinessPreset) {
    setPresetKey(key);
    setProfile(JSON.parse(JSON.stringify(PRESETS[key])));
    showToast(`Switched to ${PRESETS[key].typeLabel} mode!`);
  }

  function resetDemo() {
    setProfile(JSON.parse(JSON.stringify(PRESETS[presetKey])));
    showToast('Demo data restored!');
  }

  const totalDue = useMemo(
    () => profile.customers.reduce((sum, c) => sum + (c.due || 0), 0),
    [profile.customers]
  );
  const dueCustomers = useMemo(
    () => profile.customers.filter((c) => c.due > 0),
    [profile.customers]
  );

  function renderPaymentMessage(c: CrmCustomer): string {
    return profile.payTemplate
      .replace(/\{name\}/g, c.name)
      .replace(/\{amount\}/g, Number(c.due || 0).toLocaleString('en-IN'))
      .replace(/\{upi\}/g, profile.upi)
      .replace(/\{business\}/g, profile.bizName);
  }

  function renderBookingMessage(b: AppointmentBooking): string {
    const amtLine = b.amount > 0 ? `\n💰 Est. Amount: *₹${b.amount.toLocaleString('en-IN')}*` : '';
    return `नमस्ते ${b.name} जी! ✅\nआपकी booking *${profile.bizName}* में *${b.status}* हो गई है।\n\n📋 Service/Order: *${b.service}*\n📅 Date: *${b.date}*\n⏰ Time Slot: *${b.time}*${amtLine}\n\n📍 ${profile.timing}\nधन्यवाद! 🙏`;
  }

  function renderCatalogueMessage(): string {
    const selected = profile.catalogue.filter((i) => i.selected);
    if (selected.length === 0) {
      return `नमस्ते! 🙏 *${profile.bizName}* — (कोई आइटम चयनित नहीं है)`;
    }
    const lines = selected.map(
      (item, idx) => `${idx + 1}. *${item.name}* — ₹${item.price.toLocaleString('en-IN')}`
    );
    return `नमस्ते! 🙏 *${profile.bizName}* — Digital Rate Card / Catalogue:\n\n${lines.join(
      '\n'
    )}\n\n💳 UPI ID: *${profile.upi}*\n⏰ Timing: ${profile.timing}\n\nOrder या appointment के लिए इसी message पर reply करें! 😊`;
  }

  function openWaModal(title: string, recipient: string, phone: string, text: string) {
    setWaModalTitle(title);
    setWaModalRecipient(recipient + (phone ? ` (+91 ${cleanPhone(phone)})` : ''));
    setWaModalPhone(phone);
    setWaModalText(text);
    setWaModalOpen(true);
  }

  function handleAddCustomer(e: FormEvent) {
    e.preventDefault();
    const name = custName.trim();
    const phone = cleanPhone(custPhone);
    if (!name || phone.length < 10) {
      showToast('कृपया सही नाम और 10 अंकों का मोबाइल नंबर भरें।');
      return;
    }
    const newCust: CrmCustomer = {
      id: `c${Date.now()}`,
      name,
      phone,
      tag: custTag,
      due: Number(custDue) || 0,
      note: custNote.trim(),
    };
    setProfile((prev) => ({
      ...prev,
      customers: [newCust, ...prev.customers],
    }));
    setCustName('');
    setCustPhone('');
    setCustDue('0');
    setCustNote('');
    showToast(`Customer ${name} added to CRM!`);
  }

  function handleAddBooking(e: FormEvent) {
    e.preventDefault();
    const name = bookName.trim();
    const phone = cleanPhone(bookPhone);
    const service = bookService.trim();
    if (!name || phone.length < 10 || !service) {
      showToast('कृपया नाम, WhatsApp नंबर और सर्विस विवरण भरें।');
      return;
    }
    const b: AppointmentBooking = {
      id: `b${Date.now()}`,
      name,
      phone,
      service,
      date: bookDate,
      time: bookTime.trim() || '05:30 PM',
      amount: Number(bookAmount) || 0,
      status: 'Confirmed',
    };
    setProfile((prev) => ({
      ...prev,
      bookings: [b, ...prev.bookings],
    }));
    setBookName('');
    setBookPhone('');
    setBookService('');
    showToast(`Booking created for ${name}!`);
    openWaModal('Send Booking Confirmation', b.name, b.phone, renderBookingMessage(b));
  }

  function handleBotSend(textRaw: string) {
    const text = textRaw.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = { sender: 'out', text, time: now };

    const lower = text.toLowerCase();
    let reply = '';
    if (
      lower.includes('cat') ||
      lower.includes('rate') ||
      lower.includes('price') ||
      lower.includes('menu') ||
      lower === '1'
    ) {
      reply = renderCatalogueMessage();
    } else if (
      lower.includes('book') ||
      lower.includes('slot') ||
      lower.includes('appoint') ||
      lower.includes('order') ||
      lower === '2'
    ) {
      reply = profile.botBookingReply;
    } else if (
      lower.includes('pay') ||
      lower.includes('upi') ||
      lower.includes('gpay') ||
      lower.includes('fee') ||
      lower === '3'
    ) {
      reply = `💳 *Online UPI Payment Details*\n\nBusiness: *${profile.bizName}*\nUPI ID: *${profile.upi}*\n\nGPay, PhonePe या Paytm से pay करके screenshot इसी number पर भेज दें। धन्यवाद! 🙏`;
    } else if (
      lower.includes('time') ||
      lower.includes('timing') ||
      lower.includes('open') ||
      lower.includes('address')
    ) {
      reply = `⏰ *${profile.bizName} Timings:*\n${profile.timing}\n\nकिसी भी मदद के लिए *Catalogue*, *Book*, या *Payment* type करें।`;
    } else {
      reply = profile.botWelcome;
    }

    const botMsg: ChatMessage = { sender: 'in', text: reply, time: now };
    setProfile((prev) => ({
      ...prev,
      messagesSent: prev.messagesSent + 1,
      chatHistory: [...prev.chatHistory, userMsg, botMsg],
    }));
  }

  return (
    <div className="bg-[#f0f2f5] text-[#111b21] font-sans antialiased min-h-screen">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#111b21] px-4 py-2.5 text-xs font-bold text-white shadow-xl border-l-4 border-[#25d366]">
          {toastMsg}
        </div>
      )}

      {/* Top Banner / Brand Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-[#075e54] to-[#128c7e] px-4 py-3.5 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#25d366] text-[#075e54] font-black shadow">
              WA
            </div>
            <div>
              <h1 className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
                VyaparWA <span className="rounded-full border border-emerald-400/50 bg-emerald-500/20 px-2 py-0.5 text-[10px] uppercase text-emerald-100">Auto-CRM</span>
              </h1>
              <p className="text-[11px] text-white/90">
                WhatsApp Appointment, Payment Reminder &amp; Digital Catalogue Suite
              </p>
            </div>
          </div>

          {/* Business Preset Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-black/20 p-1">
            {(['kirana', 'clinic', 'salon', 'coaching'] as BusinessPreset[]).map((key) => {
              const isActive = presetKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => switchPreset(key)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                    isActive
                      ? 'bg-white text-[#075e54] shadow-sm'
                      : 'text-white/90 hover:bg-white/15'
                  }`}
                >
                  {PRESETS[key].typeLabel}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        {/* Business Info Strip */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-bold text-[#075e54]">
              {profile.typeLabel}
            </span>
            <strong className="text-sm">{profile.bizName}</strong>
            <span className="text-slate-500">
              UPI: <strong className="text-[#075e54]">{profile.upi}</strong>
            </span>
            <span className="text-slate-500">
              Timing: <strong>{profile.timing}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Edit Store / UPI
            </button>
            <button
              type="button"
              onClick={resetDemo}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Reset Demo Data
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-5 flex gap-2 overflow-x-auto border-b-2 border-slate-200 pb-1.5">
          {[
            { id: 'crm', label: 'Dashboard & CRM', count: profile.customers.length, icon: Users },
            { id: 'bookings', label: 'Appointments & Orders', count: profile.bookings.length, icon: CalendarDays },
            { id: 'payments', label: 'Payment Reminders (UPI)', count: dueCustomers.length, icon: DollarSign },
            { id: 'catalogue', label: 'Digital Catalogue', count: profile.catalogue.length, icon: ShoppingBag },
            { id: 'bot', label: 'Auto-Reply Bot Simulator', count: null, icon: Bot },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as VyaparTab)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors ${
                  isActive
                    ? 'border-[#075e54] bg-[#075e54] text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#128c7e] hover:text-[#075e54]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] tabular-nums ${
                      isActive ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: CRM & DASHBOARD */}
        {activeTab === 'crm' && (
          <div>
            {/* KPI Cards */}
            <div className="mb-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Total CRM Customers', val: profile.customers.length, icon: Users, color: 'text-sky-600 bg-sky-50' },
                { label: 'Pending Udhaar / Dues', val: `₹${totalDue.toLocaleString('en-IN')}`, icon: DollarSign, color: 'text-rose-600 bg-rose-50' },
                { label: 'Active Bookings / Orders', val: profile.bookings.length, icon: CalendarDays, color: 'text-emerald-600 bg-emerald-50' },
                { label: 'WhatsApp Messages Sent', val: profile.messagesSent, icon: Send, color: 'text-amber-600 bg-amber-50' },
              ].map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <div key={kpi.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                        {kpi.label}
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                        {kpi.val}
                      </p>
                    </div>
                    <div className={`grid h-11 w-11 place-items-center rounded-xl ${kpi.color}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Add Customer Form */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-4 shadow-2xs">
                <h3 className="font-display text-base font-bold text-slate-900 border-b border-slate-200 pb-2.5 mb-3">
                  + Add Customer to CRM
                </h3>
                <form onSubmit={handleAddCustomer} className="space-y-3 text-xs">
                  <div>
                    <label className="mb-1 block font-bold text-slate-700">Customer Name *</label>
                    <input
                      type="text"
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                      placeholder="e.g. Rajesh Verma"
                      required
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-slate-700">WhatsApp Number (+91) *</label>
                    <input
                      type="tel"
                      maxLength={10}
                      value={custPhone}
                      onChange={(e) => setCustPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      required
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block font-bold text-slate-700">Customer Tag</label>
                      <select
                        value={custTag}
                        onChange={(e) => setCustTag(e.target.value as any)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 focus:border-[#128c7e] focus:outline-none"
                      >
                        <option value="Regular">Regular</option>
                        <option value="VIP">VIP</option>
                        <option value="New">New</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block font-bold text-slate-700">Pending Due (₹)</label>
                      <input
                        type="number"
                        min={0}
                        value={custDue}
                        onChange={(e) => setCustDue(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 tabular-nums focus:border-[#128c7e] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-slate-700">Notes / Preference</label>
                    <input
                      type="text"
                      value={custNote}
                      onChange={(e) => setCustNote(e.target.value)}
                      placeholder="e.g. Monthly grocery / Evening slot"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#075e54] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#128c7e]"
                  >
                    Save Customer
                  </button>
                </form>
              </div>

              {/* Customer Directory */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-8 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 mb-3">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Customer Directory &amp; Quick WhatsApp Actions
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="search"
                        value={crmSearch}
                        onChange={(e) => setCrmSearch(e.target.value)}
                        placeholder="Search name/phone..."
                        className="rounded-lg border border-slate-300 py-1.5 pr-3 pl-8 text-xs focus:border-[#128c7e] focus:outline-none"
                      />
                    </div>
                    <select
                      value={crmFilter}
                      onChange={(e) => setCrmFilter(e.target.value)}
                      className="rounded-lg border border-slate-300 bg-white py-1.5 px-2.5 text-xs focus:border-[#128c7e] focus:outline-none"
                    >
                      <option value="ALL">All Contacts</option>
                      <option value="DUE">Pending Due (₹)</option>
                      <option value="VIP">VIP Only</option>
                      <option value="Regular">Regular</option>
                      <option value="New">New</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {profile.customers
                    .filter((c) => {
                      const q = crmSearch.trim().toLowerCase();
                      const matchQ =
                        !q ||
                        c.name.toLowerCase().includes(q) ||
                        c.phone.includes(q) ||
                        (c.note && c.note.toLowerCase().includes(q));
                      if (!matchQ) return false;
                      if (crmFilter === 'DUE') return c.due > 0;
                      if (crmFilter !== 'ALL') return c.tag === crmFilter;
                      return true;
                    })
                    .map((c) => {
                      const tagClass =
                        c.tag === 'VIP'
                          ? 'bg-amber-100 text-amber-900'
                          : c.tag === 'New'
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-sky-100 text-sky-900';
                      const greeting = `नमस्ते ${c.name} जी! 🙏 *${profile.bizName}* की तरफ से स्वागत है। बताएं आज हम आपकी क्या सेवा कर सकते हैं?`;
                      const waHref = buildWhatsAppUrl(greeting, c.phone);

                      return (
                        <div
                          key={c.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-2xs hover:border-[#128c7e]"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <strong className="text-slate-900">{c.name}</strong>
                              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${tagClass}`}>
                                {c.tag}
                              </span>
                              {c.due > 0 ? (
                                <span className="rounded bg-rose-50 px-2 py-0.5 font-bold text-rose-700 tabular-nums">
                                  Due: ₹{c.due.toLocaleString('en-IN')}
                                </span>
                              ) : (
                                <span className="rounded bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">
                                  ✓ All Paid
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-[11px] text-slate-500">
                              📱 +91 {cleanPhone(c.phone)} {c.note ? `• ${c.note}` : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => {
                                setProfile((prev) => ({
                                  ...prev,
                                  messagesSent: prev.messagesSent + 1,
                                }));
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#25d366] px-3 py-1.5 font-bold text-[#063b33] hover:bg-[#1ebe5d]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>Send WA</span>
                            </a>
                            {c.due > 0 && (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    openWaModal('Payment Reminder Preview', c.name, c.phone, renderPaymentMessage(c))
                                  }
                                  className="rounded-lg bg-amber-100 px-3 py-1.5 font-bold text-amber-900 hover:bg-amber-200"
                                >
                                  Pay Reminder
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setProfile((prev) => ({
                                      ...prev,
                                      customers: prev.customers.map((item) =>
                                        item.id === c.id ? { ...item, due: 0 } : item
                                      ),
                                    }));
                                    showToast(`Payment settled for ${c.name}`);
                                  }}
                                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-700 hover:bg-slate-50"
                                >
                                  Mark Paid
                                </button>
                              </>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setProfile((prev) => ({
                                  ...prev,
                                  customers: prev.customers.filter((item) => item.id !== c.id),
                                }));
                                showToast('Customer removed.');
                              }}
                              aria-label={`Delete ${c.name}`}
                              className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: APPOINTMENTS & ORDERS */}
        {activeTab === 'bookings' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-4 shadow-2xs">
              <h3 className="font-display text-base font-bold text-slate-900 border-b border-slate-200 pb-2.5 mb-3">
                + Schedule Appointment / Order
              </h3>
              <form onSubmit={handleAddBooking} className="space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Quick Fill from CRM</label>
                  <select
                    value={bookCustId}
                    onChange={(e) => {
                      const id = e.target.value;
                      setBookCustId(id);
                      const found = profile.customers.find((c) => c.id === id);
                      if (found) {
                        setBookName(found.name);
                        setBookPhone(cleanPhone(found.phone));
                      }
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 focus:border-[#128c7e] focus:outline-none"
                  >
                    <option value="">-- Pick Customer --</option>
                    {profile.customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} (+91 {cleanPhone(c.phone)})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block font-bold text-slate-700">Customer Name *</label>
                    <input
                      type="text"
                      value={bookName}
                      onChange={(e) => setBookName(e.target.value)}
                      placeholder="Name"
                      required
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-slate-700">WhatsApp (+91) *</label>
                    <input
                      type="tel"
                      maxLength={10}
                      value={bookPhone}
                      onChange={(e) => setBookPhone(e.target.value)}
                      placeholder="10 digits"
                      required
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Service / Order Details *</label>
                  <input
                    type="text"
                    value={bookService}
                    onChange={(e) => setBookService(e.target.value)}
                    placeholder="e.g. Monthly Ration / Dental Checkup"
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block font-bold text-slate-700">Date *</label>
                    <input
                      type="date"
                      value={bookDate}
                      onChange={(e) => setBookDate(e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-slate-700">Time Slot *</label>
                    <input
                      type="text"
                      value={bookTime}
                      onChange={(e) => setBookTime(e.target.value)}
                      placeholder="05:30 PM"
                      required
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Estimated Amount (₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={bookAmount}
                    onChange={(e) => setBookAmount(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 tabular-nums focus:border-[#128c7e] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#075e54] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#128c7e]"
                >
                  Create Booking &amp; Queue Alert
                </button>
              </form>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-8 shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Live Booking &amp; Order Queue
                </h3>
                <span className="text-[11px] text-slate-500">1-click WhatsApp confirmation receipt</span>
              </div>

              <div className="space-y-2.5">
                {profile.bookings.length > 0 ? (
                  profile.bookings.map((b) => {
                    const stClass =
                      b.status === 'Completed'
                        ? 'bg-slate-200 text-slate-800'
                        : b.status === 'Cancelled'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-emerald-100 text-emerald-800';
                    const msg = renderBookingMessage(b);
                    const waHref = buildWhatsAppUrl(msg, b.phone);

                    return (
                      <div
                        key={b.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-2xs"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <strong className="text-slate-900">{b.name}</strong>
                            <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${stClass}`}>
                              {b.status}
                            </span>
                          </div>
                          <p className="mt-1 font-bold text-slate-800">📋 {b.service}</p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            📅 {b.date} at ⏰ {b.time} • 📱 +91 {cleanPhone(b.phone)} {b.amount > 0 ? `• ₹${b.amount.toLocaleString('en-IN')}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                              setProfile((prev) => ({
                                ...prev,
                                messagesSent: prev.messagesSent + 1,
                              }));
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#25d366] px-3 py-1.5 font-bold text-[#063b33] hover:bg-[#1ebe5d]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WA Confirm</span>
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              navigator.clipboard.writeText(msg).then(() => showToast('Booking confirmation copied!'))
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-700 hover:bg-slate-50"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const order: ('Confirmed' | 'Completed' | 'Cancelled')[] = [
                                'Confirmed',
                                'Completed',
                                'Cancelled',
                              ];
                              const nextIdx = (order.indexOf(b.status) + 1) % order.length;
                              setProfile((prev) => ({
                                ...prev,
                                bookings: prev.bookings.map((item) =>
                                  item.id === b.id ? { ...item, status: order[nextIdx] } : item
                                ),
                              }));
                              showToast('Status updated.');
                            }}
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-700 hover:bg-slate-50"
                          >
                            Status ↻
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setProfile((prev) => ({
                                ...prev,
                                bookings: prev.bookings.filter((item) => item.id !== b.id),
                              }))
                            }
                            aria-label="Delete booking"
                            className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="py-8 text-center text-xs text-slate-500">
                    No appointments or orders scheduled yet.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PAYMENT REMINDERS */}
        {activeTab === 'payments' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-5 shadow-2xs">
              <h3 className="font-display text-base font-bold text-slate-900 border-b border-slate-200 pb-2.5 mb-3">
                UPI Reminder Template
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Business UPI ID (GPay / PhonePe / Paytm)</label>
                  <input
                    type="text"
                    value={payUpi}
                    onChange={(e) => setPayUpi(e.target.value)}
                    placeholder="yourshop@upi"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Message Template (Hinglish / English)</label>
                  <textarea
                    rows={6}
                    value={payTemplate}
                    onChange={(e) => setPayTemplate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                  />
                  <p className="mt-1 text-[11px] text-slate-500">
                    Variables: <code>{'{name}'}</code>, <code>{'{amount}'}</code>, <code>{'{upi}'}</code>, <code>{'{business}'}</code>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setProfile((prev) => ({
                      ...prev,
                      upi: payUpi.trim() || prev.upi,
                      payTemplate: payTemplate.trim() || prev.payTemplate,
                    }));
                    showToast('UPI ID & Reminder template saved!');
                  }}
                  className="w-full rounded-xl bg-[#075e54] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#128c7e]"
                >
                  Save UPI &amp; Template
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-7 shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Pending Udhaar / Fee Recovery List
                </h3>
                <span className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-extrabold text-rose-700 tabular-nums">
                  Total Due: ₹{totalDue.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="space-y-3">
                {dueCustomers.length > 0 ? (
                  dueCustomers.map((c) => {
                    const msg = renderPaymentMessage(c);
                    const waHref = buildWhatsAppUrl(msg, c.phone);

                    return (
                      <div
                        key={c.id}
                        className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-2xs space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <strong className="text-slate-900">{c.name}</strong>
                            <span className="ml-2 rounded bg-rose-50 px-2 py-0.5 font-bold text-rose-700 tabular-nums">
                              ₹{c.due.toLocaleString('en-IN')} Pending
                            </span>
                            <p className="mt-0.5 text-[11px] text-slate-500">
                              📱 +91 {cleanPhone(c.phone)} {c.note ? `• ${c.note}` : ''}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => {
                                setProfile((prev) => ({
                                  ...prev,
                                  messagesSent: prev.messagesSent + 1,
                                }));
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#25d366] px-3 py-1.5 font-bold text-[#063b33] hover:bg-[#1ebe5d]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>Send WA</span>
                            </a>
                            <button
                              type="button"
                              onClick={() =>
                                navigator.clipboard.writeText(msg).then(() => showToast('Payment reminder copied!'))
                              }
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-700 hover:bg-slate-50"
                            >
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setProfile((prev) => ({
                                  ...prev,
                                  customers: prev.customers.map((item) =>
                                    item.id === c.id ? { ...item, due: 0 } : item
                                  ),
                                }));
                                showToast(`Marked ₹0 Settled for ${c.name}`);
                              }}
                              className="rounded-lg bg-[#075e54] px-3 py-1.5 font-bold text-white hover:bg-[#128c7e]"
                            >
                              ✓ Mark Settled
                            </button>
                          </div>
                        </div>

                        <div className="rounded-lg border border-slate-200 bg-[#efeae2] p-2.5 text-[11px] leading-relaxed text-slate-800 whitespace-pre-wrap">
                          {msg}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="py-8 text-center text-xs text-emerald-700 font-semibold">
                    🎉 सभी कस्टमर्स का पेमेंट क्लियर है! कोई पेंडिंग बकाया नहीं है।
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DIGITAL CATALOGUE */}
        {activeTab === 'catalogue' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-6 shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Catalogue / Rate List Items
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    const allSelected = profile.catalogue.every((i) => i.selected);
                    setProfile((prev) => ({
                      ...prev,
                      catalogue: prev.catalogue.map((item) => ({
                        ...item,
                        selected: !allSelected,
                      })),
                    }));
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Toggle Select All
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const name = catName.trim();
                  const price = Number(catPrice);
                  if (!name || isNaN(price) || price <= 0) {
                    showToast('कृपया सही आइटम का नाम और कीमत भरें।');
                    return;
                  }
                  const newItem: CatalogueItem = {
                    id: `p${Date.now()}`,
                    name,
                    category: catCategory.trim() || 'Featured',
                    price,
                    selected: true,
                  };
                  setProfile((prev) => ({
                    ...prev,
                    catalogue: [...prev.catalogue, newItem],
                  }));
                  setCatName('');
                  setCatPrice('');
                  showToast(`Added ${name} to catalogue!`);
                }}
                className="mb-3 rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 text-xs"
              >
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="Item / Service Name *"
                    required
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                  />
                  <input
                    type="number"
                    min={1}
                    value={catPrice}
                    onChange={(e) => setCatPrice(e.target.value)}
                    placeholder="Price (₹) *"
                    required
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 tabular-nums focus:border-[#128c7e] focus:outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={catCategory}
                    onChange={(e) => setCatCategory(e.target.value)}
                    placeholder="Category (e.g. Staples)"
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#075e54] px-4 py-2 font-bold text-white hover:bg-[#128c7e]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Item</span>
                  </button>
                </div>
              </form>

              <div className="space-y-2">
                {profile.catalogue.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-xs transition-colors ${
                      item.selected ? 'border-[#128c7e] bg-emerald-50/40' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={item.selected}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setProfile((prev) => ({
                            ...prev,
                            catalogue: prev.catalogue.map((i) =>
                              i.id === item.id ? { ...i, selected: checked } : i
                            ),
                          }));
                        }}
                        className="h-4 w-4 accent-[#075e54] cursor-pointer"
                      />
                      <div>
                        <p className="font-bold text-slate-900">{item.name}</p>
                        <p className="text-[11px] text-slate-500">{item.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <strong className="text-[#075e54] tabular-nums">
                        ₹{item.price.toLocaleString('en-IN')}
                      </strong>
                      <button
                        type="button"
                        onClick={() =>
                          setProfile((prev) => ({
                            ...prev,
                            catalogue: prev.catalogue.filter((i) => i.id !== item.id),
                          }))
                        }
                        aria-label={`Delete ${item.name}`}
                        className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-6 shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  WhatsApp Catalogue Message Preview
                </h3>
                <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-[#075e54]">
                  {profile.catalogue.filter((i) => i.selected).length} items selected
                </span>
              </div>

              <div className="rounded-xl border border-[#d5cfc5] bg-[#efeae2] p-3.5 text-xs leading-relaxed text-slate-800 whitespace-pre-wrap">
                {renderCatalogueMessage()}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Pick CRM Customer</label>
                  <select
                    value={catPickCustId}
                    onChange={(e) => {
                      const id = e.target.value;
                      setCatPickCustId(id);
                      const found = profile.customers.find((c) => c.id === id);
                      if (found) setCatTargetPhone(cleanPhone(found.phone));
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 focus:border-[#128c7e] focus:outline-none"
                  >
                    <option value="">-- Select Customer --</option>
                    {profile.customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} (+91 {cleanPhone(c.phone)})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Or Enter +91 Number</label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={catTargetPhone}
                    onChange={(e) => setCatTargetPhone(e.target.value)}
                    placeholder="9876543210"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <a
                  href={buildWhatsAppUrl(renderCatalogueMessage(), catTargetPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setProfile((prev) => ({
                      ...prev,
                      messagesSent: prev.messagesSent + 1,
                    }));
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25d366] py-3 text-xs font-bold text-[#063b33] hover:bg-[#1ebe5d]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Catalogue on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard.writeText(renderCatalogueMessage()).then(() => showToast('Catalogue text copied!'))
                  }
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: BOT SIMULATOR */}
        {activeTab === 'bot' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-6 shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Live Customer Chat Simulator
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setProfile((prev) => ({
                      ...prev,
                      chatHistory: [{ sender: 'in', text: prev.botWelcome, time: 'Now' }],
                    }))
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Clear Chat
                </button>
              </div>

              {/* Mobile Phone Chat Frame */}
              <div className="mx-auto flex h-[480px] max-w-sm flex-col overflow-hidden rounded-[28px] border-8 border-slate-800 bg-[#efeae2] shadow-xl">
                <div className="flex items-center gap-2 bg-[#075e54] px-3.5 py-3 text-white">
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-[#25d366] text-xs font-extrabold text-[#075e54]">
                    {profile.bizName.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-bold">{profile.bizName}</p>
                    <p className="text-[10px] text-emerald-200">● Automated Assistant Online</p>
                  </div>
                </div>

                <div ref={chatScrollRef} className="flex-1 space-y-2.5 overflow-y-auto p-3 text-xs">
                  {profile.chatHistory.map((m, idx) => {
                    const isOut = m.sender === 'out';
                    return (
                      <div key={idx} className={`flex ${isOut ? 'justify-end' : 'justify-start'}`}>
                        <div
                          className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed shadow-xs ${
                            isOut ? 'rounded-tr-none bg-[#dcf8c6] text-slate-900' : 'rounded-tl-none bg-white text-slate-900'
                          }`}
                        >
                          <p className="whitespace-pre-line">{m.text}</p>
                          <span className="mt-1 block text-right text-[10px] text-slate-500 tabular-nums">
                            {m.time}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex gap-1 bg-[#e5dfd5] px-2.5 py-2 overflow-x-auto">
                  {['Hi', 'Catalogue', 'Book', 'Payment', 'Timing'].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleBotSend(chip)}
                      className="shrink-0 rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-[#075e54] hover:bg-[#075e54] hover:text-white"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleBotSend(botInput);
                    setBotInput('');
                  }}
                  className="flex gap-1.5 border-t border-slate-300 bg-[#f0f2f5] p-2"
                >
                  <input
                    type="text"
                    value={botInput}
                    onChange={(e) => setBotInput(e.target.value)}
                    placeholder="Type Hi, Catalogue, Book..."
                    className="flex-1 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs focus:border-[#128c7e] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send chat message"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#25d366] text-[#063b33] hover:bg-[#1ebe5d]"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-6 shadow-2xs">
              <h3 className="font-display text-base font-bold text-slate-900 border-b border-slate-200 pb-2.5 mb-3">
                Auto-Reply Bot Rules &amp; Welcome Message
              </h3>
              <p className="mb-3 text-xs text-slate-600">
                Customize how your WhatsApp bot greets customers automatically. Keywords like <strong>Catalogue</strong>, <strong>Book</strong>, and <strong>Payment</strong> dynamically pull your live rate card, slots, and UPI ID!
              </p>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Default Welcome / Menu Reply (&quot;Hi&quot; / &quot;Hello&quot;)</label>
                  <textarea
                    rows={5}
                    value={botWelcome}
                    onChange={(e) => setBotWelcome(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Slot / Order Booking Auto-Response (&quot;Book&quot;)</label>
                  <textarea
                    rows={4}
                    value={botBookingReply}
                    onChange={(e) => setBotBookingReply(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setProfile((prev) => ({
                      ...prev,
                      botWelcome: botWelcome.trim() || prev.botWelcome,
                      botBookingReply: botBookingReply.trim() || prev.botBookingReply,
                    }));
                    showToast('Auto-reply bot rules saved!');
                  }}
                  className="w-full rounded-xl bg-[#075e54] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#128c7e]"
                >
                  Save Auto-Reply Rules
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSettingsOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                Edit Business Profile &amp; UPI
              </h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close settings"
                className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-700"
              >
                ✕
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setProfile((prev) => ({
                  ...prev,
                  bizName: setBizName.trim() || prev.bizName,
                  upi: setBizUpi.trim() || prev.upi,
                  timing: setBizTiming.trim() || prev.timing,
                }));
                setSettingsOpen(false);
                showToast('Store & UPI profile updated!');
              }}
              className="mt-3 space-y-3 text-xs"
            >
              <div>
                <label className="mb-1 block font-bold text-slate-700">Business / Shop Name *</label>
                <input
                  type="text"
                  value={setBizName}
                  onChange={(e) => setSetBizName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Merchant UPI ID *</label>
                <input
                  type="text"
                  value={setBizUpi}
                  onChange={(e) => setSetBizUpi(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Working Hours / Address</label>
                <input
                  type="text"
                  value={setBizTiming}
                  onChange={(e) => setSetBizTiming(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-[#128c7e] focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-bold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#075e54] px-4 py-2 font-bold text-white hover:bg-[#128c7e]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* WhatsApp Modal Preview */}
      {waModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setWaModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                {waModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setWaModalOpen(false)}
                aria-label="Close modal"
                className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-700"
              >
                ✕
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-600">
              Recipient: <strong className="text-slate-900">{waModalRecipient}</strong>
            </p>
            <div className="mt-2 rounded-xl border border-[#d5cfc5] bg-[#efeae2] p-3.5 text-xs leading-relaxed text-slate-800 whitespace-pre-wrap">
              {waModalText}
            </div>
            <div className="mt-4 flex gap-2">
              <a
                href={buildWhatsAppUrl(waModalText, waModalPhone)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setProfile((prev) => ({
                    ...prev,
                    messagesSent: prev.messagesSent + 1,
                  }));
                  setWaModalOpen(false);
                }}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25d366] py-3 text-xs font-bold text-[#063b33] hover:bg-[#1ebe5d]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Open WhatsApp App / Web</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  navigator.clipboard.writeText(waModalText).then(() => showToast('Message copied!'))
                }
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <Copy className="h-4 w-4" />
                <span>Copy</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
