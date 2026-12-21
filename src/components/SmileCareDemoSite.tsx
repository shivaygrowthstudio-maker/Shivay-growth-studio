import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Bot,
  Calendar,
  Clock,
  Loader2,
  MapPin,
  Mic,
  MicOff,
  Phone,
  Send,
  Sparkles,
  Square,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface SmileCareDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    patientName: string,
    summary: string
  ) => void;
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
type GeminiVoice = 'Kore' | 'Puck';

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

const SERVICES_LIST = [
  { title: 'Dental Checkup', price: '₹299', desc: 'Professional cleaning and oral hygiene care to help maintain healthy teeth.' },
  { title: 'Teeth Cleaning', price: '₹599', desc: 'Oral health assessment and professional plaque removal.' },
  { title: 'Teeth Whitening', price: '₹1,499', desc: 'Professional whitening consultation and cosmetic treatment options.' },
  { title: 'Braces & Aligners', price: '₹15,000+', desc: 'Orthodontic consultation for teeth alignment and bite correction.' },
  { title: 'Dental Implants', price: '₹8,000+', desc: 'Consultation for tooth replacement and implant treatment options.' },
  { title: 'Root Canal', price: '₹2,500+', desc: 'Dental evaluation and treatment for damaged or infected teeth.' },
];

const DOCTORS_LIST = [
  { name: 'Dr. Rahul Sharma', qual: 'BDS, MDS | Senior Dentist', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600' },
  { name: 'Dr. Priya Verma', qual: 'BDS | Cosmetic Dentist', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600' },
  { name: 'Dr. Amit Kumar', qual: 'BDS, MDS | Orthodontist', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600' },
];

const AI_QUICK_CHIPS = [
  { label: '🦷 ट्रीटमेंट व फीस', query: 'सभी डेंटल ट्रीटमेंट और उनकी शुरुआती फीस बताइए।' },
  { label: '👨‍⚕️ डॉक्टर टीम', query: 'SmileCare Dental Clinic में कौन-कौन से डॉक्टर उपलब्ध हैं?' },
  { label: '😣 दांत दर्द हो रहा है', query: 'मेरे दांत में हल्का दर्द हो रहा है, मुझे क्या करना चाहिए?' },
  { label: '✨ टीथ व्हाइटनिंग', query: 'Teeth Whitening और Cleaning में कितना खर्च और समय लगता है?' },
  { label: '😁 ब्रेसेस व अलाइनर्स', query: 'Braces और Aligners की शुरुआत कितने से होती है और कौन से डॉक्टर देखते हैं?' },
  { label: '🕒 क्लिनिक टाइमिंग', query: 'क्लिनिक का समय, पता और फोन नंबर बताइए।' },
];

function buildOfflineClinicReply(query: string): string {
  const lower = query.toLowerCase();
  if (lower.includes('doctor') || lower.includes('डॉक्टर') || lower.includes('rahul') || lower.includes('priya') || lower.includes('amit')) {
    return 'SmileCare Dental Clinic में हमारे 3 अनुभवी डॉक्टर हैं: Dr. Rahul Sharma (BDS, MDS — Senior Dentist), Dr. Priya Verma (BDS — Cosmetic Dentist) और Dr. Amit Kumar (BDS, MDS — Orthodontist)। अपॉइंटमेंट के लिए आप नीचे दिए गए फॉर्म से सीधे बुकिंग कर सकते हैं।';
  }
  if (lower.includes('time') || lower.includes('timing') || lower.includes('address') || lower.includes('पता') || lower.includes('समय') || lower.includes('number') || lower.includes('फोन')) {
    return 'SmileCare Dental Clinic का पता है Main Market, Your City, India। क्लिनिक सोमवार से शनिवार सुबह 9 बजे से रात 8 बजे तक खुला रहता है। आप +91 98765 43210 पर कॉल या WhatsApp कर सकते हैं।';
  }
  if (lower.includes('pain') || lower.includes('दर्द') || lower.includes('root canal') || lower.includes('rct') || lower.includes('swelling') || lower.includes('सूजन')) {
    return 'दांत में दर्द या सूजन होने पर कृपया गुनगुने नमक के पानी से हल्का कुल्ला करें और बहुत ठंडी या गर्म चीज़ों से बचें। सही जांच और बिना दर्द वाले इलाज के लिए Dr. Rahul Sharma से मिलने का अपॉइंटमेंट बुक करें। Dental Checkup की फीस ₹299 और Root Canal ₹2,500 से शुरू होता है।';
  }
  if (lower.includes('white') || lower.includes('clean') || lower.includes('व्हाइट') || lower.includes('क्लीन') || lower.includes('सफाई')) {
    return 'SmileCare Dental Clinic में Teeth Cleaning ₹599 से और Teeth Whitening ₹1,499 से शुरू होता है। हमारी Cosmetic Dentist Dr. Priya Verma आपकी स्माइल के अनुसार सुरक्षित ट्रीटमेंट सलाह देंगी।';
  }
  if (lower.includes('brace') || lower.includes('aligner') || lower.includes('ब्रेसेस') || lower.includes('अलाइनर') || lower.includes('implant')) {
    return 'Braces और Aligners की शुरुआत ₹15,000 से और Dental Implants की शुरुआत ₹8,000 से होती है। Orthodontist Dr. Amit Kumar जांच के बाद आपको सटीक प्लान और समय बताएंगे।';
  }
  return 'SmileCare Dental Clinic में Dental Checkup ₹299, Teeth Cleaning ₹599, Teeth Whitening ₹1,499, Root Canal ₹2,500+, Dental Implants ₹8,000+ और Braces & Aligners ₹15,000+ से उपलब्ध हैं। आप सोमवार से शनिवार सुबह 9 से रात 8 बजे के बीच +91 98765 43210 पर या नीचे अपॉइंटमेंट फॉर्म से स्लॉट बुक कर सकते हैं।';
}

export function SmileCareDemoSite({ onSubmitToBot }: SmileCareDemoSiteProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Dental Checkup');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [successToast, setSuccessToast] = useState('');

  // SmileCare AI Dental Assistant state
  const [aiInput, setAiInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [selectedVoice, setSelectedVoice] = useState<GeminiVoice>('Kore');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [loadingAudioMsgId, setLoadingAudioMsgId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [aiStatusNote, setAiStatusNote] = useState<string | null>(null);
  const [aiMessages, setAiMessages] = useState<{ id: string; sender: 'bot' | 'user'; text: string }[]>([
    {
      id: 'sc-1',
      sender: 'bot',
      text: 'नमस्ते! मैं SmileCare Dental Clinic की AI Dental Assistant हूँ। दांतों के किसी भी सवाल, ट्रीटमेंट फीस, डॉक्टर टीम या अपॉइंटमेंट टाइमिंग के बारे में माइक दबाकर बोलें या लिखकर पूछें — मैं तुरंत Gemini की असली आवाज़ में जवाब दूँगी!',
    },
  ]);

  const aiScrollRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ttsCacheRef = useRef<Map<string, string>>(new Map());
  const ttsReqIdRef = useRef(0);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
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
    setAiStatusNote(null);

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
        setAiStatusNote('ऑडियो प्ले करने में दिक्कत आई — कृपया दोबारा "सुनें" दबाएँ।');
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
        setAiStatusNote('आवाज़ सुनने के लिए मैसेज के नीचे "सुनें" बटन टैप करें।');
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
        setLoadingAudioMsgId(null);
        setAiStatusNote('Gemini आवाज़ अभी उपलब्ध नहीं है — कृपया थोड़ी देर बाद दोबारा कोशिश करें।');
        return;
      }

      const data = (await response.json()) as { audioBase64?: string; mimeType?: string };
      if (!data.audioBase64) {
        setLoadingAudioMsgId(null);
        setAiStatusNote('Gemini ऑडियो प्राप्त नहीं हुआ — कृपया दोबारा कोशिश करें।');
        return;
      }

      const blobUrl = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
      ttsCacheRef.current.set(cacheKey, blobUrl);
      await playUrl(blobUrl);
    } catch {
      if (ttsReqIdRef.current !== reqId) return;
      setLoadingAudioMsgId(null);
      setAiStatusNote('वॉइस सर्वर से संपर्क नहीं हो पाया — इंटरनेट जाँचकर दोबारा प्रयास करें।');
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
    if (aiScrollRef.current) {
      aiScrollRef.current.scrollTop = aiScrollRef.current.scrollHeight;
    }
  }, [aiMessages]);

  async function handleAskClinicAi(overrideText?: string, forceSpeak?: boolean) {
    const query = (overrideText ?? aiInput).trim();
    if (!query || isAiThinking) return;

    setAiStatusNote(null);
    const userMsg = { id: `sc-u-${Date.now()}`, sender: 'user' as const, text: query };
    const recentHistory = aiMessages.slice(-12).map((m) => ({ sender: m.sender, text: m.text }));

    setAiMessages((prev) => [...prev, userMsg]);
    setAiInput('');
    setIsAiThinking(true);

    let reply = '';
    try {
      const response = await fetch('/api/smilecare-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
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
      // Fallback to verified offline clinic facts
    }

    if (!reply) {
      reply = buildOfflineClinicReply(query);
    }

    const botId = `sc-b-${Date.now()}`;
    setAiMessages((prev) => [...prev, { id: botId, sender: 'bot', text: reply }]);
    setIsAiThinking(false);

    if (forceSpeak ?? voiceEnabled) {
      void speakText(reply, botId);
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
      void handleAskClinicAi(captured, true);
    }
  }

  function toggleVoiceInput() {
    if (isListening) {
      finalizeVoiceCapture();
      return;
    }

    const SpeechRecognitionClass = getSpeechRecognitionCtor();
    if (!SpeechRecognitionClass) {
      setAiStatusNote('माइक वॉइस इनपुट Chrome/Android ब्राउज़र में सपोर्टेड है। नीचे टाइप या चिप टैप करके पूछें!');
      return;
    }

    stopSpeaking();
    clearListenTimers();
    latestTranscriptRef.current = '';
    setAiStatusNote(null);

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.lang = 'hi-IN';
      recognition.interimResults = true;
      recognition.continuous = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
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
          setAiInput(cleaned);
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
          setAiStatusNote('कृपया माइक की अनुमति (Microphone Permission) दें।');
        } else if (event.error === 'no-speech') {
          setAiStatusNote('कोई आवाज़ सुनाई नहीं दी — माइक दबाकर फिर बोलें।');
        } else if (event.error !== 'aborted') {
          setAiStatusNote('वॉइस पहचान पूरी नहीं हुई — दोबारा बोलें या लिखकर पूछें।');
        }
      };

      recognition.onend = () => {
        const pending = latestTranscriptRef.current.trim();
        clearListenTimers();
        setIsListening(false);
        if (pending) {
          latestTranscriptRef.current = '';
          void handleAskClinicAi(pending, true);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      clearListenTimers();
      setIsListening(false);
      setAiStatusNote('माइक स्टार्ट नहीं हो पाया — नीचे लिखकर या चिप दबाकर सवाल पूछें।');
    }
  }

  function handleBooking(e: FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[^\d]/g, '');
    if (!cleanName || cleanPhone.length < 10 || !date) {
      setSuccessToast('कृपया सही नाम, 10 अंकों का मोबाइल नंबर और तारीख भरें।');
      return;
    }
    const summary = `${service} on ${date}`;
    const formatted = `नमस्ते SmileCare Dental Clinic! मेरा नाम ${cleanName} है (मोबाइल: ${phone})। मुझे "${service}" के लिए ${date} को अपॉइंटमेंट बुक करना है। ${message ? `संदेश: ${message}` : ''}`;

    setSuccessToast('अपॉइंटमेंट अनुरोध सफल! WhatsApp पर भेजा जा रहा है...');
    window.setTimeout(() => {
      onSubmitToBot(formatted, cleanName, summary);
    }, 600);
  }

  return (
    <div className="font-sans text-[#103b48] bg-white antialiased selection:bg-[#087e8b] selection:text-white">
      {/* Topbar */}
      <div className="bg-[#103b48] text-white px-4 py-2 text-xs flex justify-between items-center flex-wrap gap-2">
        <span>📍 Main Market, Your City, India</span>
        <span>☎ +91 98765 43210 | Mon–Sat: 9 AM – 8 PM</span>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#eaf8f8] via-[#f7fcfc] to-white py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-[#087e8b] text-xs font-extrabold tracking-widest uppercase">
              Your Trusted Dental Partner · AI Assisted
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-display leading-tight mt-3 text-[#103b48]">
              Healthy Teeth.<br />
              <span className="text-[#087e8b]">Beautiful Smile.</span>
            </h1>
            <p className="text-[#536773] text-sm sm:text-base leading-relaxed mt-4">
              Experience comfortable, modern and personalized dental care with our expert team — plus our 24×7 AI Dental Voice Assistant to answer treatment, fee and booking questions instantly.
            </p>
            <div className="flex gap-3 mt-6 flex-wrap">
              <a
                href="#smilecare-ai"
                className="inline-flex items-center gap-2 bg-[#103b48] hover:bg-[#087e8b] text-white font-bold px-5 py-3 rounded-lg transition-colors text-sm shadow-md"
              >
                <Bot className="h-4 w-4 text-[#ff9f68]" />
                <span>Ask AI Assistant</span>
              </a>
              <a
                href="#appointment"
                className="bg-[#087e8b] hover:bg-[#103b48] text-white font-bold px-5 py-3 rounded-lg transition-colors text-sm shadow-md"
              >
                Book Appointment →
              </a>
              <a
                href="#services"
                className="bg-[#ff9f68] hover:bg-[#e88b54] text-[#103b48] font-bold px-5 py-3 rounded-lg transition-colors text-sm shadow-md"
              >
                Explore Services
              </a>
            </div>
          </div>
          <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=900"
              alt="Modern dental clinic"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur px-4 py-2.5 rounded-xl shadow-lg font-bold text-xs sm:text-sm text-[#103b48]">
              ⭐ Professional Dental Care · 24×7 AI Desk
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center border-y border-[#eaf8f8]">
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#087e8b]">10+</h3>
          <p className="text-xs sm:text-sm text-[#536773] mt-1">Years Experience</p>
        </div>
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#087e8b]">5K+</h3>
          <p className="text-xs sm:text-sm text-[#536773] mt-1">Happy Patients</p>
        </div>
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#087e8b]">15+</h3>
          <p className="text-xs sm:text-sm text-[#536773] mt-1">Dental Treatments</p>
        </div>
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#087e8b]">24×7</h3>
          <p className="text-xs sm:text-sm text-[#536773] mt-1">AI Voice Assistant</p>
        </div>
      </div>

      {/* Dedicated SmileCare AI Dental Assistant (Flat, Voice-Enabled) */}
      <section id="smilecare-ai" className="py-12 px-4 sm:px-6 bg-gradient-to-b from-[#f0fafa] to-white border-b border-[#d6efef]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[#087e8b] text-xs font-extrabold tracking-widest uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>SmileCare AI Desk</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#103b48] leading-snug">
              24×7 AI Dental Voice Assistant
            </h2>
            <p className="text-sm text-[#536773] leading-relaxed">
              दांत दर्द, ट्रीटमेंट फीस, रूट कैनाल, ब्रेसेस, डॉक्टर टीम या क्लिनिक टाइमिंग के बारे में तुरंत हिंदी, हिंग्लिश या इंग्लिश में पूछें और Gemini की असली आवाज़ में जवाब सुनें।
            </p>
            <div className="rounded-xl border border-[#cdeaea] bg-white p-4 space-y-2.5 text-xs text-[#103b48]">
              <p className="font-bold text-[#087e8b]">AI एजेंट क्या मदद करेगा:</p>
              <ul className="space-y-1.5 text-[#536773]">
                <li>• सभी 6 डेंटल ट्रीटमेंट और शुरुआती फीस की तुरंत जानकारी</li>
                <li>• सही विशेषज्ञ डॉक्टर (Senior / Cosmetic / Orthodontist) का सुझाव</li>
                <li>• हल्के दांत दर्द या संवेदनशीलता में सुरक्षित प्राथमिक देखभाल टिप्स</li>
                <li>• माइक से बोलकर 60 सेकंड तक आराम से सवाल पूछें</li>
              </ul>
              <a
                href="#appointment"
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#087e8b] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#103b48] transition-colors"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>सीधे अपॉइंटमेंट बुक करें</span>
              </a>
            </div>
            <p className="text-[11px] text-[#647b87]">
              नोट: गंभीर दर्द, सूजन या खून आने पर कृपया तुरंत डॉक्टर से परामर्श लें। यह AI केवल सामान्य क्लिनिक मार्गदर्शन के लिए है।
            </p>
          </div>

          {/* Right flat interactive AI chat & voice card */}
          <div className="lg:col-span-7 rounded-2xl border border-[#b9e1e1] bg-white p-4 sm:p-5 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2f2f2] pb-3">
              <div className="flex items-center gap-2">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#087e8b] text-white">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#103b48]">SmileCare AI Assistant</p>
                  <p className="flex items-center gap-1.5 text-[11px] text-[#087e8b] font-semibold">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isListening
                          ? 'bg-red-500 animate-ping'
                          : isSpeaking || loadingAudioMsgId !== null
                            ? 'bg-amber-500 animate-pulse'
                            : 'bg-emerald-500'
                      }`}
                    />
                    <span>
                      {isListening
                        ? 'सुन रहा हूँ...'
                        : isSpeaking
                          ? 'Gemini बोल रहा है...'
                          : loadingAudioMsgId !== null
                            ? 'आवाज़ बन रही है...'
                            : 'Online · Gemini Voice'}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const nextVoice: GeminiVoice = selectedVoice === 'Kore' ? 'Puck' : 'Kore';
                    setSelectedVoice(nextVoice);
                    if (isSpeaking && speakingMsgId) {
                      const msg = aiMessages.find((m) => m.id === speakingMsgId);
                      if (msg) void speakText(msg.text, msg.id, nextVoice);
                    }
                  }}
                  title="Switch Gemini Voice (Kore / Puck)"
                  className="inline-flex items-center rounded-full border border-[#b9e1e1] bg-[#f4fbfb] px-2.5 py-1 text-[10px] font-bold text-[#103b48] hover:border-[#087e8b]"
                >
                  {selectedVoice}
                </button>

                {(isSpeaking || loadingAudioMsgId !== null) && (
                  <button
                    type="button"
                    onClick={stopSpeaking}
                    className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800 hover:bg-amber-100"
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
                      const lastBot = [...aiMessages].reverse().find((m) => m.sender === 'bot');
                      if (lastBot) void speakText(lastBot.text, lastBot.id);
                    }
                  }}
                  aria-pressed={voiceEnabled}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold transition-colors ${
                    voiceEnabled
                      ? 'border-emerald-500/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'border-slate-300 bg-slate-100 text-slate-600 hover:bg-slate-200'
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
              ref={aiScrollRef}
              className="mt-3 max-h-[260px] space-y-2.5 overflow-y-auto pr-1"
            >
              {aiMessages.map((msg) => {
                const isThisSpeaking = isSpeaking && speakingMsgId === msg.id;
                const isThisLoading = loadingAudioMsgId === msg.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.sender === 'bot' && (
                      <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#087e8b] text-[10px] font-bold text-white">
                        AI
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'rounded-br-none bg-[#103b48] text-white'
                          : 'rounded-bl-none border border-[#d6efef] bg-[#f6fcfc] text-[#103b48]'
                      }`}
                    >
                      <p>{msg.text}</p>
                      {msg.sender === 'bot' && (
                        <div className="mt-1.5 flex items-center justify-end border-t border-[#e2f2f2] pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              isThisSpeaking || isThisLoading
                                ? stopSpeaking()
                                : void speakText(msg.text, msg.id)
                            }
                            className="inline-flex items-center gap-1 text-[10px] font-bold text-[#087e8b] hover:underline"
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
                      <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#ff9f68] text-[#103b48]">
                        <User className="h-3 w-3" />
                      </div>
                    )}
                  </div>
                );
              })}

              {isAiThinking && (
                <div className="flex items-center gap-2 justify-start">
                  <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#087e8b] text-[10px] font-bold text-white">
                    AI
                  </div>
                  <div className="rounded-xl rounded-bl-none border border-[#d6efef] bg-[#f6fcfc] px-3 py-2 text-xs text-[#536773]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#087e8b]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#087e8b] [animation-delay:120ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#087e8b] [animation-delay:240ms]" />
                      <span className="ml-1">जवाब तैयार हो रहा है...</span>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {aiStatusNote && (
              <p className="mt-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-[11px] font-medium text-amber-900">
                {aiStatusNote}
              </p>
            )}

            <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
              {AI_QUICK_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => void handleAskClinicAi(chip.query, true)}
                  className="min-h-8 shrink-0 whitespace-nowrap rounded-full border border-[#b9e1e1] bg-[#f4fbfb] px-3 py-1 text-[11px] font-semibold text-[#103b48] transition-colors hover:border-[#087e8b] hover:bg-[#e5f6f6]"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleAskClinicAi();
              }}
              className="mt-2.5 flex items-center gap-1.5 border-t border-[#e2f2f2] pt-3"
            >
              <button
                type="button"
                onClick={toggleVoiceInput}
                aria-pressed={isListening}
                title={
                  speechRecognitionSupported
                    ? isListening
                      ? 'सुनना बंद करें और भेजें'
                      : 'माइक दबाकर बोलकर पूछें'
                    : 'बोलकर पूछें'
                }
                className={`inline-flex h-10 shrink-0 items-center justify-center gap-1 rounded-lg px-3 text-xs font-bold transition-colors ${
                  isListening
                    ? 'bg-red-600 text-white animate-pulse'
                    : 'border border-[#b9e1e1] bg-[#eaf8f8] text-[#103b48] hover:bg-[#d7f1f1]'
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="h-4 w-4" />
                    <span className="hidden sm:inline">भेजें</span>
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
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={isListening ? 'बोलिए, मैं आराम से सुन रही हूँ...' : 'दांत, फीस या डॉक्टर के बारे में पूछें...'}
                aria-label="Ask SmileCare AI Dental Assistant"
                className="h-10 min-w-0 flex-1 rounded-lg border border-[#cbe6e6] bg-white px-3 text-sm text-[#103b48] placeholder:text-[#6f8691] focus:border-[#087e8b] focus:outline-none sm:text-xs"
              />

              <button
                type="submit"
                disabled={isAiThinking}
                aria-label="Send question to SmileCare AI"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#087e8b] text-white hover:bg-[#103b48] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-12 bg-[#f5fbfb] px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[#087e8b] text-xs font-extrabold tracking-widest uppercase">Our Services</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display mt-2 text-[#103b48]">Complete Dental Care</h2>
            <p className="text-sm text-[#536773] mt-2">Professional dental services designed to support your oral health and smile.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES_LIST.map((srv) => (
              <div key={srv.title} className="bg-white rounded-xl overflow-hidden shadow-md hover:-translate-y-1 transition-all p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2 gap-2">
                    <h3 className="font-bold text-lg text-[#103b48]">{srv.title}</h3>
                    <span className="text-xs font-bold text-[#087e8b] bg-[#eaf8f8] px-2.5 py-1 rounded-full shrink-0">{srv.price}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#536773] leading-relaxed">{srv.desc}</p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <a
                    href="#appointment"
                    onClick={() => setService(srv.title)}
                    className="text-xs font-bold text-[#087e8b] inline-flex items-center gap-1 hover:underline"
                  >
                    Book This Service →
                  </a>
                  <a
                    href="#smilecare-ai"
                    onClick={() => void handleAskClinicAi(`${srv.title} के बारे में पूरी जानकारी और खर्च बताइए।`, true)}
                    className="text-[11px] font-semibold text-[#536773] hover:text-[#087e8b]"
                  >
                    Ask AI
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[#087e8b] text-xs font-extrabold tracking-widest uppercase">Our Experts</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display mt-2 text-[#103b48]">Meet Our Dentists</h2>
            <p className="text-sm text-[#536773] mt-2">Experienced dental professionals dedicated to pain-free treatments.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DOCTORS_LIST.map((doc) => (
              <div key={doc.name} className="bg-[#f6fbfb] rounded-xl overflow-hidden text-center pb-4 shadow-sm">
                <img src={doc.img} alt={doc.name} className="w-full h-64 object-cover" />
                <h3 className="font-bold text-lg mt-3 text-[#103b48]">{doc.name}</h3>
                <p className="text-xs text-[#087e8b] font-semibold mt-0.5">{doc.qual}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Booking Section */}
      <section id="appointment" className="py-14 bg-gradient-to-r from-[#087e8b] to-[#103b48] text-white px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-[#ff9f68] text-xs font-extrabold tracking-widest uppercase">Book Your Visit</span>
            <h2 className="text-3xl font-bold font-display mt-2">Let&apos;s Take Care Of Your Smile</h2>
            <p className="text-sm text-[#d5eeee] mt-3 leading-relaxed">
              Request an appointment with our dental team. Our clinic will confirm your preferred date and time instantly via WhatsApp.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#ff9f68]" /> +91 98765 43210</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#ff9f68]" /> Main Market, Your City, India</div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#ff9f68]" /> Mon – Sat: 9 AM – 8 PM</div>
            </div>
          </div>

          <form onSubmit={handleBooking} className="bg-white text-[#103b48] p-6 sm:p-8 rounded-2xl shadow-2xl">
            <h3 className="text-xl font-bold mb-4 font-display">Appointment Request Form</h3>
            {successToast && (
              <div className="mb-4 p-3 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-semibold">
                {successToast}
              </div>
            )}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full p-2.5 text-base sm:text-sm border border-slate-200 rounded-lg focus:border-[#087e8b] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  required
                  maxLength={10}
                  className="w-full p-2.5 text-base sm:text-sm border border-slate-200 rounded-lg focus:border-[#087e8b] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Choose Service *</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full p-2.5 text-base sm:text-sm border border-slate-200 rounded-lg focus:border-[#087e8b] outline-none bg-white"
                >
                  {SERVICES_LIST.map((s) => (
                    <option key={s.title} value={s.title}>{s.title} ({s.price})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Preferred Date *</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full p-2.5 text-base sm:text-sm border border-slate-200 rounded-lg focus:border-[#087e8b] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Additional Message / Concern</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={2}
                  placeholder="Tell us about your dental concern..."
                  className="w-full p-2.5 text-base sm:text-sm border border-slate-200 rounded-lg focus:border-[#087e8b] outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#087e8b] hover:bg-[#103b48] text-white font-bold py-3 rounded-lg text-xs sm:text-sm transition-colors shadow-md mt-2"
              >
                Send Appointment Request →
              </button>
            </div>
            <p className="text-[10px] text-slate-500 mt-3 text-center">
              Clicking submit opens WhatsApp with your pre-filled booking details.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
