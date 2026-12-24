import { FormEvent, lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCheck,
  Columns2,
  Copy,
  Maximize2,
  Monitor,
  Plus,
  RotateCcw,
  Send,
  Smartphone,
  X,
} from 'lucide-react';
import {
  BusinessDemo,
  buildWhatsAppUrl,
  generateDemoBotReply,
  getDemoQuickReplies,
  getDemoWebsiteUrl,
} from '../data/demos';
import { DemoPageId, DemoPageNav, DemoSubPageView } from './DemoPagesShell';

const WeekendKitchenDemoSite = lazy(() => import('./WeekendKitchenDemoSite').then((m) => ({ default: m.WeekendKitchenDemoSite })));
const PrakashMartDemoSite = lazy(() => import('./PrakashMartDemoSite').then((m) => ({ default: m.PrakashMartDemoSite })));
const XYZBasketDemoSite = lazy(() => import('./XYZBasketDemoSite').then((m) => ({ default: m.XYZBasketDemoSite })));
const VegetableHubDemoSite = lazy(() => import('./VegetableHubDemoSite').then((m) => ({ default: m.VegetableHubDemoSite })));
const TiwariTiffinDemoSite = lazy(() => import('./TiwariTiffinDemoSite').then((m) => ({ default: m.TiwariTiffinDemoSite })));
const ShivayHeritageDemoSite = lazy(() => import('./ShivayHeritageDemoSite').then((m) => ({ default: m.ShivayHeritageDemoSite })));
const FoodCostaDemoSite = lazy(() => import('./FoodCostaDemoSite').then((m) => ({ default: m.FoodCostaDemoSite })));
const RajendraSareeDemoSite = lazy(() => import('./RajendraSareeDemoSite').then((m) => ({ default: m.RajendraSareeDemoSite })));
const AanchalBoutiqueDemoSite = lazy(() => import('./AanchalBoutiqueDemoSite').then((m) => ({ default: m.AanchalBoutiqueDemoSite })));
const NewLookFashionDemoSite = lazy(() => import('./NewLookFashionDemoSite').then((m) => ({ default: m.NewLookFashionDemoSite })));
const DikshaClassesDemoSite = lazy(() => import('./DikshaClassesDemoSite').then((m) => ({ default: m.DikshaClassesDemoSite })));
const DishaEducationDemoSite = lazy(() => import('./DishaEducationDemoSite').then((m) => ({ default: m.DishaEducationDemoSite })));
const BhuvikaInstituteDemoSite = lazy(() => import('./BhuvikaInstituteDemoSite').then((m) => ({ default: m.BhuvikaInstituteDemoSite })));
const NalandaIasDemoSite = lazy(() => import('./NalandaIasDemoSite').then((m) => ({ default: m.NalandaIasDemoSite })));
const CivilsClubDemoSite = lazy(() => import('./CivilsClubDemoSite').then((m) => ({ default: m.CivilsClubDemoSite })));
const VyaparWaDemoSite = lazy(() => import('./VyaparWaDemoSite').then((m) => ({ default: m.VyaparWaDemoSite })));
const SmileCareDemoSite = lazy(() => import('./SmileCareDemoSite').then((m) => ({ default: m.SmileCareDemoSite })));
const PartyPilotDemoSite = lazy(() => import('./PartyPilotDemoSite').then((m) => ({ default: m.PartyPilotDemoSite })));
const DevidassBakerySuiteDemoSite = lazy(() => import('./DevidassBakerySuiteDemoSite').then((m) => ({ default: m.DevidassBakerySuiteDemoSite })));
const DevidassBakeryAgentDemoSite = lazy(() => import('./DevidassBakeryAgentDemoSite').then((m) => ({ default: m.DevidassBakeryAgentDemoSite })));
const HerculisGymDemoSite = lazy(() => import('./HerculisGymDemoSite').then((m) => ({ default: m.HerculisGymDemoSite })));
const DevidassConfectioneryDemoSite = lazy(() => import('./DevidassConfectioneryDemoSite').then((m) => ({ default: m.DevidassConfectioneryDemoSite })));
const PrimeHospitalDemoSite = lazy(() => import('./PrimeHospitalDemoSite').then((m) => ({ default: m.PrimeHospitalDemoSite })));
const GlamourSalonDemoSite = lazy(() => import('./GlamourSalonDemoSite').then((m) => ({ default: m.GlamourSalonDemoSite })));
const DevidassBotDemoSite = lazy(() => import('./DevidassBotDemoSite').then((m) => ({ default: m.DevidassBotDemoSite })));
const ParivarVaultDemoSite = lazy(() => import('./ParivarVaultDemoSite').then((m) => ({ default: m.ParivarVaultDemoSite })));
const CrumbFlowDemoSite = lazy(() => import('./CrumbFlowDemoSite').then((m) => ({ default: m.CrumbFlowDemoSite })));
const ChromaPadDemoSite = lazy(() => import('./ChromaPadDemoSite').then((m) => ({ default: m.ChromaPadDemoSite })));
const BusinessCardMakerDemoSite = lazy(() => import('./BusinessCardMakerDemoSite').then((m) => ({ default: m.BusinessCardMakerDemoSite })));
const MadaanMedicoseDemoSite = lazy(() => import('./MadaanMedicoseDemoSite').then((m) => ({ default: m.MadaanMedicoseDemoSite })));
const NewManishMobileDemoSite = lazy(() => import('./NewManishMobileDemoSite').then((m) => ({ default: m.NewManishMobileDemoSite })));
const RealEstateDemoSite = lazy(() => import('./RealEstateDemoSite').then((m) => ({ default: m.RealEstateDemoSite })));
const HomeServiceDemoSite = lazy(() => import('./HomeServiceDemoSite').then((m) => ({ default: m.HomeServiceDemoSite })));
const YashClothHouseDemoSite = lazy(() => import('./YashClothHouseDemoSite').then((m) => ({ default: m.YashClothHouseDemoSite })));
const AngelSalonDemoSite = lazy(() => import('./AngelSalonDemoSite').then((m) => ({ default: m.AngelSalonDemoSite })));

export type ModalPanelView = 'web' | 'whatsapp';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

interface DemoPreviewModalProps {
  demo: BusinessDemo | null;
  initialPanel?: ModalPanelView;
  onClose: () => void;
  onRequestSolution: (demoName: string) => void;
}

function getCurrentTimeLabel(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function DemoPreviewModal({
  demo,
  initialPanel = 'web',
  onClose,
  onRequestSolution,
}: DemoPreviewModalProps) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [mobilePanel, setMobilePanel] = useState<ModalPanelView>(initialPanel);
  const [fullSiteView, setFullSiteView] = useState(false);
  const [activeDemoPage, setActiveDemoPage] = useState<DemoPageId>('home');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [customPrefilledMsg, setCustomPrefilledMsg] = useState('');
  const [previewImgError, setPreviewImgError] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<number | null>(null);

  const quickReplies = useMemo(() => (demo ? getDemoQuickReplies(demo) : []), [demo]);

  useEffect(() => {
    setSelectedItems([]);
    setCustomPrefilledMsg('');
    setViewportMode('desktop');
    setFullSiteView(false);
    setActiveDemoPage('home');
    setPreviewImgError(false);
    setCopiedMsg(false);
    setChatInput('');
    setMobilePanel(initialPanel);

    if (demo) {
      setMessages([
        {
          id: `welcome-${demo.id}`,
          sender: 'bot',
          text: `नमस्ते! ${demo.business} (${demo.location}) के ऑटोमेटेड WhatsApp असिस्टेंट में आपका स्वागत है।\n\n"${demo.whatsappAutoReply}"\n\nनीचे दिए गए बटन दबाकर या अपना सवाल लिखकर लाइव बॉट टेस्ट करें:`,
          time: getCurrentTimeLabel(),
        },
      ]);
    } else {
      setMessages([]);
    }

    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, [demo, initialPanel]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (!demo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [demo, onClose]);

  if (!demo) return null;

  function toggleItem(title: string) {
    setSelectedItems((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  }

  const enquiryMessage = customPrefilledMsg
    ? customPrefilledMsg
    : selectedItems.length > 0
      ? `नमस्ते ${demo.business}! मैंने आपकी डेमो वेबसाइट देखी और मुझे इन आइटम्स में रुचि है: ${selectedItems.join(', ')}। कृपया रेट और बुकिंग डिटेल्स भेजें।`
      : `नमस्ते ${demo.business}! मैंने आपकी ${demo.name} डेमो वेबसाइट देखी। कृपया आगे की जानकारी भेजें।`;

  const realWhatsAppInquiry = customPrefilledMsg
    ? customPrefilledMsg
    : selectedItems.length > 0
      ? `Hello Shivay Growth Studio! I tested the ${demo.name} (${demo.business}) demo with items: ${selectedItems.join(', ')}. Please share details for my business.`
      : `Hello Shivay Growth Studio! I am interested in the ${demo.name} (${demo.business}) digital solution. Please share details.`;

  function appendBotExchange(userText: string, customBotReply?: string) {
    if (!demo) return;
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random()}`,
      sender: 'user',
      text: userText,
      time: getCurrentTimeLabel(),
    };
    setMessages((prev) => [...prev, userMsg]);

    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }

    replyTimerRef.current = window.setTimeout(() => {
      const replyText = customBotReply ?? generateDemoBotReply(demo, userText);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}-${Math.random()}`,
        sender: 'bot',
        text: replyText,
        time: getCurrentTimeLabel(),
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 320);
  }

  function handleResetChat() {
    if (!demo) return;
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }
    setMessages([
      {
        id: `reset-${Date.now()}`,
        sender: 'bot',
        text: `चैट रीसेट हो गई है। नमस्ते! ${demo.business} में आपका स्वागत है — पूछिए आप क्या जानना चाहते हैं?`,
        time: getCurrentTimeLabel(),
      },
    ]);
  }

  function handleChatSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatInput('');
    appendBotExchange(trimmed);
  }

  async function handleCopyPrefilled() {
    try {
      await navigator.clipboard.writeText(enquiryMessage);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  function handleTestPrefilledInBot() {
    setMobilePanel('whatsapp');
    appendBotExchange(
      enquiryMessage,
      `धन्यवाद! हमें वेबसाइट से आपका मैसेज मिल गया है। ${
        selectedItems.length > 0
          ? `चयनित आइटम्स (${selectedItems.join(', ')}) उपलब्ध हैं।`
          : `${demo?.business} की टीम तुरंत आपसे संपर्क करेगी।`
      } कन्फर्म करने के लिए कृपया अपना नाम और समय बताएं।`
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 backdrop-blur-sm sm:p-5"
    >
      <div className="flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#e6d8bd] bg-white shadow-2xl dark:border-white/15 dark:bg-[#0d1426]">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#e6d8bd] bg-[#35100f] px-4 py-3.5 text-white sm:px-6 dark:border-white/10 dark:bg-[#090f1d]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#f5dfb1] tabular-nums dark:text-sky-400">
              Interactive Demo {String(demo.id).padStart(2, '0')} · {demo.categoryLabel} · Website + WhatsApp Bot
            </p>
            <h2
              id="demo-modal-title"
              className="mt-0.5 truncate font-display text-lg font-bold text-white sm:text-xl"
            >
              {demo.name} — {demo.business}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Full Site vs Split View Toggle (Desktop) */}
            <button
              type="button"
              onClick={() => setFullSiteView((prev) => !prev)}
              className="hidden lg:inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              {fullSiteView ? (
                <>
                  <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Split + Bot View</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Full Site View</span>
                </>
              )}
            </button>

            {/* Desktop / Mobile Preview Toggle */}
            <div
              role="group"
              aria-label="Preview viewport size"
              className="hidden sm:flex items-center rounded-lg border border-white/15 bg-black/25 p-1"
            >
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                aria-label="Desktop preview"
                className={`rounded-md p-1.5 transition-colors ${
                  viewportMode === 'desktop'
                    ? 'bg-[#c9a45c] text-[#211715] dark:bg-blue-600 dark:text-white'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                <Monitor className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                aria-label="Mobile preview"
                className={`rounded-md p-1.5 transition-colors ${
                  viewportMode === 'mobile'
                    ? 'bg-[#c9a45c] text-[#211715] dark:bg-blue-600 dark:text-white'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                <Smartphone className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Panel Switcher */}
        <div className="grid grid-cols-2 gap-1.5 border-b border-[#e6d8bd] bg-[#faf5ec] p-1.5 lg:hidden dark:border-white/10 dark:bg-[#070b14]">
          <button
            type="button"
            onClick={() => setMobilePanel('web')}
            className={`min-h-10 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
              mobilePanel === 'web'
                ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white'
                : 'text-[#473933] dark:text-slate-300'
            }`}
          >
            वेबसाइट / स्टोर प्रीव्यू
          </button>
          <button
            type="button"
            onClick={() => setMobilePanel('whatsapp')}
            className={`min-h-10 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
              mobilePanel === 'whatsapp'
                ? 'bg-[#128c4b] text-white dark:bg-emerald-600'
                : 'text-[#473933] dark:text-slate-300'
            }`}
          >
            WhatsApp ऑटोमेशन बॉट
          </button>
        </div>

        {/* Split Body: Left Website Preview + Right WhatsApp Bot Simulator */}
        <div className="grid flex-1 min-w-0 grid-cols-1 overflow-y-auto overflow-x-hidden lg:grid-cols-12 lg:overflow-hidden">
          {/* LEFT PANEL: Interactive Website / Store Preview */}
          <div
            className={`${
              fullSiteView
                ? 'lg:col-span-12'
                : 'lg:col-span-7 lg:border-r lg:border-[#e6d8bd] lg:dark:border-white/10'
            } min-w-0 lg:block lg:overflow-y-auto ${
              mobilePanel === 'web' ? 'block' : 'hidden'
            } bg-[#faf5ec] p-3 sm:p-5 dark:bg-[#070b14]`}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="min-w-0 truncate text-xs font-bold tracking-wider text-[#8a6016] dark:text-sky-400">
                {demo.microSite === 'homeservice'
                  ? 'Shivay HomeCare Services — Fixed Rate Card, 60-Min Slot & Booking'
                  : demo.microSite === 'realestate'
                  ? 'Property & Plot Listing — Buy, Sell, Rent & EMI Calculator'
                  : demo.microSite === 'newmanishmobile'
                  ? 'New Manish Mobile Kashipur — Flipkart-Style 5G Store, 360° 3D & Repair'
                  : demo.microSite === 'madaanmedicose'
                  ? 'Madaan Medicose Kashipur — 3D Capsule, 78 OTC Products & Refill Bot'
                  : demo.microSite === 'cardmaker'
                  ? 'Business Card Maker — Live SVG Studio, Layouts & 1800×1000 PNG'
                  : demo.microSite === 'chromapad'
                  ? 'ChromaPad Studio — Rich Text Editor, Vim Mode & .TXT Export'
                  : demo.microSite === 'crumbflow'
                  ? 'CrumbFlow SaaS — Quick Occasion Finder & Bakery Stock Admin'
                  : demo.microSite === 'parivarvault'
                  ? 'ParivarVault — Encrypted Family Bills, OCR & 30d/7d/1d Alerts'
                  : demo.microSite === 'devidassbot'
                  ? 'Devidass Cake Assistant — Bilingual Bakery Site & FAQ Bot'
                  : demo.microSite === 'glamourstudio'
                  ? "The Look Hair Studio — Men's Hair, Beard & Grooming Studio"
                  : demo.microSite === 'angelsalon'
                  ? 'Angel Salon Kashipur — Live #gallery, Services & Bridal Booking'
                  : demo.microSite === 'primehospital'
                  ? 'Prime Hospital V3 — 11-Module Smart Hospital ERP & Backup'
                  : demo.microSite === 'devidassstore'
                  ? 'Devidass Confectionery & Bakers — Multi-Language Store & Cart'
                  : demo.microSite === 'partypilot'
                  ? 'PartyPilot — Bakery & Confectionery Automation & Orders'
                  : demo.microSite === 'smilecare'
                  ? 'SmileCare Dental Clinic — AI Voice Agent & WhatsApp Booking'
                  : demo.microSite === 'vyaparwa'
                  ? 'VyaparWA — WhatsApp Automation, CRM & Digital Catalogue'
                  : demo.microSite === 'prakash'
                  ? 'Prakash Mart — Online Grocery & Combo Cart'
                  : demo.microSite === 'xyzbasket'
                    ? 'XYZ Basket — 20 Daily Essentials, Search, Sort & Checkout'
                    : demo.microSite === 'vegetablehub'
                      ? 'Kashipur Vegetable Hub — Weight Selector & Fresh Produce Cart'
                      : demo.microSite === 'tiwaritiffin'
                        ? 'Tiwari Ji Tiffin — 7-Tab Smart Business & Kitchen Management'
                        : demo.microSite === 'shivayheritage'
                          ? 'Shivay Since 1964 — Heritage Restaurant, Menu & Table Booking'
                          : demo.microSite === 'foodcosta'
                            ? 'FoodCosta Kashipur — Shakes, Pizza, Maggi, Burger (9411702508)'
                            : demo.microSite === 'rajendra'
                  ? 'Rajendra Saree Emporium — Saree Catalogue & Cart'
                  : demo.microSite === 'aanchal'
                    ? 'Aanchal — The Designer Bridal Gallery & VIP Fitting'
                    : demo.microSite === 'newlook'
                      ? 'NEW LOOK — Fashion Storefront, Bag & Lookbook'
                      : demo.microSite === 'diksha'
                      ? 'Diksha Classes — Full Interactive Coaching Website'
                      : demo.microSite === 'disha'
                        ? 'Disha Education — Free Counselling & Career Portal'
                        : demo.microSite === 'bhuvika'
                          ? 'Bhuvika Institute — Courses, Faculty & Online Admission'
                          : demo.microSite === 'nalanda'
                            ? 'Nalanda IAS Kashipur — UPPCS, UKPCS, SSC, Police & Defence'
                            : demo.microSite === 'civils'
                              ? 'The Civils Club — Smart Admission & Syllabus Portal'
                              : 'लाइव वेबसाइट / डिजिटल स्टोर प्रीव्यू'}
              </span>
              <span className="text-[11px] text-[#6b5d50] dark:text-slate-400">
                {demo.features.slice(0, 2).join(' · ')}
              </span>
            </div>

            {/* Simulated Browser Frame */}
            <div className="flex w-full min-w-0 justify-center">
              <div
                className={`w-full min-w-0 overflow-hidden rounded-xl border border-[#e6d8bd] bg-white shadow-lg transition-all duration-200 dark:border-white/10 dark:bg-[#0b1120] ${
                  viewportMode === 'mobile' ? 'max-w-xs' : 'max-w-full'
                }`}
              >
                {/* Simulated Browser Chrome */}
                <div className="flex items-center gap-2 border-b border-[#e6d8bd] bg-[#f4ebda] px-3.5 py-2 dark:border-white/10 dark:bg-[#111b33]">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex-1 truncate rounded-md border border-[#e0d1b3] bg-white px-2.5 py-1 font-mono text-[11px] text-[#473933] dark:border-white/10 dark:bg-[#070b14] dark:text-slate-300">
                    {getDemoWebsiteUrl(demo)}{activeDemoPage === 'home' ? '' : `/${activeDemoPage}`}
                  </div>
                </div>

                {/* Universal Multi-Page Navigation Bar for ALL 36 Demos */}
                <DemoPageNav
                  demo={demo}
                  activePage={activeDemoPage}
                  onSelectPage={setActiveDemoPage}
                />

                <Suspense
                  fallback={
                    <div className="flex min-h-[280px] items-center justify-center bg-white p-6 text-xs font-semibold text-slate-500">
                      Loading {demo.name}...
                    </div>
                  }
                >
                {activeDemoPage !== 'home' ? (
                  <DemoSubPageView
                    demo={demo}
                    activePage={activeDemoPage}
                    onSelectPage={setActiveDemoPage}
                    onSendInquiry={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! ${demo.business} (${demo.location}) में "${summary}" के लिए आपकी इन्क्वायरी मिल गई है। टीम जल्द ही WhatsApp पर संपर्क करेगी!`
                      );
                    }}
                  />
                ) : demo.microSite === 'yashcloth' ? (
                  <YashClothHouseDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Yash Cloth House (Sugar Factory Road, Kashipur) में आपका अनुरोध (${summary}) प्राप्त हो गया है। टीम जल्द संपर्क करेगी!`
                      );
                    }}
                  />
                ) : demo.microSite === 'homeservice' ? (
                  <HomeServiceDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Shivay HomeCare Services (Kashipur) में आपकी बुकिंग (${summary}) दर्ज हो गई है। वेरिफाइड टेक्नीशियन समय स्लॉट कन्फर्म करने के लिए जल्द कॉल करेंगे!`
                      );
                    }}
                  />
                ) : demo.microSite === 'realestate' ? (
                  <RealEstateDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Shivay Estates & Housing (Kashipur) में आपका प्रॉपर्टी अनुरोध (${summary}) प्राप्त हो गया है। साइट विज़िट और रजिस्ट्री डिटेल्स के लिए सलाहकार जल्द संपर्क करेंगे!`
                      );
                    }}
                  />
                ) : demo.microSite === 'newmanishmobile' ? (
                  <NewManishMobileDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! New Manish Mobile (New Sabji Mandi, Kashipur) में आपका ऑर्डर (${summary}) प्राप्त हो गया है। 1-दिन डिलीवरी/पिकअप के लिए टीम जल्द संपर्क करेगी!`
                      );
                    }}
                  />
                ) : demo.microSite === 'madaanmedicose' ? (
                  <MadaanMedicoseDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Madaan Medicose (Kashipur) में आपका अनुरोध (${summary}) प्राप्त हो गया है। स्टॉक व कीमत फार्मेसी टीम द्वारा कन्फर्म की जाएगी!`
                      );
                    }}
                  />
                ) : demo.microSite === 'cardmaker' ? (
                  <BusinessCardMakerDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `Business Card Maker: ${cName} (${summary}) का कार्ड डिज़ाइन सेव व शेयर करने के लिए तैयार है। 1800×1000 HD PNG अभी डाउनलोड करें!`
                      );
                    }}
                  />
                ) : demo.microSite === 'chromapad' ? (
                  <ChromaPadDemoSite
                    onSubmitToBot={(formatted, authorName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `ChromaPad Studio: ${authorName} का डॉक्यूमेंट (${summary}) WhatsApp पर शेयर करने के लिए तैयार है!`
                      );
                    }}
                  />
                ) : demo.microSite === 'crumbflow' ? (
                  <CrumbFlowDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `CrumbFlow Bakery SaaS: ${cName} का Same-Day केक ऑर्डर (${summary}) बेकरी टीम को WhatsApp स्लिप के साथ भेज दिया गया है!`
                      );
                    }}
                  />
                ) : demo.microSite === 'parivarvault' ? (
                  <ParivarVaultDemoSite
                    onSubmitToBot={(formatted, memberName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `ParivarVault Alert Sync: ${memberName} के डॉक्यूमेंट (${summary}) के लिए WhatsApp/Push रिमाइंडर शेड्यूल कर दिया गया है!`
                      );
                    }}
                  />
                ) : demo.microSite === 'devidassbot' ? (
                  <DevidassBotDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Devidass Bakery Assistant (Kashipur) में आपका संदेश (${summary}) मिल गया है। Regular/Photo Cake की उपलब्धता जल्द कन्फर्म की जाएगी!`
                      );
                    }}
                  />
                ) : demo.microSite === 'glamourstudio' ? (
                  <GlamourSalonDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! The Look Hair Studio (For Men Only) में आपकी अपॉइंटमेंट बुकिंग (${summary}) सेव हो गई है। हमारे ग्रूमिंग एक्सपर्ट जल्द संपर्क करेंगे!`
                      );
                    }}
                  />
                ) : demo.microSite === 'angelsalon' ? (
                  <AngelSalonDemoSite
                    liveUrl={demo.url ?? 'https://angel-salon-5mes.onrender.com/#gallery'}
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Angel Salon Kashipur (Bazpur Road) में आपकी अपॉइंटमेंट रिक्वेस्ट (${summary}) प्राप्त हो गई है। हमारी टीम जल्द ही स्लॉट कन्फर्म करेगी!`
                      );
                    }}
                  />
                ) : demo.microSite === 'primehospital' ? (
                  <PrimeHospitalDemoSite
                    onSubmitToBot={(formatted, pName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `Prime Hospital V3 ERP: ${pName} (${summary}) के लिए WhatsApp अपडेट तैयार होकर भेज दिया गया है।`
                      );
                    }}
                  />
                ) : demo.microSite === 'devidassstore' ? (
                  <DevidassConfectioneryDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Devidass Confectionery & Bakers में आपका ऑर्डर/अनुरोध (${summary}) प्राप्त हो गया है। बेकरी टीम जल्द ही WhatsApp पर कन्फर्म करेगी!`
                      );
                    }}
                  />
                ) : demo.microSite === 'herculis' ? (
                  <HerculisGymDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Herculis Gym में आपका मेंबरशिप रजिस्ट्रेशन (${summary}) सेव हो गया है। हमारे फिटनेस कोच जल्द ही संपर्क करेंगे!`
                      );
                    }}
                  />
                ) : demo.microSite === 'bakeryagent' ? (
                  <DevidassBakeryAgentDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `AI Alert Agent: ${cName} की इंक्वायरी (${summary}) सेव हो गई है और WhatsApp व Webhook अलर्ट तैयार हैं।`
                      );
                    }}
                  />
                ) : demo.microSite === 'devidassbakery' ? (
                  <DevidassBakerySuiteDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Devidass Bakery SaaS Suite में आपकी इंक्वायरी (${summary}) एडमिन इनबॉक्स में सिंक हो गई है। हमारी टीम 10 मिनट में WhatsApp कोट भेजेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'partypilot' ? (
                  <PartyPilotDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Devidass Confectionery & Bakers (PartyPilot) में आपका ऑर्डर (${summary}) प्राप्त हो गया है। टीम जल्द ही WhatsApp पर कन्फर्मेशन भेजेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'smilecare' ? (
                  <SmileCareDemoSite
                    onSubmitToBot={(formatted, pName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${pName}! SmileCare Dental Clinic में आपका अपॉइंटमेंट अनुरोध (${summary}) प्राप्त हो गया है। क्लिनिक टीम जल्द ही WhatsApp पर समय कन्फर्म करेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'vyaparwa' ? (
                  <VyaparWaDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! VyaparWA CRM में आपका अनुरोध (${summary}) प्राप्त हो गया है। WhatsApp ऑटोमेशन व लेजर अपडेट भेज दिया गया है।`
                      );
                    }}
                  />
                ) : demo.microSite === 'weekendkitchen' ? (
                  <WeekendKitchenDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Weekend Kitchen में आपका ऑर्डर (${summary}) प्राप्त हो गया है। उपलब्धता और डिलीवरी कन्फर्मेशन जल्द भेजा जाएगा।`
                      );
                    }}
                  />
                ) : demo.microSite === 'prakash' ? (
                  <PrakashMartDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Prakash Mart में आपका किराना ऑर्डर (${summary}) प्राप्त हो गया है। डिलीवरी स्लॉट कन्फर्मेशन जल्द भेजा जाएगा।`
                      );
                    }}
                  />
                ) : demo.microSite === 'xyzbasket' ? (
                  <XYZBasketDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `धन्यवाद ${cName}! XYZ Basket में आपका ऑर्डर (${summary}) सफलतापूर्वक प्राप्त हो गया है। डिलीवरी विवरण जल्द साझा किया जाएगा।`
                      );
                    }}
                  />
                ) : demo.microSite === 'vegetablehub' ? (
                  <VegetableHubDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Kashipur Vegetable Hub में आपका ताज़ा सब्ज़ी/फल ऑर्डर (${summary}) प्राप्त हो गया है। उपलब्धता और डिलीवरी तुरंत कन्फर्म की जा रही है।`
                      );
                    }}
                  />
                ) : demo.microSite === 'tiwaritiffin' ? (
                  <TiwariTiffinDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `धन्यवाद! ${cName} (${summary}) के लिए आपका संदेश WhatsApp पोर्टल पर भेज दिया गया है।`
                      );
                    }}
                  />
                ) : demo.microSite === 'shivayheritage' ? (
                  <ShivayHeritageDemoSite
                    onSubmitToBot={(formatted, gName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${gName}! Shivay Since 1964 में आपका हेरिटेज डाइनिंग बुकिंग अनुरोध (${summary}) प्राप्त हो गया है। टीम जल्द टेबल कन्फर्म करेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'foodcosta' ? (
                  <FoodCostaDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! FoodCosta Kashipur (Court Road · 📞 9411702508) में आपका ऑर्डर (${summary}) प्राप्त हो गया है। कैफे टीम डिलीवरी की पुष्टि जल्द करेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'rajendra' ? (
                  <RajendraSareeDemoSite
                    onSubmitToBot={(formatted, cName, itemsSummary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Rajendra Saree Emporium में आपका ऑर्डर (${itemsSummary}) प्राप्त हो गया है। कन्फर्मेशन के लिए टीम जल्द संपर्क करेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'aanchal' ? (
                  <AanchalBoutiqueDemoSite
                    onSubmitToBot={(formatted, cName, outfit) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! Aanchal — The Designer Bridal Gallery में "${outfit}" के लिए आपका VIP ट्रायल व फिटिंग अनुरोध प्राप्त हो गया है। हमारी ब्राइडल कंसल्टेंट टीम आपसे जल्द संपर्क करेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'newlook' ? (
                  <NewLookFashionDemoSite
                    onSubmitToBot={(formatted, cName, summary) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${cName}! NEW LOOK में आपका अनुरोध (${summary}) प्राप्त हो गया है। हमारी स्टाइलिंग व ऑर्डर टीम जल्द संपर्क करेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'diksha' ? (
                  <DikshaClassesDemoSite
                    onSubmitToBot={(formatted, sName, sClass, sBatch) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${sName}! Diksha Classes में ${sClass} (${sBatch} बैच) के लिए आपकी एडमिशन इन्क्वायरी मिल गई है। हमारी काउंसलिंग टीम जल्द ही आपसे संपर्क करके डेमो क्लास का समय कन्फर्म करेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'disha' ? (
                  <DishaEducationDemoSite
                    onSubmitToBot={(formatted, sName, course, interest) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्ते ${sName}! Disha Education में "${course}" (${interest}) के लिए आपका अनुरोध प्राप्त हो गया है। हमारे करियर काउंसलर जल्द ही आपसे संपर्क करके डेमो स्लॉट कन्फर्म करेंगे।`
                      );
                    }}
                  />
                ) : demo.microSite === 'bhuvika' ? (
                  <BhuvikaInstituteDemoSite
                    onSubmitToBot={(formatted, sName, courseName) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `धन्यवाद ${sName}! Bhuvika Institute में "${courseName}" के लिए आपका ऑनलाइन एडमिशन रजिस्ट्रेशन प्राप्त हो गया है। हमारी काउंसलिंग टीम जल्द ही आपसे संपर्क करेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'nalanda' ? (
                  <NalandaIasDemoSite
                    onSubmitToBot={(formatted, sName, course) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `नमस्कार ${sName}! NALANDA IAS KASHIPUR (V.K. Shukla & Abhishek Bhardwaj) में "${course}" के लिए आपकी enquiry दर्ज हो गई है। हमारी टीम जल्द संपर्क करेगी।`
                      );
                    }}
                  />
                ) : demo.microSite === 'civils' ? (
                  <CivilsClubDemoSite
                    onSubmitToBot={(formatted, sName, courseName) => {
                      setCustomPrefilledMsg(formatted);
                      setFullSiteView(false);
                      setMobilePanel('whatsapp');
                      appendBotExchange(
                        formatted,
                        `धन्यवाद ${sName}! The Civils Club में "${courseName}" के लिए आपका Smart Admission आवेदन प्राप्त हो गया है। काउंसलिंग शेड्यूल जल्द साझा किया जाएगा।`
                      );
                    }}
                  />
                ) : (
                  <>
                    {/* Branded Simulated Site Top Nav */}
                    <div
                      className="flex items-center justify-between px-4 py-2.5 text-xs text-white"
                      style={{ backgroundColor: demo.brandTheme.headerBg }}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: demo.brandTheme.accentText }}
                          aria-hidden="true"
                        />
                        <span className="truncate font-semibold text-white">
                          {demo.business}
                        </span>
                      </div>
                      <span
                        className="shrink-0 text-[11px] font-semibold"
                        style={{ color: demo.brandTheme.accentText }}
                      >
                        {demo.location}
                      </span>
                    </div>

                    {/* Indian Photographic Hero Banner Inside Simulated Site */}
                    <div className="relative h-40 w-full overflow-hidden sm:h-44">
                      {!previewImgError ? (
                        <img
                          src={demo.imageSrc}
                          alt={`${demo.business} website hero banner`}
                          referrerPolicy="no-referrer"
                          onError={() => setPreviewImgError(true)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="h-full w-full"
                          style={{
                            background: `linear-gradient(135deg, ${demo.brandTheme.headerBg} 0%, ${demo.brandTheme.buttonBg} 100%)`,
                          }}
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-4 text-white">
                        <p
                          className="text-[11px] font-semibold tracking-wide"
                          style={{ color: demo.brandTheme.accentText }}
                        >
                          {demo.categoryLabel} · {demo.name}
                        </p>
                        <p className="mt-1 font-display text-base font-bold leading-snug text-white">
                          {demo.tagline}
                        </p>
                        <div className="mt-2 flex items-center gap-3">
                          <span
                            className="inline-flex items-center rounded-md px-3 py-1 text-xs font-semibold text-white shadow-sm"
                            style={{ backgroundColor: demo.brandTheme.buttonBg }}
                          >
                            {demo.heroActionLabel}
                          </span>
                          <span className="text-[11px] text-white/85">
                            Direct WhatsApp Sync
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Sample Catalogue Items */}
                    <div className="p-4">
                      <p className="text-xs font-medium text-[#6b5d50] dark:text-slate-400">
                        किसी भी आइटम को चुनें और नीचे प्री-फ़िल्ड WhatsApp मैसेज देखें:
                      </p>

                      <div className="mt-3 space-y-2">
                        {demo.sampleItems.map((item) => {
                          const isAdded = selectedItems.includes(item.title);
                          return (
                            <button
                              key={item.title}
                              type="button"
                              onClick={() => {
                                setCustomPrefilledMsg('');
                                toggleItem(item.title);
                              }}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3 text-left transition-colors ${
                                isAdded
                                  ? 'border-[#35100f] bg-[#f7eedc] dark:border-blue-500 dark:bg-blue-600/15'
                                  : 'border-[#e6d8bd] bg-[#faf5ec] hover:border-[#c9a45c] dark:border-white/10 dark:bg-[#070b14] dark:hover:border-white/25'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-[#35100f] dark:text-white">
                                  {item.title}
                                </p>
                                <p className="mt-0.5 truncate text-[11px] text-[#6b5d50] dark:text-slate-400">
                                  {item.subtitle}
                                </p>
                              </div>
                              <div className="flex shrink-0 items-center gap-2.5">
                                <span className="text-xs font-semibold text-[#8a6016] tabular-nums dark:text-sky-400">
                                  {item.priceOrMeta}
                                </span>
                                <span
                                  className="grid h-6 w-6 place-items-center rounded-md text-white transition-colors"
                                  style={{
                                    backgroundColor: isAdded
                                      ? demo.brandTheme.buttonBg
                                      : demo.brandTheme.headerBg,
                                  }}
                                >
                                  {isAdded ? (
                                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  ) : (
                                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                  )}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
                </Suspense>
              </div>
            </div>

            {/* Generated Pre-filled WhatsApp Message Box */}
            <div className="mt-4 rounded-xl border border-[#c9a45c]/60 bg-white p-3.5 dark:border-emerald-500/30 dark:bg-[#0d1426]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#35100f] dark:text-emerald-300">
                  वेबसाइट से बनने वाला प्री-फ़िल्ड WhatsApp मैसेज:
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyPrefilled}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#e6d8bd] bg-[#faf5ec] px-2.5 py-1 text-[11px] font-semibold text-[#35100f] transition-colors hover:bg-[#f0e4cd] dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                  >
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>{copiedMsg ? 'कॉपी हो गया ✓' : 'कॉपी करें'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFullSiteView(false);
                      handleTestPrefilledInBot();
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#128c4b] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#0f7540] dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    <span>बॉट में भेजें →</span>
                  </button>
                </div>
              </div>
              <p className="mt-2 whitespace-pre-line rounded-lg border border-[#e6d8bd] bg-[#faf5ec] p-2.5 text-xs leading-relaxed text-[#211715] dark:border-white/10 dark:bg-[#070b14] dark:text-slate-200">
                {enquiryMessage}
              </p>
            </div>
          </div>

          {/* RIGHT PANEL: Interactive WhatsApp Automation Bot Simulator (5 cols) */}
          <div
            className={`${
              fullSiteView ? 'lg:hidden' : 'lg:col-span-5 lg:flex'
            } lg:flex-col lg:overflow-hidden ${
              mobilePanel === 'whatsapp' ? 'flex flex-col' : 'hidden'
            } min-h-[480px] bg-[#efeae2]`}
          >
            {/* WhatsApp Header */}
            <div className="flex shrink-0 items-center justify-between bg-[#075E54] px-4 py-3 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <div
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold text-white shadow"
                  style={{ backgroundColor: demo.brandTheme.buttonBg }}
                >
                  {demo.business.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-bold text-white">
                      {demo.business}
                    </span>
                    <CheckCheck className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  </div>
                  <span className="block text-[11px] text-emerald-200">
                    ऑनलाइन · ऑटोमेटेड रिप्लाई सक्रिय
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleResetChat}
                className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors hover:bg-white/25"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>रीसेट</span>
              </button>
            </div>

            {/* Chat Messages Area */}
            <div
              ref={chatScrollRef}
              className="flex-1 space-y-2.5 overflow-y-auto p-3.5"
              style={{
                backgroundColor: '#efeae2',
                backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            >
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed shadow-sm ${
                        isUser
                          ? 'rounded-tr-none bg-[#DCF8C6] text-[#111827]'
                          : 'rounded-tl-none bg-white text-[#111827]'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>
                      <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-500">
                        <span>{msg.time}</span>
                        {isUser && (
                          <CheckCheck className="h-3 w-3 text-sky-600" aria-hidden="true" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Reply Action Buttons */}
            <div className="no-scrollbar flex shrink-0 gap-1.5 overflow-x-auto border-t border-slate-200 bg-[#f0f2f5] px-3 py-2">
              {quickReplies.map((qr) => (
                <button
                  key={qr.label}
                  type="button"
                  onClick={() => appendBotExchange(qr.userMessage, qr.botReply)}
                  className="min-h-8 shrink-0 whitespace-nowrap rounded-lg border border-[#128C7E]/30 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#075E54] transition-colors hover:bg-[#DCF8C6]"
                >
                  {qr.label}
                </button>
              ))}
            </div>

            {/* Chat Input Bar */}
            <form
              onSubmit={handleChatSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-slate-200 bg-[#f0f2f5] p-2.5"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="मैसेज लिखें (जैसे: Price, Address, Book)..."
                aria-label="WhatsApp bot simulator message input"
                className="h-10 min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#128C7E] focus:outline-none sm:text-xs"
              />
              <button
                type="submit"
                aria-label="Send message to WhatsApp bot"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#128C7E] text-white shadow transition-colors hover:bg-[#075E54]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex flex-col items-stretch gap-2.5 border-t border-[#e6d8bd] bg-[#faf5ec] px-4 py-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-3.5 dark:border-white/10 dark:bg-[#090f1d]">
          <button
            type="button"
            onClick={() => {
              onRequestSolution(demo.name);
              onClose();
            }}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#35100f] px-5 py-2 text-center text-sm font-semibold text-[#f5dfb1] transition-colors hover:bg-[#4d1816] sm:flex-1 dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500"
          >
            Request This Solution
          </button>

          <a
            href={buildWhatsAppUrl(realWhatsAppInquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-[#d9c7a3] bg-white px-5 py-2 text-center text-sm font-semibold text-[#35100f] transition-colors hover:bg-[#f6efe2] sm:flex-1 dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:bg-white/[0.08] dark:hover:text-white"
          >
            <span className="truncate">
              {selectedItems.length > 0
                ? `Send ${selectedItems.length} Item(s) on WhatsApp`
                : 'Enquire on Real WhatsApp'}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8a6016] dark:text-sky-400" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
