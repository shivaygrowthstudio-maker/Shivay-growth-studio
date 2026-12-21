import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  Globe,
  Instagram,
  Languages,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  Moon,
  Send,
  Sparkles,
  Square,
  Sun,
  TrendingUp,
  User,
  Volume2,
  VolumeX,
  Youtube,
} from 'lucide-react';
import {
  AGENCY_SERVICES,
  buildWhatsAppUrl,
  BUSINESS_DEMOS,
  Language,
  PRICING_PLANS,
  PROCESS_STEPS,
  STUDIO_EMAIL,
  STUDIO_HOURS,
  STUDIO_IMAGES,
  STUDIO_INSTAGRAM,
  STUDIO_INSTAGRAM_HANDLE,
  STUDIO_LOCATION,
  STUDIO_PHONE_ALT,
  STUDIO_PHONE_DISPLAY,
  STUDIO_YOUTUBE,
  STUDIO_YOUTUBE_HANDLE,
} from '../data/demos';
import { ThemeMode } from '../App';
import { Tilt3D } from './Tilt3D';

type HeroTab = 'ai-agent' | 'growth' | 'website' | 'whatsapp';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  onOpenWhatsappBot: () => void;
  onOpenPitchGuide: () => void;
}

interface BrowserSpeechRecognitionAlternative {
  transcript: string;
}

interface BrowserSpeechRecognitionResult {
  isFinal: boolean;
  0: BrowserSpeechRecognitionAlternative;
}

interface BrowserSpeechRecognitionEvent {
  results: ArrayLike<BrowserSpeechRecognitionResult>;
}

interface BrowserSpeechRecognitionErrorEvent {
  error: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}]/gu, ' ')
    .replace(/[·•|*_`#]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
  return URL.createObjectURL(blob);
}

type GeminiVoice = 'Kore' | 'Puck';

function buildVoiceAgentReply(textToSend: string): string {
  const lower = textToSend.toLowerCase();

  if (
    lower.includes('परिचय') ||
    lower.includes('intro') ||
    lower.includes('about') ||
    lower.includes('agency') ||
    lower.includes('shivay') ||
    lower.includes('शिवाय') ||
    lower.includes('कौन') ||
    lower.includes('क्या करते')
  ) {
    return `नमस्ते! Shivay Growth Studio काशीपुर की एक डिजिटल मार्केटिंग और वेब एजेंसी है। हम लोकल बिज़नेस के लिए 0% कमीशन वेबसाइट, सोशल मीडिया व रील्स, Meta और Google Ads, Google Maps SEO और 24×7 WhatsApp ऑटोमेशन बनाते हैं। हमारे पास ${BUSINESS_DEMOS.length} इंडस्ट्रीज़ के लाइव डेमो तैयार हैं!`;
  }

  if (
    lower.includes('price') ||
    lower.includes('cost') ||
    lower.includes('package') ||
    lower.includes('plan') ||
    lower.includes('starter') ||
    lower.includes('growth') ||
    lower.includes('premium') ||
    lower.includes('पैकेज') ||
    lower.includes('रेट') ||
    lower.includes('प्राइस') ||
    lower.includes('खर्च') ||
    lower.includes('फीस') ||
    lower.includes('बजट')
  ) {
    const planSummary = PRICING_PLANS.map(
      (p) => `${p.name} (${p.features.slice(0, 2).join(', ')})`
    ).join(' · ');
    return `हमारे 3 कस्टम मासिक पैकेज हैं — ${planSummary}। हर बिज़नेस के बजट के अनुसार कस्टम कोटेशन मिलता है, और वेबसाइट पर 0% कमीशन रहता है। फ्री कंसल्टेशन के लिए ${STUDIO_PHONE_DISPLAY} पर WhatsApp करें!`;
  }

  if (
    lower.includes('service') ||
    lower.includes('सर्विसेस') ||
    lower.includes('काम') ||
    lower.includes('ads') ||
    lower.includes('seo') ||
    lower.includes('reel') ||
    lower.includes('website') ||
    lower.includes('वेबसाइट') ||
    lower.includes('मार्केटिंग')
  ) {
    const topServices = AGENCY_SERVICES.slice(0, 6)
      .map((s) => s.title)
      .join(', ');
    return `हम 9 मुख्य डिजिटल ग्रोथ सर्विसेस देते हैं: ${topServices}, Branding & Creatives, Content & Reels Production और Monthly Reporting। नीचे Services सेक्शन में हर मॉड्यूल की पूरी डिटेल देख सकते हैं।`;
  }

  if (
    lower.includes('process') ||
    lower.includes('kaise') ||
    lower.includes('कैसे') ||
    lower.includes('start') ||
    lower.includes('शुरू')
  ) {
    const stepsText = PROCESS_STEPS.map((s) => `${s.number} ${s.title}`).join(' → ');
    return `काम शुरू करना बहुत आसान है — 4 आसान स्टेप्स: ${stepsText}। पहले आपकी फ्री Discovery Call होती है, फिर स्ट्रेटेजी बनती है और लाइव सेटअप शुरू हो जाता है।`;
  }

  if (lower.includes('foodcosta') || lower.includes('burger') || lower.includes('pizza') || lower.includes('shakes') || lower.includes('spiral')) {
    return 'FoodCosta Kashipur (Court Road, Opp. Judges Colony · 9411702508) पर Shakes, Special Pizza, Maggi, Sandwich, Spiral Potato (₹49) और Burger (₹39) ऑनलाइन ऑर्डर व WhatsApp चेकआउट लाइव डेमो 16 में उपलब्ध है!';
  }

  if (lower.includes('nalanda') || lower.includes('ias') || lower.includes('pcs') || lower.includes('ssc') || lower.includes('police') || lower.includes('army') || lower.includes('नालंदा')) {
    return 'NALANDA IAS KASHIPUR (Director: V.K. Shukla · M.D.: Abhishek Bhardwaj) में UPPCS, UKPCS, SSC, UK Police, High Court, Railway, CRPF, BSF, CISF और Army के बैच लाइव डेमो 13 में देखें!';
  }

  if (lower.includes('diksha') || lower.includes('दीक्षा') || lower.includes('tuition') || lower.includes('coaching') || lower.includes('कोचिंग') || lower.includes('class')) {
    return 'Diksha Classes (Est. 1994, Reg. UDYAM-UK-12-0052718) काशीपुर (Cheema Chauraha), जसपुर खुर्द और रुद्रपुर में State, CBSE व NIOS बोर्ड (Class 6 से 12) की प्रतिष्ठित कोचिंग है। अरुण सर: 9917243444, कंचन मैम: 6395740872। लाइव डेमो 9 में इसका पूरा पोर्टल देखें!';
  }

  if (lower.includes('aanchal') || lower.includes('bridal') || lower.includes('lehenga') || lower.includes('लहंगा') || lower.includes('आंचल') || lower.includes('gown') || lower.includes('गाउन')) {
    return 'Aanchal — The Designer Bridal Gallery (Main Market, Kashipur) में एक्सक्लूसिव ब्राइडल लहंगे, इंडो-वेस्टर्न कॉकटेल गाउन और VIP 1-on-1 ट्रायल रूम उपलब्ध हैं। लाइव डेमो 7 में पूरा ब्राइडल लुकबुक और ट्रायल अपॉइंटमेंट देखें!';
  }

  if (lower.includes('yash') || lower.includes('cloth') || lower.includes('saree') || lower.includes('साड़ी') || lower.includes('यश')) {
    return 'Yash Cloth House (Sugar Factory Road, Front of Vaishali Colony, Kashipur) में बनारसी सिल्क साड़ियां, ब्राइडल लहंगे और डिजाइनर सूट का ऑनलाइन कैटलॉग व फिटिंग बुकिंग लाइव डेमो 35 में देखें!';
  }

  if (lower.includes('real estate') || lower.includes('property') || lower.includes('plot') || lower.includes('मकान') || lower.includes('जमीन') || lower.includes('प्रॉपर्टी')) {
    return 'Property & Plot Listing (Buy, Sell, Rent) के लिए काशीपुर के वेरिफाइड घर, प्लॉट, दुकानें, लाइव होम लोन EMI कैलकुटर और साइट विज़िट बुकिंग पोर्टल लाइव डेमो 33 में उपलब्ध है।';
  }

  if (lower.includes('home') || lower.includes('ac') || lower.includes('plumber') || lower.includes('electrician') || lower.includes('cleaning')) {
    return 'Shivay HomeCare Services (डेमो 34) में AC सर्विस (₹499), इलेक्ट्रिशियन, प्लंबर और होम डीप क्लीनिंग के लिए 60-मिनट एक्सप्रेस WhatsApp बुकिंग सिस्टम उपलब्ध है!';
  }

  if (lower.includes('doctor') || lower.includes('clinic') || lower.includes('hospital') || lower.includes('dental') || lower.includes('medical') || lower.includes('pharmacy') || lower.includes('अस्पताल') || lower.includes('दवा')) {
    return 'हेल्थकेयर और फार्मेसी के लिए हमारे पास SmileCare Dental, Prime Multi-Specialty Hospital और Madaan Medicose के लाइव डेमो हैं जिनमें OPD अपॉइंटमेंट और दवा रिफिल अलर्ट मिलते हैं।';
  }

  if (lower.includes('salon') || lower.includes('parlour') || lower.includes('gym') || lower.includes('fitness') || lower.includes('सैलून') || lower.includes('जिम')) {
    return 'सैलून व फिटनेस के लिए Glamour Studio Unisex Salon (डेमो 24) और Herculis Gym (डेमो 21) लाइव हैं, जहाँ से कस्टमर टाइम स्लॉट और मेंबरशिप ट्रायल सीधे WhatsApp पर बुक करते हैं।';
  }

  if (lower.includes('restaurant') || lower.includes('food') || lower.includes('tiffin') || lower.includes('bakery') || lower.includes('cake') || lower.includes('grocery') || lower.includes('खाना') || lower.includes('टिफिन') || lower.includes('केक')) {
    return 'फूड, बेकरी, टिफिन और ग्रोसरी बिज़नेस के लिए हमारे पास Zomato जैसा 0% कमीशन डिजिटल मेन्यू, Devidass Bakery, Tiwari Ji Tiffin, Shivay Since 1964 और FoodCosta जैसे लाइव डेमो उपलब्ध हैं!';
  }

  if (lower.includes('location') || lower.includes('office') || lower.includes('पता') || lower.includes('address') || lower.includes('time') || lower.includes('timing') || lower.includes('समय')) {
    return `हमारा ऑफिस ${STUDIO_LOCATION} में स्थित है। खुलने का समय: ${STUDIO_HOURS}।`;
  }

  if (lower.includes('contact') || lower.includes('phone') || lower.includes('whatsapp') || lower.includes('call') || lower.includes('नंबर') || lower.includes('संपर्क') || lower.includes('email')) {
    return `आप WhatsApp Business ${STUDIO_PHONE_DISPLAY}, कॉल नंबर ${STUDIO_PHONE_ALT} या ईमेल ${STUDIO_EMAIL} पर सीधे संपर्क कर सकते हैं।`;
  }

  // Dynamic match across all demos
  const matchedDemo = BUSINESS_DEMOS.find((demo) => {
    const words = lower.split(/\s+/).filter((w) => w.length >= 3);
    const haystack = `${demo.name} ${demo.business} ${demo.categoryLabel} ${demo.tagline}`.toLowerCase();
    return words.some((word) => haystack.includes(word));
  });

  if (matchedDemo) {
    return `लाइव डेमो ${matchedDemo.id} — ${matchedDemo.business} (${matchedDemo.location}): ${matchedDemo.tagline}। इसकी मुख्य सुविधाएं हैं: ${matchedDemo.features.join(', ')}। नीचे "लाइव डेमो" सेक्शन में इसे खोलकर टेस्ट कर सकते हैं!`;
  }

  return `बहुत बढ़िया सवाल! Shivay Growth Studio आपके बिज़नेस के लिए 0% कमीशन वेबसाइट, Meta व Google Ads, Local SEO और 24×7 WhatsApp Automation सेटअप करती है। आप पैकेज, किसी भी डेमो (Diksha, Nalanda IAS, FoodCosta, Aanchal, Property) या हमारे काशीपुर ऑफिस के बारे में बोलकर या लिखकर पूछ सकते हैं!`;
}

const STUDIO_TABS: { id: HeroTab; label: string; shortLabel: string; icon: typeof Globe }[] = [
  { id: 'ai-agent', label: 'Voice AI Agent', shortLabel: 'AI Agent', icon: Bot },
  { id: 'growth', label: 'Growth', shortLabel: 'Growth', icon: TrendingUp },
  { id: 'website', label: 'Website', shortLabel: 'Site', icon: Globe },
  { id: 'whatsapp', label: 'WhatsApp', shortLabel: 'Bot', icon: MessageSquare },
];

export function HeroSection({
  language,
  onChangeLanguage,
  theme,
  onChangeTheme,
  onOpenWhatsappBot,
  onOpenPitchGuide,
}: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<HeroTab>('ai-agent');
  const [heroImgError, setHeroImgError] = useState(false);
  const [agentInput, setAgentInput] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [selectedVoice, setSelectedVoice] = useState<GeminiVoice>('Kore');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [loadingAudioMsgId, setLoadingAudioMsgId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isAgentThinking, setIsAgentThinking] = useState(false);
  const [voiceStatusNote, setVoiceStatusNote] = useState<string | null>(null);
  const [agentMessages, setAgentMessages] = useState<{ id: string; sender: 'bot' | 'user'; text: string }[]>([
    {
      id: 'h-1',
      sender: 'bot',
      text: 'नमस्ते! 🙏 मैं Shivay Growth Studio का बोलने वाला Live AI Agent हूँ। माइक दबाकर बोलें या टाइप करें — Website, पैकेज, WhatsApp Bot या किसी भी डेमो (Diksha, Nalanda IAS, FoodCosta, Aanchal, Property) की पूरी जानकारी तुरंत Gemini की असली आवाज़ में सुनें!',
    },
  ]);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ttsCacheRef = useRef<Map<string, string>>(new Map());
  const ttsReqIdRef = useRef(0);
  const silenceTimerRef = useRef<number | null>(null);
  const maxListenTimerRef = useRef<number | null>(null);
  const latestTranscriptRef = useRef('');

  const speechRecognitionSupported = getSpeechRecognitionCtor() !== null;

  function clearListenTimers() {
    if (silenceTimerRef.current !== null) {
      window.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (maxListenTimerRef.current !== null) {
      window.clearTimeout(maxListenTimerRef.current);
      maxListenTimerRef.current = null;
    }
  }

  function stopSpeaking() {
    ttsReqIdRef.current += 1;
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {
        // Ignore media reset quirk
      }
      audioRef.current = null;
    }
    setLoadingAudioMsgId(null);
    setIsSpeaking(false);
    setSpeakingMsgId(null);
  }

  async function speakText(rawText: string, msgId?: string, voiceOverride?: GeminiVoice) {
    const spokenText = cleanTextForSpeech(rawText);
    if (!spokenText) return;

    stopSpeaking();
    setVoiceStatusNote(null);

    const reqId = ttsReqIdRef.current;
    const voice = voiceOverride ?? selectedVoice;
    const cacheKey = `${voice}:${spokenText}`;

    const playUrl = async (url: string) => {
      if (ttsReqIdRef.current !== reqId) return;

      const audio = new Audio(url);
      audioRef.current = audio;

      audio.onended = () => {
        if (ttsReqIdRef.current !== reqId) return;
        audioRef.current = null;
        setIsSpeaking(false);
        setSpeakingMsgId(null);
      };
      audio.onerror = () => {
        if (ttsReqIdRef.current !== reqId) return;
        audioRef.current = null;
        setIsSpeaking(false);
        setSpeakingMsgId(null);
        setVoiceStatusNote('Gemini ऑडियो प्ले करने में दिक्कत आई — दोबारा "सुनें" दबाएँ।');
      };

      try {
        await audio.play();
        if (ttsReqIdRef.current !== reqId) {
          audio.pause();
          return;
        }
        setLoadingAudioMsgId(null);
        setIsSpeaking(true);
        setSpeakingMsgId(msgId ?? null);
      } catch {
        if (ttsReqIdRef.current !== reqId) return;
        audioRef.current = null;
        setLoadingAudioMsgId(null);
        setIsSpeaking(false);
        setSpeakingMsgId(null);
        setVoiceStatusNote('आवाज़ सुनने के लिए मैसेज के नीचे "सुनें" बटन टैप करें।');
      }
    };

    const cachedUrl = ttsCacheRef.current.get(cacheKey);
    if (cachedUrl) {
      await playUrl(cachedUrl);
      return;
    }

    setLoadingAudioMsgId(msgId ?? null);
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: spokenText, voice }),
      });

      if (ttsReqIdRef.current !== reqId) return;

      if (!response.ok) {
        let errMessage = 'Gemini आवाज़ अभी उपलब्ध नहीं है — कृपया थोड़ी देर बाद दोबारा कोशिश करें।';
        try {
          const errData = (await response.json()) as { error?: string };
          if (errData?.error && response.status === 429) {
            errMessage = 'बहुत ज़्यादा रिक्वेस्ट आई हैं — कुछ सेकंड रुककर दोबारा सुनें।';
          }
        } catch {
          // Keep default Hinglish message
        }
        setLoadingAudioMsgId(null);
        setVoiceStatusNote(errMessage);
        return;
      }

      const data = (await response.json()) as { audioBase64?: string; mimeType?: string };
      if (!data.audioBase64) {
        setLoadingAudioMsgId(null);
        setVoiceStatusNote('Gemini ऑडियो प्राप्त नहीं हुआ — कृपया दोबारा कोशिश करें।');
        return;
      }

      const blobUrl = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
      ttsCacheRef.current.set(cacheKey, blobUrl);
      await playUrl(blobUrl);
    } catch {
      if (ttsReqIdRef.current !== reqId) return;
      setLoadingAudioMsgId(null);
      setVoiceStatusNote('Gemini वॉइस सर्वर से संपर्क नहीं हो पाया — इंटरनेट जाँचकर दोबारा प्रयास करें।');
    }
  }

  useEffect(() => {
    const cache = ttsCacheRef.current;
    return () => {
      ttsReqIdRef.current += 1;
      clearListenTimers();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore
        }
      }
      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {
          // Ignore
        }
        audioRef.current = null;
      }
      for (const url of cache.values()) {
        URL.revokeObjectURL(url);
      }
      cache.clear();
    };
  }, []);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [agentMessages]);

  useEffect(() => {
    if (activeTab !== 'ai-agent') {
      stopSpeaking();
      clearListenTimers();
      if (recognitionRef.current && isListening) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore
        }
        setIsListening(false);
      }
    }
  }, [activeTab, isListening]);

  async function handleSendHeroAgent(overrideText?: string, forceSpeak?: boolean) {
    const textToSend = (overrideText ?? agentInput).trim();
    if (!textToSend || isAgentThinking) return;

    setVoiceStatusNote(null);
    const now = Date.now();
    const userMsg = { id: `u-${now}`, sender: 'user' as const, text: textToSend };
    const recentHistory = agentMessages
      .slice(-12)
      .map((m) => ({ sender: m.sender, text: m.text }));

    setAgentMessages((prev) => [...prev, userMsg]);
    setAgentInput('');
    setIsAgentThinking(true);

    let reply = '';
    try {
      const response = await fetch('/api/voice-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          language,
          history: recentHistory,
        }),
      });

      if (response.ok) {
        const data = (await response.json()) as { reply?: string };
        if (typeof data.reply === 'string' && data.reply.trim()) {
          reply = data.reply.trim();
        }
      }
    } catch {
      // Fallback to instant local studio reply when offline or static hosting is used
    }

    if (!reply) {
      reply = buildVoiceAgentReply(textToSend);
    }

    const botId = `b-${Date.now()}`;
    const botMsg = { id: botId, sender: 'bot' as const, text: reply };
    setAgentMessages((prev) => [...prev, botMsg]);
    setIsAgentThinking(false);

    if (forceSpeak ?? voiceEnabled) {
      speakText(reply, botId);
    }
  }

  function finalizeVoiceCapture() {
    clearListenTimers();
    const captured = latestTranscriptRef.current.trim();
    latestTranscriptRef.current = '';
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore
    }
    setIsListening(false);
    if (captured) {
      void handleSendHeroAgent(captured, true);
    }
  }

  function toggleVoiceInput() {
    if (isListening) {
      finalizeVoiceCapture();
      return;
    }

    const SpeechRecognitionClass = getSpeechRecognitionCtor();
    if (!SpeechRecognitionClass) {
      setVoiceStatusNote('माइक वॉइस इनपुट Chrome/Android ब्राउज़र में सपोर्टेड है। आप नीचे लिखकर या चिप दबाकर भी जवाब सुन सकते हैं!');
      return;
    }

    stopSpeaking();
    clearListenTimers();
    latestTranscriptRef.current = '';
    setVoiceStatusNote(null);

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.interimResults = true;
      recognition.continuous = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        // Allow up to 60 seconds of uninterrupted speaking time
        maxListenTimerRef.current = window.setTimeout(() => {
          finalizeVoiceCapture();
        }, 60_000);
      };

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          const res = event.results[i];
          if (res?.[0]?.transcript) {
            transcript += `${res[0].transcript} `;
          }
        }
        const cleaned = transcript.replace(/\s+/g, ' ').trim();
        if (cleaned) {
          latestTranscriptRef.current = cleaned;
          setAgentInput(cleaned);
          // Reset silence auto-send timer so brief pauses never cut off speech
          if (silenceTimerRef.current !== null) {
            window.clearTimeout(silenceTimerRef.current);
          }
          silenceTimerRef.current = window.setTimeout(() => {
            finalizeVoiceCapture();
          }, 2800);
        }
      };

      recognition.onerror = (event) => {
        clearListenTimers();
        setIsListening(false);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setVoiceStatusNote('कृपया माइक की अनुमति (Microphone Permission) दें ताकि बोलकर सवाल पूछ सकें।');
        } else if (event.error === 'no-speech') {
          setVoiceStatusNote('कोई आवाज़ सुनाई नहीं दी — माइक दबाकर फिर से बोलें।');
        } else if (event.error !== 'aborted') {
          setVoiceStatusNote('वॉइस पहचान पूरी नहीं हो सकी — कृपया दोबारा बोलें या टाइप करें।');
        }
      };

      recognition.onend = () => {
        const pending = latestTranscriptRef.current.trim();
        clearListenTimers();
        setIsListening(false);
        if (pending) {
          latestTranscriptRef.current = '';
          void handleSendHeroAgent(pending, true);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      clearListenTimers();
      setIsListening(false);
      setVoiceStatusNote('इस ब्राउज़र में माइक स्टार्ट नहीं हो पाया। नीचे दिए चिप या टाइपिंग से पूछें और सुनें!');
    }
  }

  const whatsappDirect = buildWhatsAppUrl(
    'Hello Shivay Growth Studio! I want a free consultation for my local business.'
  );

  return (
    <section
      id="home"
      className="relative scroll-mt-16 overflow-hidden border-b border-[#e6d8bd] pt-10 pb-16 sm:pt-18 sm:pb-24 dark:border-white/10"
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

            <div className="mt-7 flex flex-wrap items-center gap-3.5">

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

          {/* Right Column: Flat Interactive Studio System Preview (no 3D) */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#d9c39b] bg-white p-5 shadow-lg sm:p-6 dark:border-white/15 dark:bg-[#0d1426]">
              <div>
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#e6d8bd] pb-3 sm:items-center dark:border-white/10">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#6b5d50] dark:text-slate-400">
                        Interactive System Preview
                      </p>
                      <p className="mt-0.5 font-display text-base font-bold text-[#35100f] dark:text-white">
                        Live AI Agent &amp; Digital Stack
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Kashipur Studio</span>
                    </span>
                  </div>

                  {/* Mode Tabs at top */}
                  <div
                    role="tablist"
                    aria-label="System preview modes"
                    className="no-scrollbar mt-3.5 grid grid-cols-4 gap-1 rounded-lg bg-[#f6efe2] p-1 dark:bg-[#070b14]"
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
                          className={`flex min-h-10 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-md px-1.5 py-1.5 text-[11px] font-medium transition-colors duration-150 sm:flex-row sm:gap-1 sm:px-2 sm:py-2 sm:text-xs ${
                            active
                              ? 'bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white font-bold shadow-xs'
                              : 'text-[#5b4d42] hover:text-[#35100f] dark:text-slate-400 dark:hover:text-slate-200'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="sm:hidden">{tab.shortLabel}</span>
                          <span className="hidden truncate sm:inline">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3.5 rounded-xl border border-[#e6d8bd] bg-[#faf5ec] p-4 dark:border-white/10 dark:bg-[#090f1d]">
                    {activeTab === 'ai-agent' && (
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6b5d50] dark:text-slate-400">
                          <span className="flex items-center gap-1.5 font-bold text-[#35100f] dark:text-sky-300">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                isListening
                                  ? 'bg-red-500 animate-ping'
                                  : isSpeaking || loadingAudioMsgId !== null
                                    ? 'bg-amber-500 animate-pulse'
                                    : 'bg-emerald-500 animate-pulse'
                              }`}
                            />
                            <span>Shivay AI · Gemini Voice</span>
                          </span>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                const nextVoice: GeminiVoice = selectedVoice === 'Kore' ? 'Puck' : 'Kore';
                                setSelectedVoice(nextVoice);
                                if (isSpeaking && speakingMsgId) {
                                  const msg = agentMessages.find((m) => m.id === speakingMsgId);
                                  if (msg) void speakText(msg.text, msg.id, nextVoice);
                                }
                              }}
                              title="Switch Gemini Voice (Kore / Puck)"
                              className="inline-flex items-center gap-1 rounded-full border border-[#d9c39b] bg-white px-2 py-0.5 text-[10px] font-bold text-[#35100f] hover:border-amber-500 dark:border-white/15 dark:bg-[#111b33] dark:text-sky-300"
                            >
                              <span>{selectedVoice === 'Kore' ? 'Kore' : 'Puck'}</span>
                            </button>
                            {(isSpeaking || loadingAudioMsgId !== null) && (
                              <button
                                type="button"
                                onClick={stopSpeaking}
                                className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-[#8a6016] hover:bg-amber-500/25 dark:text-amber-300"
                              >
                                <Square className="h-2.5 w-2.5 fill-current" />
                                <span>रोकें</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                if (voiceEnabled) {
                                  stopSpeaking();
                                  setVoiceEnabled(false);
                                } else {
                                  setVoiceEnabled(true);
                                  const lastBot = [...agentMessages].reverse().find((m) => m.sender === 'bot');
                                  if (lastBot) void speakText(lastBot.text, lastBot.id);
                                }
                              }}
                              aria-pressed={voiceEnabled}
                              title={voiceEnabled ? 'Gemini Voice Auto-Speak On (Click to Mute)' : 'Muted (Click to Enable Gemini Voice)'}
                              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold transition-colors ${
                                voiceEnabled
                                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300'
                                  : 'border-slate-300 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-white/15 dark:bg-white/5 dark:text-slate-300'
                              }`}
                            >
                              {voiceEnabled ? (
                                <>
                                  <Volume2 className="h-3 w-3" />
                                  <span>बोलना चालू</span>
                                </>
                              ) : (
                                <>
                                  <VolumeX className="h-3 w-3" />
                                  <span>म्यूट</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        <div
                          ref={chatScrollRef}
                          className="max-h-[240px] space-y-2 overflow-y-auto pr-1 sm:max-h-[260px]"
                        >
                          {agentMessages.map((msg) => {
                            const isThisSpeaking = isSpeaking && speakingMsgId === msg.id;
                            const isThisLoading = loadingAudioMsgId === msg.id;
                            return (
                              <div
                                key={msg.id}
                                className={`flex gap-1.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                              >
                                {msg.sender === 'bot' && (
                                  <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#35100f] text-[10px] font-bold text-[#f5dfb1] dark:bg-blue-600 dark:text-white">
                                    AI
                                  </div>
                                )}
                                <div
                                  className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                                    msg.sender === 'user'
                                      ? 'rounded-br-none bg-[#35100f] text-[#f5dfb1] dark:bg-blue-600 dark:text-white'
                                      : 'rounded-bl-none border border-[#e6d8bd] bg-white text-[#211715] shadow-xs dark:border-white/10 dark:bg-[#111b33] dark:text-slate-200'
                                  }`}
                                >
                                  <p>{msg.text}</p>
                                  {msg.sender === 'bot' && (
                                    <div className="mt-1.5 flex items-center justify-end gap-2 border-t border-[#f0e5cf] pt-1 dark:border-white/10">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          isThisSpeaking || isThisLoading
                                            ? stopSpeaking()
                                            : void speakText(msg.text, msg.id)
                                        }
                                        className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#8a6016] hover:underline dark:text-sky-300"
                                      >
                                        {isThisLoading ? (
                                          <>
                                            <Loader2 className="h-3 w-3 animate-spin" />
                                            <span>आवाज़ बन रही...</span>
                                          </>
                                        ) : isThisSpeaking ? (
                                          <>
                                            <Square className="h-2.5 w-2.5 fill-current" />
                                            <span>रोकें</span>
                                          </>
                                        ) : (
                                          <>
                                            <Volume2 className="h-3 w-3" />
                                            <span>सुनें</span>
                                          </>
                                        )}
                                      </button>
                                    </div>
                                  )}
                                </div>
                                {msg.sender === 'user' && (
                                  <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#8a6016] text-[10px] font-bold text-white">
                                    <User className="h-3 w-3" />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                          {isAgentThinking && (
                            <div className="flex items-center gap-1.5 justify-start">
                              <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#35100f] text-[10px] font-bold text-[#f5dfb1] dark:bg-blue-600 dark:text-white">
                                AI
                              </div>
                              <div className="rounded-xl rounded-bl-none border border-[#e6d8bd] bg-white px-3 py-2 text-xs text-[#6b5d50] shadow-xs dark:border-white/10 dark:bg-[#111b33] dark:text-slate-300">
                                <span className="inline-flex items-center gap-1.5">
                                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8a6016] dark:bg-sky-400" />
                                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8a6016] [animation-delay:120ms] dark:bg-sky-400" />
                                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8a6016] [animation-delay:240ms] dark:bg-sky-400" />
                                  <span className="ml-1">जवाब तैयार हो रहा है...</span>
                                </span>
                              </div>
                            </div>
                          )}
                        </div>

                        {voiceStatusNote && (
                          <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-[#7a500d] dark:text-amber-300">
                            {voiceStatusNote}
                          </p>
                        )}

                        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 pt-1">
                          {[
                            { label: '🎙️ पूरा परिचय सुनें', query: 'Shivay Growth Studio का पूरा परिचय बताएं' },
                            { label: '💰 पैकेज व रेट', query: 'पैकेज और रेट की पूरी जानकारी दें' },
                            { label: '🌐 सर्विसेस', query: 'आप कौन-कौन सी सर्विसेस देते हैं' },
                            { label: '📚 कोचिंग डेमो', query: 'Diksha Classes और Nalanda IAS डेमो बताएं' },
                            { label: '🍔 FoodCosta / शॉप', query: 'FoodCosta और Aanchal Property डेमो बताएं' },
                            { label: '📞 संपर्क व पता', query: 'ऑफिस का पता और संपर्क नंबर बताएं' },
                          ].map((chip) => (
                            <button
                              key={chip.label}
                              type="button"
                              onClick={() => handleSendHeroAgent(chip.query, true)}
                              className="min-h-8 shrink-0 whitespace-nowrap rounded-full border border-[#d9c39b] bg-white px-3 py-1 text-[11px] font-semibold text-[#35100f] transition-colors hover:border-amber-500 hover:bg-amber-50 dark:border-white/10 dark:bg-[#111b33] dark:text-slate-200"
                            >
                              {chip.label}
                            </button>
                          ))}
                        </div>

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleSendHeroAgent();
                          }}
                          className="flex items-center gap-1.5 border-t border-[#e6d8bd] pt-2.5 dark:border-white/10"
                        >
                          <button
                            type="button"
                            onClick={toggleVoiceInput}
                            aria-pressed={isListening}
                            title={
                              speechRecognitionSupported
                                ? isListening
                                  ? 'सुनना बंद करें'
                                  : 'माइक दबाकर बोलकर पूछें'
                                : 'बोलकर पूछें'
                            }
                            className={`inline-flex h-10 shrink-0 items-center justify-center gap-1 rounded-lg px-3 text-xs font-bold shadow-xs transition-colors ${
                              isListening
                                ? 'bg-red-600 text-white animate-pulse'
                                : 'border border-[#d9c39b] bg-amber-50 text-[#35100f] hover:bg-amber-100 dark:border-blue-500/40 dark:bg-blue-950/60 dark:text-sky-300 dark:hover:bg-blue-900/60'
                            }`}
                          >
                            {isListening ? (
                              <>
                                <MicOff className="h-4 w-4" />
                                <span>सुन रहा...</span>
                              </>
                            ) : (
                              <>
                                <Mic className="h-4 w-4" />
                                <span className="hidden sm:inline">बोलें</span>
                              </>
                            )}
                          </button>

                          <input
                            type="text"
                            value={agentInput}
                            onChange={(e) => setAgentInput(e.target.value)}
                            placeholder={isListening ? 'बोलिए, मैं सुन रहा हूँ...' : 'बोलकर या लिखकर कुछ भी पूछें...'}
                            aria-label="Ask Shivay Voice AI Agent"
                            className="h-10 min-w-0 flex-1 rounded-lg border border-[#e6d8bd] bg-white px-2.5 text-sm text-[#211715] placeholder:text-[#8d7d6e] focus:border-[#8a6016] focus:outline-none sm:text-xs dark:border-white/10 dark:bg-[#070b14] dark:text-white dark:focus:border-blue-500"
                          />
                          <button
                            type="submit"
                            disabled={isAgentThinking}
                            aria-label="Send to AI Agent"
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#35100f] text-[#f5dfb1] shadow-xs hover:bg-[#4d1816] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500"
                          >
                            <Send className="h-4 w-4" />
                          </button>
                          <a
                            href={whatsappDirect}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Chat on WhatsApp"
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#128c4b] text-white hover:bg-[#0f7540]"
                          >
                            <MessageSquare className="h-4 w-4" />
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
                          <div className="mb-2.5 overflow-hidden rounded-lg border border-[#e6d8bd] dark:border-white/10">
                            <img
                              src={STUDIO_IMAGES.weekendKitchenBanner}
                              alt="Weekend Kitchen banner preview"
                              loading="lazy"
                              decoding="async"
                              className="aspect-video w-full bg-[#121c17] object-contain"
                            />
                          </div>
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
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#e6d8bd] shadow-md dark:border-white/10">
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
                        <div className="absolute inset-x-0 bottom-0 p-3 text-white">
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
