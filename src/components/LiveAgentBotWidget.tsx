import { useState, useRef, useEffect, FormEvent } from 'react';
import { Bot, MessageSquare, Send, X, Sparkles, User, Minimize2, Maximize2 } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_PHONE_DISPLAY } from '../data/demos';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

interface LiveAgentBotWidgetProps {
  forceOpen?: boolean;
  onClose?: () => void;
}

export function LiveAgentBotWidget({ forceOpen, onClose }: LiveAgentBotWidgetProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: 'नमस्ते! 🙏 मैं Shivay Growth Studio का AI Growth Agent हूँ। क्या आप अपने local business (Restaurant, Retail, Clinic, Real Estate या Coaching) के लिए Website, Meta Ads या WhatsApp Automation की जानकारी चाहते हैं?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
      setIsMinimized(false);
    }
  }, [forceOpen]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized]);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let botReply = 'बहुत बढ़िया! Shivay Growth Studio काशीपुर में आपके बिज़नेस के लिए 0% कमीशन वेबसाइट, WhatsApp ऑटोमेशन और Meta/Google Ads सेटअप करती है। क्या हम आपकी फ्री कंसल्टेशन WhatsApp पर शुरू करें?';
      
      const lower = userText.toLowerCase();
      if (lower.includes('price') || lower.includes('cost') || lower.includes('package') || lower.includes('kharcha') || lower.includes('fees')) {
        botReply = 'हमारे पैकेजेस Starter Plan (₹3,499/mo) से शुरू होते हैं जिसमें Professional Website + WhatsApp Bot + Local SEO शामिल है। अधिक जानकारी के लिए आप WhatsApp पर सीधे संपर्क कर सकते हैं!';
      } else if (lower.includes('restaurant') || lower.includes('food') || lower.includes('tiffin') || lower.includes('grocery')) {
        botReply = 'फूड और ग्रोसरी बिज़नेस के लिए हमारे पास Zomato जैसा 0% कमीशन डिजिटल मेन्यू और WhatsApp ऑर्डरिंग सिस्टम लाइव डेमो उपलब्ध हैं!';
      } else if (lower.includes('real estate') || lower.includes('property') || lower.includes('home') || lower.includes('flat')) {
        botReply = 'Real Estate & Housing के लिए हमारे पास 3D प्रॉपर्टी कैटलॉग, लाइव EMI कैलकुलेटर और फ्री साइट विज़िट बुकिंग पोर्टल उपलब्ध है।';
      } else if (lower.includes('diksha') || lower.includes('coaching') || lower.includes('tution') || lower.includes('दीक्षा') || lower.includes('कोचिंग')) {
        botReply = 'Diksha Classes (Est. 1994, Reg. UDYAM-UK-12-0052718) काशीपुर (Cheema Chauraha), जसपुर खुर्द और रुद्रपुर में State, CBSE व NIOS बोर्ड (Class 6-12) की प्रतिष्ठित कोचिंग है। अरुण सर: 9917243444, कंचन मैम: 6395740872। आप लाइव डेमो 9 में इसका पूरा पोर्टल देख सकते हैं!';
      } else if (lower.includes('aanchal') || lower.includes('bridal') || lower.includes('lehenga') || lower.includes('लहंगा') || lower.includes('आंचल') || lower.includes('gown')) {
        botReply = 'Aanchal — The Designer Bridal Gallery (Main Market, Kashipur) में एक्सक्लूसिव ब्राइडल लहंगे, इंडो-वेस्टर्न कॉकटेल गाउन और VIP 1-on-1 ट्रायल रूम उपलब्ध हैं। लाइव डेमो 7 में इसका पूरा ब्राइडल लुकबुक व ट्रायल अपॉइंटमेंट देखें!';
      } else if (lower.includes('contact') || lower.includes('phone') || lower.includes('whatsapp') || lower.includes('call')) {
        botReply = `आप सीधे हमारे WhatsApp Business (${STUDIO_PHONE_DISPLAY}) पर मैसेज कर सकते हैं या नीचे दिए गए बटन पर क्लिक कर सकते हैं!`;
      }

      const botMsg: Message = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: botReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1100);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[9999] max-w-[calc(100vw-2rem)]">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Growth Agent chat"
          className="btn-3d-gold flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-2xl hover:scale-105 transition-transform"
        >
          <Bot className="h-7 w-7 animate-bounce" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white ring-2 ring-white">
            1
          </span>
        </button>
      ) : (
        <div className="w-[320px] sm:w-[370px] overflow-hidden rounded-2xl border-2 border-amber-500/60 bg-white shadow-2xl dark:border-blue-500/50 dark:bg-[#0b1120] flex flex-col transition-all">
          {/* Header */}
          <div className="bg-[#35100f] px-4 py-3 text-white flex items-center justify-between dark:bg-blue-600">
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-xs font-bold tracking-wide">Shivay AI Growth Agent</h4>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Online · Ready to chat
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsMinimized((prev) => !prev)}
                className="rounded-lg p-1 text-white/80 hover:bg-white/10"
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onClose?.();
                }}
                className="rounded-lg p-1 text-white/80 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Chat Body */}
              <div className="h-[280px] overflow-y-auto p-3.5 space-y-3 bg-[#faf5ec] dark:bg-[#070b14]">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.sender === 'bot' && (
                      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#35100f] text-amber-300 dark:bg-blue-900 dark:text-blue-200 text-xs font-bold">
                        AI
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs shadow-xs ${
                        msg.sender === 'user'
                          ? 'bg-[#35100f] text-[#f5dfb1] rounded-br-none dark:bg-blue-600 dark:text-white'
                          : 'bg-white text-[#211715] rounded-bl-none border border-[#e6d8bd] dark:bg-[#111b33] dark:border-white/10 dark:text-slate-100'
                      }`}
                    >
                      <p className="leading-relaxed">{msg.text}</p>
                      <span className="mt-1 block text-[9px] opacity-60 text-right">{msg.time}</span>
                    </div>
                    {msg.sender === 'user' && (
                      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#8a6016] text-white text-xs font-bold">
                        <User className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-2 text-xs text-[#6b5d50] dark:text-slate-400">
                    <div className="grid h-7 w-7 place-items-center rounded-full bg-[#35100f] text-amber-300 text-xs font-bold">
                      AI
                    </div>
                    <div className="rounded-xl bg-white px-3 py-2 border border-[#e6d8bd] dark:bg-[#111b33] dark:border-white/10">
                      <span className="animate-pulse">AI Agent typing...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompt Pills */}
              <div className="px-3 py-2 bg-white border-t border-[#e6d8bd] flex gap-1.5 overflow-x-auto dark:bg-[#0d1426] dark:border-white/10">
                {[
                  'Pricing plans?',
                  'Restaurant demo',
                  'Real estate demo',
                  'Book consultation',
                ].map((pill) => (
                  <button
                    key={pill}
                    type="button"
                    onClick={() => {
                      setInput(pill);
                    }}
                    className="whitespace-nowrap shrink-0 rounded-full border border-[#e6d8bd] bg-[#faf5ec] px-2.5 py-1 text-[10px] font-semibold text-[#473933] hover:border-[#8a6016] dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                  >
                    {pill}
                  </button>
                ))}
              </div>

              {/* Footer Input */}
              <div className="p-3 bg-white border-t border-[#e6d8bd] dark:bg-[#0d1426] dark:border-white/10 flex items-center gap-2">
                <form onSubmit={handleSend} className="flex-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="संदेश लिखें (Ask anything)..."
                    className="h-10 flex-1 rounded-xl border border-[#e6d8bd] bg-[#faf5ec] px-3 text-xs text-[#211715] placeholder:text-[#8d7d6e] focus:border-[#8a6016] focus:outline-none dark:border-white/10 dark:bg-[#070b14] dark:text-white dark:placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#35100f] text-white hover:bg-[#4d1816] dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>

                <a
                  href={buildWhatsAppUrl('Hello Shivay Growth Studio, I am chatting from the AI Live Agent widget.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#128c4b] text-white hover:bg-[#0f7540]"
                >
                  <MessageSquare className="h-4 w-4" />
                </a>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
