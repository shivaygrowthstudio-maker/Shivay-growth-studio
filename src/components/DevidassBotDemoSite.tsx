import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/demos';

interface DevidassBotDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

interface BotChatItem {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

const COPY = {
  hi: {
    kicker: 'प्यार से बने ताज़ा बेकरी आइटम',
    heroTitle: 'हर खुशी के लिए खास Cake!',
    heroText:
      'जन्मदिन, सालगिरह और हर खास मौके के लिए स्वादिष्ट केक। अपना पसंदीदा केक चुनें और ऑर्डर के लिए हमसे संपर्क करें।',
    heroCta: 'अभी ऑर्डर करें',
    productsTitle: 'हमारे लोकप्रिय केक',
    productsSub: 'आपके खास पलों के लिए ताज़ा और स्वादिष्ट केक।',
    regularTitle: 'Regular Cake',
    regularDesc: 'क्लासिक स्वाद और खूबसूरत सजावट।',
    photoTitle: 'Photo Cake',
    photoDesc: 'अपनी पसंद की फोटो के साथ खास केक।',
    customTitle: 'Custom Orders',
    contactPrice: 'पूछताछ करें',
    customDesc: 'अपने डिजाइन और जरूरत के अनुसार ऑर्डर।',
    deliveryTitle: '🛵 Home Delivery',
    deliveryText: 'Kashipur में 5 km तक free delivery।',
    timingTitle: '🕗 दुकान का समय',
    timingText: 'सुबह 8 बजे से रात 9 बजे तक • रविवार भी खुला।',
    advanceTitle: '📅 पहले से ऑर्डर',
    advanceText: 'कृपया ऑर्डर कम से कम 1 दिन पहले दें।',
    footerNote: 'कीमत और उपलब्धता की पुष्टि ऑर्डर से पहले करें।',
    waOrder: 'WhatsApp पर ऑर्डर करें',
    welcome: 'नमस्ते! 👋 Devidass Bakery में आपका स्वागत है।\nआप क्या जानना चाहेंगे?',
    placeholder: 'अपना सवाल लिखें...',
    send: 'भेजें',
    chatStatus: 'आपकी मदद के लिए यहाँ हैं • Demo Assistant',
  },
  en: {
    kicker: 'Freshly baked with love',
    heroTitle: 'A special cake for every celebration!',
    heroText:
      'Delicious cakes for birthdays, anniversaries and every special moment. Choose your favourite and contact us to order.',
    heroCta: 'Order Now',
    productsTitle: 'Our Popular Cakes',
    productsSub: 'Fresh and delicious cakes for your special moments.',
    regularTitle: 'Regular Cake',
    regularDesc: 'Classic flavours with beautiful decoration.',
    photoTitle: 'Photo Cake',
    photoDesc: 'A special cake with your favourite photo.',
    customTitle: 'Custom Orders',
    contactPrice: 'Enquire now',
    customDesc: 'Order a design made for your occasion.',
    deliveryTitle: '🛵 Home Delivery',
    deliveryText: 'Free delivery up to 5 km in Kashipur.',
    timingTitle: '🕗 Shop Timings',
    timingText: '8 AM to 9 PM • Open on Sundays too.',
    advanceTitle: '📅 Advance Orders',
    advanceText: 'Please place your order at least 1 day in advance.',
    footerNote: 'Please confirm price and availability before ordering.',
    waOrder: 'Order on WhatsApp',
    welcome: 'Hello! 👋 Welcome to Devidass Bakery.\nWhat would you like to know?',
    placeholder: 'Type your question...',
    send: 'Send',
    chatStatus: 'Here to help you • Demo Assistant',
  },
};

const ANSWERS: Record<string, [string, string]> = {
  price: ['Regular cake ₹350/kg से शुरू होता है।', 'Regular cakes start at ₹350/kg.'],
  photo: [
    'Photo Cake ₹550/kg से शुरू होता है। अपनी फोटो और वजन बताकर ऑर्डर पूछें।',
    'Photo cakes start at ₹550/kg. Share your photo and required weight to enquire.',
  ],
  delivery: [
    'Kashipur में 5 km तक free home delivery उपलब्ध है।',
    'Free home delivery is available up to 5 km in Kashipur.',
  ],
  timing: [
    'दुकान सुबह 8 बजे से रात 9 बजे तक खुली रहती है। रविवार को भी खुली है।',
    'We are open from 8 AM to 9 PM, including Sundays.',
  ],
  order: [
    'ऑर्डर कम से कम 1 दिन पहले दें। नीचे WhatsApp Order बटन से अपनी पसंद, वजन और तारीख भेजें।',
    'Please order at least 1 day in advance. Use the WhatsApp Order button to share your choice, weight and date.',
  ],
  fallback: [
    'माफ़ कीजिए, यह जानकारी अभी Demo में उपलब्ध नहीं है। कृपया WhatsApp पर संपर्क करें।',
    'Sorry, this information is not available in this demo yet. Please contact us on WhatsApp.',
  ],
};

export function DevidassBotDemoSite({ onSubmitToBot }: DevidassBotDemoSiteProps) {
  const [english, setEnglish] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<BotChatItem[]>([
    { id: 'init', sender: 'bot', text: COPY.hi.welcome },
  ]);

  const chatBodyRef = useRef<HTMLDivElement>(null);
  const orderRef = useRef<HTMLDivElement>(null);
  const c = english ? COPY.en : COPY.hi;

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages]);

  function toggleLanguage() {
    const nextEn = !english;
    setEnglish(nextEn);
    setMessages((prev) => [
      ...prev.slice(0, prev.length),
      {
        id: `lang-${Date.now()}`,
        sender: 'bot',
        text: nextEn ? COPY.en.welcome : COPY.hi.welcome,
      },
    ]);
  }

  function askFaq(queryText: string) {
    const s = queryText.toLowerCase();
    const key =
      s.includes('price') || s.includes('कीमत') || s.includes('दाम')
        ? 'price'
        : s.includes('photo') || s.includes('फोटो')
        ? 'photo'
        : s.includes('delivery') || s.includes('डिलीवरी')
        ? 'delivery'
        : s.includes('time') || s.includes('समय') || s.includes('कब खुल')
        ? 'timing'
        : s.includes('order') || s.includes('ऑर्डर')
        ? 'order'
        : 'fallback';

    const reply = ANSWERS[key][english ? 1 : 0];
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: queryText },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: reply },
    ]);
  }

  function handleChatSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatInput('');
    askFaq(trimmed);
  }

  function handleWhatsAppOrder() {
    const msg =
      'नमस्ते, मुझे Devidass Confectionery & Bakers से केक ऑर्डर करना है। कृपया जानकारी दें।';
    onSubmitToBot(msg, 'Kashipur Customer', 'Devidass Cake Order Inquiry');
  }

  return (
    <div className="relative bg-white font-sans text-[#182235]">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-[#0D47A1] px-4 py-4 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div>
            <div className="text-sm font-extrabold sm:text-base">
              🍰 Devidass Confectionery & Bakers
            </div>
            <small className="block text-[11px] opacity-85">
              Kashipur • Freshness in every bite
            </small>
          </div>
          <button
            type="button"
            onClick={toggleLanguage}
            className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#0D47A1] shadow-xs"
          >
            {english ? 'हिंदी' : 'English'}
          </button>
        </div>
      </header>

      {/* Official Devidass Cake Assistant Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#e8edf4] bg-white p-0">
        <img
          src={STUDIO_IMAGES.devidassCakeAssistantBanner}
          alt="Devidass Cake Assistant — Better Cakes, Sweeter Memories"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Hero */}
      <section
        className="px-5 py-10 text-white"
        style={{ background: 'linear-gradient(120deg, #0D47A1, #1767b8)' }}
      >
        <div className="mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="text-[11px] font-bold tracking-widest text-[#ffd2ad] uppercase">
              {c.kicker}
            </div>
            <h1 className="mt-2.5 text-3xl leading-tight font-extrabold sm:text-4xl">
              {c.heroTitle}
            </h1>
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-[#e6efff] sm:text-sm">
              {c.heroText}
            </p>
            <button
              type="button"
              onClick={() => orderRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-4 inline-block rounded-xl bg-[#FF6D00] px-5 py-3 text-xs font-extrabold text-white shadow-md hover:brightness-105"
            >
              {c.heroCta}
            </button>
          </div>

          <div className="md:col-span-5">
            <div
              aria-label="Cake illustration"
              className="grid min-h-[170px] place-items-center rounded-3xl text-7xl shadow-xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 38%, #fff3dc 0 18%, transparent 19%), linear-gradient(145deg, #ffd8b5, #ff9a58)',
              }}
            >
              🎂
            </div>
          </div>
        </div>
      </section>

      {/* Popular Cakes + Info */}
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="text-xl font-bold">{c.productsTitle}</h2>
        <p className="mt-1 text-xs text-[#65738a]">{c.productsSub}</p>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#e8edf4] bg-white p-4">
            <div className="text-2xl">🎂</div>
            <h3 className="mt-2 text-base font-bold">{c.regularTitle}</h3>
            <div className="my-1 text-lg font-extrabold text-[#0D47A1]">₹350/kg से</div>
            <p className="text-xs text-[#65738a]">{c.regularDesc}</p>
          </div>
          <div className="rounded-2xl border border-[#e8edf4] bg-white p-4">
            <div className="text-2xl">📸</div>
            <h3 className="mt-2 text-base font-bold">{c.photoTitle}</h3>
            <div className="my-1 text-lg font-extrabold text-[#0D47A1]">₹550/kg से</div>
            <p className="text-xs text-[#65738a]">{c.photoDesc}</p>
          </div>
          <div className="rounded-2xl border border-[#e8edf4] bg-white p-4">
            <div className="text-2xl">🧁</div>
            <h3 className="mt-2 text-base font-bold">{c.customTitle}</h3>
            <div className="my-1 text-lg font-extrabold text-[#0D47A1]">{c.contactPrice}</div>
            <p className="text-xs text-[#65738a]">{c.customDesc}</p>
          </div>
        </div>

        {/* Info Highlights */}
        <div
          ref={orderRef}
          className="mt-6 grid gap-4 rounded-2xl bg-[#fff8f1] p-5 md:grid-cols-3"
        >
          <div>
            <strong className="block text-sm">{c.deliveryTitle}</strong>
            <span className="mt-1 block text-xs text-[#65738a]">{c.deliveryText}</span>
          </div>
          <div>
            <strong className="block text-sm">{c.timingTitle}</strong>
            <span className="mt-1 block text-xs text-[#65738a]">{c.timingText}</span>
          </div>
          <div>
            <strong className="block text-sm">{c.advanceTitle}</strong>
            <span className="mt-1 block text-xs text-[#65738a]">{c.advanceText}</span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={handleWhatsAppOrder}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF6D00] px-6 py-3 text-xs font-extrabold text-white shadow-md hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{c.waOrder}</span>
          </button>
        </div>

        {/* Embedded Interactive FAQ Assistant Widget */}
        {chatOpen ? (
          <div className="mx-auto mt-8 max-w-md overflow-hidden rounded-2xl border border-[#e8edf4] bg-white shadow-lg">
            <div className="flex items-center justify-between bg-[#0D47A1] px-4 py-3 text-white">
              <div>
                <div className="text-xs font-extrabold">Devidass Bakery Assistant</div>
                <small className="block text-[10px] opacity-85">{c.chatStatus}</small>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Minimize chat widget"
                className="rounded-lg p-1 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={chatBodyRef}
              className="h-56 space-y-2 overflow-y-auto bg-[#f5f7fb] p-3 text-xs"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[88%] rounded-xl px-3 py-2 whitespace-pre-line ${
                    m.sender === 'user'
                      ? 'ml-auto bg-[#dceaff] text-[#182235]'
                      : 'border border-[#e8edf4] bg-white text-[#182235]'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-[#e8edf4] p-2.5">
              {[
                { label: 'Cake Price', q: 'Cake Price' },
                { label: 'Photo Cake', q: 'Photo Cake' },
                { label: 'Delivery', q: 'Delivery' },
                { label: 'Timing', q: 'Timing' },
                { label: 'Order Now', q: 'Order Now' },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => askFaq(btn.q)}
                  className="rounded-full border border-[#cbd8eb] bg-white px-2.5 py-1 text-[11px] font-bold text-[#0D47A1] hover:bg-blue-50"
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleChatSubmit}
              className="flex gap-2 border-t border-[#e8edf4] p-2.5"
            >
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={c.placeholder}
                className="min-w-0 flex-1 rounded-full border border-[#e8edf4] px-3 py-1.5 text-xs outline-none focus:border-[#0D47A1]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-full bg-[#FF6D00] px-3.5 py-1.5 text-xs font-bold text-white"
              >
                <Send className="h-3 w-3" />
                <span>{c.send}</span>
              </button>
            </form>
            <div className="px-3 pb-2 text-[10px] text-[#65738a]">
              Demo chatbot: जवाब तय FAQ पर आधारित हैं।
            </div>
          </div>
        ) : (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#13a56b] px-5 py-2.5 text-xs font-extrabold text-white shadow-md"
            >
              <span>💬 Chat with us</span>
            </button>
          </div>
        )}
      </main>

      <footer className="bg-[#101d32] px-4 py-6 text-center text-xs text-[#eaf0fb]">
        <div>Devidass Confectionery & Bakers • Kashipur, Uttarakhand</div>
        <div className="mt-1 opacity-75">{c.footerNote}</div>
      </footer>
    </div>
  );
}
