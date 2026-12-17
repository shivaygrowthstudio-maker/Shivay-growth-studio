import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  Globe,
  Instagram,
  Languages,
  MessageSquare,
  Moon,
  Send,
  Sparkles,
  Sun,
  TrendingUp,
  User,
  Youtube,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_DEMOS,
  Language,
  STUDIO_IMAGES,
  STUDIO_INSTAGRAM,
  STUDIO_INSTAGRAM_HANDLE,
  STUDIO_PHONE_DISPLAY,
  STUDIO_YOUTUBE,
  STUDIO_YOUTUBE_HANDLE,
} from '../data/demos';
import { ThemeMode } from '../App';
import { Tilt3D } from './Tilt3D';

type HeroTab = 'ai-agent' | 'website' | 'whatsapp' | 'growth';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  onOpenWhatsappBot: () => void;
  onOpenPitchGuide: () => void;
  onOpenAgentBot?: () => void;
}

const STUDIO_TABS: { id: HeroTab; label: string; icon: typeof Globe }[] = [
  { id: 'ai-agent', label: '🤖 AI Agent', icon: Bot },
  { id: 'website', label: 'Website', icon: Globe },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
  { id: 'growth', label: 'Growth', icon: TrendingUp },
];

export function HeroSection({
  language,
  onChangeLanguage,
  theme,
  onChangeTheme,
  onOpenWhatsappBot,
  onOpenPitchGuide,
  onOpenAgentBot,
}: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<HeroTab>('ai-agent');
  const [heroImgError, setHeroImgError] = useState(false);
  const [agentInput, setAgentInput] = useState('');
  const [agentTyping, setAgentTyping] = useState(false);
  const [agentMessages, setAgentMessages] = useState<{ id: string; sender: 'bot' | 'user'; text: string }[]>([
    {
      id: 'h-1',
      sender: 'bot',
      text: 'नमस्ते! 🙏 मैं Shivay Growth Studio का AI Growth Agent हूँ। अपने बिज़नेस के लिए Website, Meta Ads, WhatsApp Bot या 3D WebApp के बारे में पूछें!',
    },
  ]);

  function handleSendHeroAgent(overrideText?: string) {
    const textToSend = (overrideText ?? agentInput).trim();
    if (!textToSend) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user' as const, text: textToSend };
    setAgentMessages((prev) => [...prev, userMsg]);
    setAgentInput('');
    setAgentTyping(true);

    setTimeout(() => {
      let reply = 'बहुत बढ़िया! Shivay Growth Studio काशीपुर में आपके बिज़नेस के लिए 0% कमीशन वेबसाइट, WhatsApp ऑटोमेशन और Meta/Google Ads सेटअप करती है। क्या हम आपकी फ्री कंसल्टेशन WhatsApp पर शुरू करें?';
      const lower = textToSend.toLowerCase();
      if (lower.includes('price') || lower.includes('cost') || lower.includes('package') || lower.includes('रेट') || lower.includes('खर्च') || lower.includes('फीस')) {
        reply = 'हमारे पैकेजेस Starter Plan (₹3,499/mo) से शुरू होते हैं जिसमें Professional Website + WhatsApp Bot + Local SEO शामिल है। अधिक जानकारी के लिए सीधे WhatsApp पर जुड़ें!';
      } else if (lower.includes('restaurant') || lower.includes('food') || lower.includes('tiffin') || lower.includes('grocery') || lower.includes('खाना') || lower.includes('टिफिन')) {
        reply = 'फूड और ग्रोसरी बिज़नेस के लिए हमारे पास Zomato जैसा 0% कमीशन डिजिटल मेन्यू और WhatsApp ऑर्डरिंग सिस्टम लाइव डेमो उपलब्ध हैं!';
      } else if (lower.includes('real estate') || lower.includes('property') || lower.includes('plot') || lower.includes('मकान') || lower.includes('जमीन')) {
        reply = 'Real Estate & Housing के लिए 3D प्रॉपर्टी कैटलॉग, लाइव होम लोन EMI कैलकुलेटर और फ्री साइट विज़िट बुकिंग पोर्टल उपलब्ध है।';
      } else if (lower.includes('location') || lower.includes('office') || lower.includes('पता') || lower.includes('address')) {
        reply = 'हमारा ऑफिस C/o Yash Cloth House, Front of Vaishali Colony, Sugar Factory Road, Kashipur, Uttarakhand 244713 में स्थित है।';
      } else if (lower.includes('diksha') || lower.includes('coaching') || lower.includes('class') || lower.includes('दीक्षा') || lower.includes('कोचिंग') || lower.includes('tution')) {
        reply = 'Diksha Classes (Est. 1994, Reg. UDYAM-UK-12-0052718) काशीपुर (Cheema Chauraha), जसपुर खुर्द और रुद्रपुर में State, CBSE व NIOS बोर्ड (Class 6-12) की प्रतिष्ठित कोचिंग है। अरुण सर: 9917243444, कंचन मैम: 6395740872। लाइव डेमो 9 में इसका पूरा पोर्टल देखें!';
      } else if (lower.includes('aanchal') || lower.includes('bridal') || lower.includes('lehenga') || lower.includes('लहंगा') || lower.includes('आंचल') || lower.includes('gown') || lower.includes('गाउन')) {
        reply = 'Aanchal — The Designer Bridal Gallery (Main Market, Kashipur) में एक्सक्लूसिव ब्राइडल लहंगे, इंडो-वेस्टर्न कॉकटेल गाउन और VIP 1-on-1 ट्रायल रूम उपलब्ध हैं। लाइव डेमो 7 में इसका पूरा ब्राइडल लुकबुक व ट्रायल अपॉइंटमेंट देखें!';
      } else if (lower.includes('contact') || lower.includes('phone') || lower.includes('whatsapp') || lower.includes('call') || lower.includes('नंबर')) {
        reply = `आप सीधे हमारे WhatsApp Business (${STUDIO_PHONE_DISPLAY}) पर चैट कर सकते हैं!`;
      }

      setAgentMessages((prev) => [...prev, { id: `b-${Date.now()}`, sender: 'bot' as const, text: reply }]);
      setAgentTyping(false);
    }, 600);
  }

  const whatsappDirect = buildWhatsAppUrl(
    'Hello Shivay Growth Studio! I want a free consultation for my local business.'
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#e6d8bd] pt-12 pb-16 sm:pt-18 sm:pb-24 dark:border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_65%_55%_at_50%_-10%,rgba(201,164,92,0.22),transparent)] dark:bg-[radial-gradient(ellipse_65%_55%_at_50%_-10%,rgba(59,130,246,0.22),transparent)]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Proposition */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
                Digital Marketing · Branding · Kashipur, Uttarakhand
              </p>

              {/* Toolbar Controls: Language Switch + Theme Switch */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Language switcher"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#e6d8bd] bg-white p-1 dark:border-white/10 dark:bg-[#0d1426]"
                >
                  <Languages
                    className="ml-1.5 h-3.5 w-3.5 text-[#6b5d50] dark:text-slate-400"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('hi')}
                    aria-pressed={language === 'hi'}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      language === 'hi'
                        ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white'
                        : 'text-[#4e3f35] hover:text-[#35100f] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    हिंदी
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('en')}
                    aria-pressed={language === 'en'}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      language === 'en'
                        ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white'
                        : 'text-[#4e3f35] hover:text-[#35100f] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                </div>

                {/* Change Theme Switcher */}
                <div
                  role="group"
                  aria-label="Change theme"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#e6d8bd] bg-white p-1 dark:border-white/10 dark:bg-[#0d1426]"
                >
                  <button
                    type="button"
                    onClick={() => onChangeTheme('light')}
                    aria-pressed={theme === 'light'}
                    aria-label="Switch to Light Maroon & Gold theme"
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      theme === 'light'
                        ? 'bg-[#35100f] text-[#f5dfb1]'
                        : 'text-[#4e3f35] hover:text-[#35100f] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeTheme('dark')}
                    aria-pressed={theme === 'dark'}
                    aria-label="Switch to Dark Obsidian theme"
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      theme === 'dark'
                        ? 'bg-blue-600 text-white'
                        : 'text-[#4e3f35] hover:text-[#35100f] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Dark</span>
                  </button>
                </div>
              </div>
            </div>

            <h1 className="mt-5 max-w-2xl text-balance font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-[#35100f] sm:text-5xl lg:text-[3.75rem] dark:text-white">
              {language === 'hi' ? (
                <>
                  आपका बिज़नेस,{' '}
                  <span className="text-[#8a6016] dark:bg-gradient-to-r dark:from-blue-400 dark:via-sky-300 dark:to-cyan-300 dark:bg-clip-text dark:text-transparent">
                    हमारी स्ट्रैटेजी।
                  </span>
                </>
              ) : (
                <>
                  Your Business,{' '}
                  <span className="text-[#8a6016] dark:bg-gradient-to-r dark:from-blue-400 dark:via-sky-300 dark:to-cyan-300 dark:bg-clip-text dark:text-transparent">
                    Our Strategy.
                  </span>
                </>
              )}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#473933] sm:text-lg dark:text-slate-300">
              {language === 'hi'
                ? 'Shivay Growth Studio — एक Digital Marketing और Web Studio जो local businesses को online grow करने में मदद करता है। Social Media, Meta & Google Ads, SEO, Website और WhatsApp Automation — सब कुछ एक ही जगह।'
                : 'Shivay Growth Studio is a digital marketing and web agency helping local businesses grow online. Social media, Meta & Google ads, local SEO, websites, and WhatsApp automation — all in one place.'}
            </p>

            {/* Upper Hero Live Customer AI Agent Announcement Card */}
            <div className="mt-6 rounded-2xl border-2 border-purple-500/50 bg-gradient-to-r from-purple-900/15 via-indigo-900/15 to-amber-900/10 p-3.5 sm:p-4 backdrop-blur-xs shadow-lg dark:border-purple-400/50 dark:bg-purple-950/30">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-tr from-purple-700 to-indigo-600 text-white shadow-md">
                    <Bot className="h-5 w-5 animate-bounce" />
                    <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white animate-ping" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-[#35100f] dark:text-purple-200">
                        {language === 'hi' ? '24×7 लाइव कस्टमर AI एजेंट' : '24×7 Live Customer AI Agent'}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-extrabold text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        ONLINE
                      </span>
                    </div>
                    <p className="text-xs text-[#5c4a3e] dark:text-slate-300">
                      {language === 'hi'
                        ? 'ग्राहकों से 24×7 बातचीत, ऑटो-रिप्लाई, पैकेज जानकारी व फ्री कंसल्टेशन'
                        : '24×7 customer interaction, auto-replies, package info & consultations'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('ai-agent');
                    onOpenAgentBot?.();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-md hover:scale-105 active:scale-95 transition-all"
                >
                  <Bot className="h-3.5 w-3.5" />
                  <span>{language === 'hi' ? 'एजेंट से लाइव बात करें 💬' : 'Chat with Agent 💬'}</span>
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              {/* Highlighted Live AI Agent Button */}
              <button
                type="button"
                onClick={() => {
                  setActiveTab('ai-agent');
                  onOpenAgentBot?.();
                }}
                className="btn-3d-gold inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-xl hover:scale-105 transition-all"
              >
                <Bot className="h-4 w-4 animate-bounce" />
                <span>{language === 'hi' ? '🤖 AI एजेंट से लाइव बात करें' : '🤖 Live AI Agent Chat'}</span>
                <span className="rounded-full bg-emerald-400 px-2 py-0.5 text-[9px] font-extrabold text-slate-900 uppercase tracking-wider animate-pulse">
                  LIVE 24×7
                </span>
              </button>

              <a
                href="#studio3d"
                className="btn-3d-gold inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-[#c9a45c] px-5 py-3 text-sm font-bold text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                <Sparkles className="h-4 w-4 animate-spin-slow" aria-hidden="true" />
                <span>{language === 'hi' ? '3D वेबऐप एक्सप्लोर करें' : 'Explore 3D WebApp'}</span>
              </a>

              <a
                href="#contact"
                className="btn-3d-tactile inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-[#35100f] px-5 py-3 text-sm font-semibold text-[#f5dfb1] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35100f] dark:bg-blue-600 dark:text-white dark:btn-3d-blue dark:focus-visible:outline-blue-400"
              >
                <span>
                  {language === 'hi' ? 'फ्री कंसल्टेशन' : 'Book Consultation'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#demos"
                className="card-3d-slab inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-[#d9c7a3] bg-white px-4 py-3 text-sm font-semibold text-[#35100f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35100f] dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:text-white dark:focus-visible:outline-blue-400"
              >
                <span>{language === 'hi' ? 'लाइव डेमो' : 'Explore Demos'}</span>
              </a>

              <button
                type="button"
                onClick={onOpenWhatsappBot}
                className="btn-3d-tactile inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-[#128c4b] px-4 py-3 text-sm font-semibold text-white shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128c4b] dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>{language === 'hi' ? 'WhatsApp बॉट' : 'WhatsApp Bot'}</span>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold">
              <button
                type="button"
                onClick={onOpenPitchGuide}
                className="inline-flex items-center gap-1.5 text-[#8a6016] hover:underline dark:text-sky-400"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{language === 'hi' ? 'क्लाइंट पिच गाइड' : 'Client Pitch Guide'}</span>
              </button>

              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#12733e] hover:underline dark:text-emerald-400"
              >
                <span>Direct WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {/* YouTube & Instagram handle chips */}
              <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
                <a
                  href={STUDIO_YOUTUBE}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`YouTube: ${STUDIO_YOUTUBE_HANDLE}`}
                  className="inline-flex items-center gap-1 rounded-md bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 px-2.5 py-1 text-red-700 dark:text-red-300 hover:bg-red-100 transition-colors"
                >
                  <Youtube className="h-3.5 w-3.5 text-red-600" />
                  <span>{STUDIO_YOUTUBE_HANDLE}</span>
                </a>

                <a
                  href={STUDIO_INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Instagram: ${STUDIO_INSTAGRAM_HANDLE}`}
                  className="inline-flex items-center gap-1 rounded-md bg-pink-50 dark:bg-pink-950/40 border border-pink-200 dark:border-pink-900/50 px-2.5 py-1 text-pink-700 dark:text-pink-300 hover:bg-pink-100 transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5 text-pink-600" />
                  <span>{STUDIO_INSTAGRAM_HANDLE}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Studio System Preview */}
          <div className="stage-perspective-3d flex flex-col lg:col-span-5">
            <Tilt3D maxTilt={7} scale={1.03} liftZ={20} className="h-full">
              <div className="demo-card-3d-rim preserve-3d flex h-full flex-col justify-between rounded-2xl border border-[#d9c39b] bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#0d1426]">
                <div className="preserve-3d">
                  <div className="flex items-center justify-between gap-2 border-b border-[#e6d8bd] pb-3 dark:border-white/10">
                    <div>
                      <p className="text-xs font-medium text-[#6b5d50] dark:text-slate-400">
                        Interactive System Preview
                      </p>
                      <p className="mt-0.5 font-display text-base font-bold text-[#35100f] dark:text-white">
                        Shivay AI Agent &amp; Digital Stack
                      </p>
                    </div>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      Kashipur Studio
                    </span>
                  </div>

                  {/* Mode Tabs at top */}
                  <div
                    role="tablist"
                    aria-label="System preview modes"
                    className="mt-3.5 grid grid-cols-4 gap-1 rounded-lg bg-[#f6efe2] p-1 dark:bg-[#070b14] overflow-x-auto"
                  >
                    {STUDIO_TABS.map((tab) => {
                      const Icon = tab.icon;
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`flex items-center justify-center gap-1 whitespace-nowrap rounded-md px-2 py-2 text-xs font-medium transition-colors duration-150 ${
                            active
                              ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white font-bold shadow-xs'
                              : 'text-[#5b4d42] hover:text-[#35100f] dark:text-slate-400 dark:hover:text-slate-200'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3.5 rounded-xl border border-[#e6d8bd] bg-[#faf5ec] p-4 dark:border-white/10 dark:bg-[#090f1d]">
                    {activeTab === 'ai-agent' && (
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-xs text-[#6b5d50] dark:text-slate-400">
                          <span className="flex items-center gap-1.5 font-bold text-purple-700 dark:text-purple-300">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                            Shivay AI Growth Agent
                          </span>
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold">
                            Live 24×7
                          </span>
                        </div>

                        {/* Interactive Message Feed */}
                        <div className="space-y-2 max-h-[175px] overflow-y-auto pr-1">
                          {agentMessages.map((msg) => (
                            <div
                              key={msg.id}
                              className={`flex gap-1.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                              {msg.sender === 'bot' && (
                                <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-purple-700 text-white text-[10px] font-bold">
                                  AI
                                </div>
                              )}
                              <div
                                className={`rounded-xl px-3 py-2 text-xs leading-relaxed max-w-[85%] ${
                                  msg.sender === 'user'
                                    ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white rounded-br-none'
                                    : 'bg-white text-[#211715] dark:bg-[#111b33] dark:text-slate-200 border border-[#e6d8bd] dark:border-white/10 rounded-bl-none shadow-xs'
                                }`}
                              >
                                {msg.text}
                              </div>
                              {msg.sender === 'user' && (
                                <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#8a6016] text-white text-[10px] font-bold">
                                  <User className="h-3 w-3" />
                                </div>
                              )}
                            </div>
                          ))}
                          {agentTyping && (
                            <div className="flex items-center gap-1.5 text-[11px] text-[#6b5d50] dark:text-slate-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-purple-600 animate-ping" />
                              <span>AI एजेंट उत्तर दे रहा है...</span>
                            </div>
                          )}
                        </div>

                        {/* Quick Prompts */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1">
                          {[
                            '💰 Website Packages',
                            '📚 Diksha Classes',
                            '🍲 Food Demo',
                            '📱 WhatsApp Bot',
                            '📍 Kashipur Office',
                          ].map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => handleSendHeroAgent(chip)}
                              className="whitespace-nowrap shrink-0 rounded-full border border-[#d9c39b] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#35100f] hover:bg-amber-50 hover:border-amber-500 transition-colors dark:border-white/10 dark:bg-[#111b33] dark:text-slate-200"
                            >
                              {chip}
                            </button>
                          ))}
                        </div>

                        {/* Chat Input */}
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleSendHeroAgent();
                          }}
                          className="flex items-center gap-2 pt-1 border-t border-[#e6d8bd] dark:border-white/10"
                        >
                          <input
                            type="text"
                            value={agentInput}
                            onChange={(e) => setAgentInput(e.target.value)}
                            placeholder="AI एजेंट से कुछ भी पूछें (Type message)..."
                            className="h-9 flex-1 rounded-lg border border-[#e6d8bd] bg-white px-2.5 text-xs text-[#211715] placeholder:text-[#8d7d6e] focus:border-purple-600 focus:outline-none dark:border-white/10 dark:bg-[#070b14] dark:text-white"
                          />
                          <button
                            type="submit"
                            aria-label="Send to AI Agent"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-purple-700 to-indigo-600 text-white shadow-xs hover:opacity-90"
                          >
                            <Send className="h-3.5 w-3.5" />
                          </button>
                          <a
                            href={whatsappDirect}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Chat on WhatsApp"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#128c4b] text-white hover:bg-[#0f7540]"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                          </a>
                        </form>
                      </div>
                    )}

                    {activeTab === 'website' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs text-[#6b5d50] dark:text-slate-400">
                          <span>weekendkitchen.in</span>
                          <span>Mobile Ready</span>
                        </div>
                        <div className="rounded-lg border border-[#e6d8bd] bg-white p-3.5 dark:border-transparent dark:bg-[#111b33]">
                          <p className="font-display text-sm font-bold text-[#35100f] dark:text-white">
                            Weekend Kitchen
                          </p>
                          <p className="mt-1 text-xs text-[#6b5d50] dark:text-slate-400">
                            Homemade Food, Tiffin &amp; Grocery · Kashipur
                          </p>
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            <div className="rounded-md border border-[#e6d8bd] bg-[#faf5ec] p-2.5 dark:border-white/10 dark:bg-[#090f1d]">
                              <p className="text-xs font-semibold text-[#211715] dark:text-slate-200">
                                घर वाली वेज थाली
                              </p>
                              <p className="mt-0.5 text-xs text-[#8a6016] tabular-nums dark:text-sky-400">
                                ₹160 · Thali
                              </p>
                            </div>
                            <div className="rounded-md border border-[#e6d8bd] bg-[#faf5ec] p-2.5 dark:border-white/10 dark:bg-[#090f1d]">
                              <p className="text-xs font-semibold text-[#211715] dark:text-slate-200">
                                वीकेंड फैमिली कॉम्बो
                              </p>
                              <p className="mt-0.5 text-xs text-[#8a6016] tabular-nums dark:text-sky-400">
                                ₹499 · Serves 4
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                  {activeTab === 'whatsapp' && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-[#6b5d50] dark:text-slate-400">
                        <span>Automated Intake</span>
                        <span>Instant Reply</span>
                      </div>
                      <div className="rounded-lg border border-[#e6d8bd] bg-white p-3 text-xs text-[#211715] dark:border-transparent dark:bg-[#111b33] dark:text-slate-200">
                        <p className="font-semibold text-[#8a6016] dark:text-sky-400">
                          Customer Enquiry
                        </p>
                        <p className="mt-1 text-[#473933] dark:text-slate-300">
                          &ldquo;Hi, I need a 1kg eggless truffle cake for tomorrow evening.&rdquo;
                        </p>
                      </div>
                      <div className="rounded-lg border border-[#c9a45c] bg-[#f7eedc] p-3 text-xs text-[#35100f] dark:border-blue-500/30 dark:bg-blue-950/30 dark:text-slate-200">
                        <p className="font-semibold text-[#35100f] dark:text-blue-300">
                          Auto-Response Sent
                        </p>
                        <p className="mt-1 text-[#473933] dark:text-slate-300">
                          &ldquo;Order noted! Select delivery slot: 4–6 PM or 6–8 PM. Reply 1 or 2.&rdquo;
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === 'growth' && (
                    <div className="space-y-3">
                      {/* Indian Studio Photographic Banner */}
                      <div className="card-depth-z-md relative aspect-video w-full overflow-hidden rounded-xl border border-[#e6d8bd] shadow-md dark:border-white/10">
                        {!heroImgError ? (
                          <img
                            src={STUDIO_IMAGES.heroAgency}
                            alt="Shivay Growth Studio Indian digital marketing and web workspace in Kashipur"
                            referrerPolicy="no-referrer"
                            onError={() => setHeroImgError(true)}
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        ) : (
                          <div
                            className="h-full w-full"
                            style={{
                              background:
                                'linear-gradient(135deg, #35100f 0%, #7c2d12 55%, #b45309 100%)',
                            }}
                          />
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"
                        />
                        <div className="card-depth-z-sm absolute inset-x-0 bottom-0 p-3 text-white">
                          <p className="text-[11px] font-semibold tracking-wide text-[#f5dfb1] dark:text-sky-300">
                            Indian Local Brand Architecture
                          </p>
                          <p className="mt-0.5 font-display text-xs sm:text-sm font-bold text-white">
                            Websites · Reels · Meta Ads · WhatsApp Desk
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#6b5d50] dark:text-slate-400">
                        <span>Monthly Agency Funnel</span>
                        <span className="tabular-nums">Kashipur Local</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between rounded-lg border border-[#e6d8bd] bg-white px-3 py-2 text-xs dark:border-transparent dark:bg-[#111b33]">
                          <span className="text-[#473933] dark:text-slate-300">
                            Google &amp; Meta Reach
                          </span>
                          <span className="font-semibold text-[#35100f] tabular-nums dark:text-white">
                            12,400 / mo
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border border-[#e6d8bd] bg-white px-3 py-2 text-xs dark:border-transparent dark:bg-[#111b33]">
                          <span className="text-[#473933] dark:text-slate-300">
                            Catalogue &amp; Ad Leads
                          </span>
                          <span className="font-semibold text-[#8a6016] tabular-nums dark:text-sky-400">
                            118 / mo
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border border-[#e6d8bd] bg-white px-3 py-2 text-xs dark:border-transparent dark:bg-[#111b33]">
                          <span className="text-[#473933] dark:text-slate-300">
                            Confirmed Enquiries
                          </span>
                          <span className="font-semibold text-[#12733e] tabular-nums dark:text-emerald-400">
                            84 / mo
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#e6d8bd] pt-4 text-xs text-[#6b5d50] dark:border-white/10 dark:text-slate-400">
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#8a6016] dark:text-sky-400" aria-hidden="true" />
                  <span>Ads &amp; Local SEO</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#8a6016] dark:text-sky-400" aria-hidden="true" />
                  <span>Websites &amp; Reels</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#8a6016] dark:text-sky-400" aria-hidden="true" />
                  <span>WhatsApp Sync</span>
                </li>
                </ul>
              </div>
            </Tilt3D>
          </div>
        </div>

        {/* Full-Width 4-Column 3D Metric Slabs Below Hero Split */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Tilt3D maxTilt={6} scale={1.03} className="h-full">
            <div className="card-3d-slab flex h-full flex-col justify-center rounded-2xl border border-[#d9c39b] bg-[#35100f] p-5 text-white dark:border-white/10 dark:bg-[#0d1426]">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#f1d89b] dark:text-sky-400">
                01 · Coverage
              </span>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#f1d89b] tabular-nums sm:text-3xl dark:text-white">
                {BUSINESS_DEMOS.length}+
              </p>
              <p className="mt-1 text-xs font-medium text-[#e5d5c3] dark:text-slate-400">
                Interactive Industry Demos
              </p>
            </div>
          </Tilt3D>

          <Tilt3D maxTilt={6} scale={1.03} className="h-full">
            <div className="card-3d-slab flex h-full flex-col justify-center rounded-2xl border border-[#d9c39b] bg-[#35100f] p-5 text-white dark:border-white/10 dark:bg-[#0d1426]">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#f1d89b] dark:text-sky-400">
                02 · Capabilities
              </span>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#f1d89b] tabular-nums sm:text-3xl dark:text-white">
                9 Modules
              </p>
              <p className="mt-1 text-xs font-medium text-[#e5d5c3] dark:text-slate-400">
                Digital Growth Services
              </p>
            </div>
          </Tilt3D>

          <Tilt3D maxTilt={6} scale={1.03} className="h-full">
            <div className="card-3d-slab flex h-full flex-col justify-center rounded-2xl border border-[#d9c39b] bg-[#35100f] p-5 text-white dark:border-white/10 dark:bg-[#0d1426]">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#f1d89b] dark:text-sky-400">
                03 · Automation
              </span>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#f1d89b] tabular-nums sm:text-3xl dark:text-white">
                24/7 Live
              </p>
              <p className="mt-1 text-xs font-medium text-[#e5d5c3] dark:text-slate-400">
                Online Storefront &amp; Auto-Reply
              </p>
            </div>
          </Tilt3D>

          <Tilt3D maxTilt={6} scale={1.03} className="h-full">
            <div className="card-3d-slab flex h-full flex-col justify-center rounded-2xl border border-[#d9c39b] bg-[#35100f] p-5 text-white dark:border-white/10 dark:bg-[#0d1426]">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#f1d89b] dark:text-sky-400">
                04 · Trust
              </span>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#f1d89b] tabular-nums sm:text-3xl dark:text-white">
                100%
              </p>
              <p className="mt-1 text-xs font-medium text-[#e5d5c3] dark:text-slate-400">
                Transparent Monthly Reporting
              </p>
            </div>
          </Tilt3D>
        </div>
      </div>
    </section>
  );
}
