import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  PenTool,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface NalandaIasDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, studentName: string, course: string) => void;
}

type SiteLang = 'hi' | 'en';
type ChatStep = 'menu' | 'batch' | 'batchname' | 'name' | 'phone' | 'finish';

interface NalandaChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  options?: string[];
  actionLeadUrl?: string;
}

const COPY = {
  hi: {
    heroTitleTop: 'NALANDA IAS',
    heroTitleHighlight: 'KASHIPUR',
    heroDesc:
      'Your Smart Work is Your Success · अब आपके शहर काशीपुर में भी कक्षाएँ प्रारम्भ हो चुकी हैं। UPPCS | UKPCS | SSC (CGL, CPO, STENO, CHSL, MTS) | UK Police | High Court | Railway | CRPF | BSF | CISF | ARMY',
    ctaChat: 'Chatbot से बात करें',
    ctaCourses: 'बैच व कोर्स देखें',
    servicesHeading: 'प्रमुख परीक्षा बैच व कोर्सेज',
    chatHeading: '24×7 WhatsApp Assistance',
    chatSub: 'Nalanda IAS Kashipur Virtual Counsellor',
    formHeading: 'Student Registration & Enquiry',
    welcome:
      'नमस्कार! 🙏\nNALANDA IAS KASHIPUR (Director: V.K. Shukla · M.D.: Abhishek Bhardwaj) में आपका स्वागत है।\nआप किस बैच की जानकारी चाहते हैं?',
    menu: [
      '1. UPPCS / UKPCS & UPSC बैच',
      '2. SSC (CGL/CPO/Steno/CHSL/MTS)',
      '3. UK Police / Army / CRPF / BSF / CISF',
      '4. फीस, डेमो क्लास व काउंसलर',
    ],
    coursePrompt:
      'हमारे काशीपुर सेंटर में UPPCS, UKPCS, SSC, UK Police, High Court, Railway और Defence की विशेष तैयारी करवाई जाती है।\nआप कौनसा बैच चुनना चाहते हैं?',
    feesPrompt:
      'फीस और सीमित सीटों पर रजिस्ट्रेशन की जानकारी के लिए कृपया अपना नाम लिखें।',
    demoPrompt: 'बहुत बढ़िया! काशीपुर सेंटर पर डेमो क्लास के लिए पहले अपना नाम लिखें।',
    counsellorPrompt: 'V.K. Shukla सर की टीम से काउंसलिंग के लिए कृपया अपना नाम लिखें।',
    again: 'मुख्य मेनू पर वापस आने के लिए MENU लिखें।',
    footerTag: 'Your Smart Work is Your Success · Kashipur Center',
  },
  en: {
    heroTitleTop: 'NALANDA IAS',
    heroTitleHighlight: 'KASHIPUR',
    heroDesc:
      'Your Smart Work is Your Success · Classes Now Open in Kashipur! UPPCS | UKPCS | SSC (CGL, CPO, STENO, CHSL, MTS) | UK Police | High Court | Railway | CRPF | BSF | CISF | ARMY',
    ctaChat: 'Talk to Chatbot',
    ctaCourses: 'Explore Courses',
    servicesHeading: 'Our Exam Batches & Courses',
    chatHeading: '24×7 WhatsApp Assistance',
    chatSub: 'Nalanda IAS Kashipur Virtual Counsellor',
    formHeading: 'Student Registration & Enquiry',
    welcome:
      'Hello! Welcome to NALANDA IAS KASHIPUR (Director: V.K. Shukla · M.D.: Abhishek Bhardwaj). 🙏\nWhich exam batch are you looking for?',
    menu: [
      '1. UPPCS / UKPCS & UPSC Batch',
      '2. SSC (CGL/CPO/Steno/CHSL/MTS)',
      '3. UK Police / Army / CRPF / BSF / CISF',
      '4. Fees, Demo Class & Counsellor',
    ],
    coursePrompt:
      'At our Kashipur center, we offer specialized batches for UPPCS, UKPCS, SSC, UK Police, High Court, Railway & Defence. Which batch interests you?',
    feesPrompt:
      'Please enter your name for fee details and limited-seat registration info.',
    demoPrompt: 'Great! Please enter your name to book a demo class at Nalanda IAS Kashipur.',
    counsellorPrompt: 'Please enter your name to request a callback from our Kashipur academic team.',
    again: 'Type MENU to return to the main menu.',
    footerTag: 'Your Smart Work is Your Success · Kashipur Center',
  },
} as const;

export function NalandaIasDemoSite({ onSubmitToBot }: NalandaIasDemoSiteProps) {
  const [lang, setLang] = useState<SiteLang>('hi');
  const [step, setStep] = useState<ChatStep>('menu');
  const [leadData, setLeadData] = useState<{ name: string; phone: string; course: string }>({
    name: '',
    phone: '',
    course: 'UPPCS / UKPCS & UPSC',
  });
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<NalandaChatMessage[]>([
    {
      id: 'init-hi',
      sender: 'bot',
      text: COPY.hi.welcome,
      options: [...COPY.hi.menu],
    },
  ]);

  const chatBodyRef = useRef<HTMLDivElement>(null);

  // Student Enquiry Form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formCourse, setFormCourse] = useState('UPPCS / UKPCS & UPSC');
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedText, setSubmittedText] = useState('');

  const t = COPY[lang];

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [chatMessages]);

  function resetToMenu(targetLang: SiteLang = lang) {
    const tr = COPY[targetLang];
    setStep('menu');
    setChatMessages([
      {
        id: `menu-${Date.now()}`,
        sender: 'bot',
        text: tr.welcome,
        options: [...tr.menu],
      },
    ]);
  }

  function handleToggleLang() {
    const next: SiteLang = lang === 'hi' ? 'en' : 'hi';
    setLang(next);
    resetToMenu(next);
  }

  function appendMessages(...newMsgs: Omit<NalandaChatMessage, 'id'>[]) {
    setChatMessages((prev) => [
      ...prev,
      ...newMsgs.map((m, idx) => ({
        ...m,
        id: `${Date.now()}-${idx}-${Math.random()}`,
      })),
    ]);
  }

  function handleOptionClick(optionText: string) {
    if (optionText === 'Back to Menu') {
      appendMessages({ sender: 'user', text: optionText });
      resetToMenu(lang);
      return;
    }

    if (step === 'menu') {
      const idx = (t.menu as readonly string[]).indexOf(optionText);
      if (idx === 0 || optionText.startsWith('1')) {
        setStep('batch');
        appendMessages(
          { sender: 'user', text: optionText },
          {
            sender: 'bot',
            text: t.coursePrompt,
            options: ['UPPCS / UKPCS', 'SSC (CGL / CPO / CHSL)', 'UK Police / Army / CRPF', 'Back to Menu'],
          }
        );
        return;
      }
      if (idx === 1 || optionText.startsWith('2')) {
        setLeadData((prev) => ({ ...prev, course: 'Fees & Scholarship' }));
        setStep('name');
        appendMessages(
          { sender: 'user', text: optionText },
          { sender: 'bot', text: t.feesPrompt }
        );
        return;
      }
      if (idx === 2 || optionText.startsWith('3')) {
        setLeadData((prev) => ({ ...prev, course: 'Free Demo Class' }));
        setStep('name');
        appendMessages(
          { sender: 'user', text: optionText },
          { sender: 'bot', text: t.demoPrompt }
        );
        return;
      }
      if (idx === 3 || optionText.startsWith('4')) {
        setLeadData((prev) => ({ ...prev, course: 'Counsellor Callback' }));
        setStep('name');
        appendMessages(
          { sender: 'user', text: optionText },
          { sender: 'bot', text: t.counsellorPrompt }
        );
        return;
      }
    }

    if (step === 'batch') {
      setLeadData((prev) => ({ ...prev, course: optionText }));
      setStep('batchname');
      appendMessages(
        { sender: 'user', text: optionText },
        {
          sender: 'bot',
          text:
            lang === 'hi'
              ? `आपने ${optionText} चुना है। कृपया अपना पूरा नाम लिखें।`
              : `You selected ${optionText}. Please enter your full name.`,
        }
      );
      return;
    }
  }

  function processUserInput(raw: string) {
    const value = raw.trim();
    if (!value) return;

    if (value.toLowerCase() === 'menu') {
      appendMessages({ sender: 'user', text: value });
      resetToMenu(lang);
      return;
    }

    if (step === 'menu') {
      if (['1', '2', '3', '4'].includes(value)) {
        const optionText = t.menu[Number(value) - 1];
        if (optionText) {
          handleOptionClick(optionText);
          return;
        }
      }
    }

    if (step === 'batch') {
      setLeadData((prev) => ({ ...prev, course: value }));
      setStep('batchname');
      appendMessages(
        { sender: 'user', text: value },
        {
          sender: 'bot',
          text:
            lang === 'hi'
              ? `आपने ${value} चुना है। कृपया अपना नाम लिखें।`
              : `You selected ${value}. Please enter your name.`,
        }
      );
      return;
    }

    if (step === 'batchname' || step === 'name') {
      setLeadData((prev) => ({ ...prev, name: value }));
      setStep('phone');
      appendMessages(
        { sender: 'user', text: value },
        {
          sender: 'bot',
          text:
            lang === 'hi'
              ? `धन्यवाद ${value}! अब अपना 10 अंकों का मोबाइल नंबर लिखें।`
              : `Thank you ${value}! Now please enter your 10-digit mobile number.`,
        }
      );
      return;
    }

    if (step === 'phone') {
      if (!/^[6-9][0-9]{9}$/.test(value)) {
        appendMessages(
          { sender: 'user', text: value },
          {
            sender: 'bot',
            text:
              lang === 'hi'
                ? 'कृपया सही 10 अंकों का भारतीय मोबाइल नंबर लिखें (6–9 से शुरू)।'
                : 'Please enter a valid 10-digit mobile number.',
          }
        );
        return;
      }

      const finalLead = { ...leadData, phone: value };
      setLeadData(finalLead);
      setStep('finish');

      const summary = `Nalanda IAS Enquiry\nName: ${finalLead.name}\nPhone: ${finalLead.phone}\nCourse: ${finalLead.course}\nSource: Website Chatbot Demo`;

      appendMessages(
        { sender: 'user', text: value },
        {
          sender: 'bot',
          text:
            lang === 'hi'
              ? 'धन्यवाद! आपकी UPSC enquiry तैयार है। नीचे दिए लिंक से सीधे WhatsApp पर भेजें या MENU लिखें।'
              : 'Thank you! Your UPSC enquiry is ready. Send via WhatsApp below or type MENU.',
          options: ['Back to Menu'],
          actionLeadUrl: buildWhatsAppUrl(summary),
        }
      );
      onSubmitToBot(summary, finalLead.name, finalLead.course);
      return;
    }

    appendMessages(
      { sender: 'user', text: value },
      { sender: 'bot', text: t.again, options: ['Back to Menu'] }
    );
  }

  function handleChatSubmit(e: FormEvent) {
    e.preventDefault();
    const val = chatInput.trim();
    if (!val) return;
    setChatInput('');
    processUserInput(val);
  }

  function handleLeadSubmit(e: FormEvent) {
    e.preventDefault();
    const name = formName.trim();
    const phone = formPhone.trim();

    if (!name) {
      setFormError(lang === 'hi' ? 'कृपया विद्यार्थी का नाम लिखें।' : 'Please enter student name.');
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      setFormError(
        lang === 'hi'
          ? 'कृपया सही 10 अंकों का मोबाइल नंबर डालें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }

    setFormError('');
    const formatted = `Nalanda IAS Website Enquiry\nName: ${name}\nPhone: ${phone}\nCourse: ${formCourse}${
      formMessage.trim() ? `\nMessage: ${formMessage.trim()}` : ''
    }`;
    setSubmittedText(formatted);
    onSubmitToBot(formatted, name, formCourse);
  }

  return (
    <div className="overflow-hidden bg-[#f5f7fb] text-[#202b3c]">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 bg-[#1e3a8a] px-4 py-3 text-white shadow-md">
        <div>
          <div className="font-display text-base font-extrabold tracking-tight">
            NALANDA <span className="text-[#fde047]">IAS KASHIPUR</span>
          </div>
          <p className="text-[10px] font-semibold text-blue-100">
            Your Smart Work is Your Success · Director: V.K. Shukla · M.D.: Abhishek Bhardwaj
          </p>
        </div>
        <button
          type="button"
          onClick={handleToggleLang}
          className="shrink-0 rounded-lg bg-[#fde047] px-3 py-1.5 text-xs font-bold text-[#101c35] transition-colors hover:bg-amber-300"
        >
          {lang === 'hi' ? 'English' : 'हिंदी'}
        </button>
      </header>

      {/* Official Kashipur Banner + Hero */}
      <div className="bg-gradient-to-br from-[#1e3a8a] via-[#172554] to-[#0f172a] px-4 py-6 text-white sm:px-6">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-5 md:grid-cols-12">
          <div className="md:col-span-6">
            <span className="inline-block rounded-md bg-red-600 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
              अब आपके शहर काशीपुर में भी कक्षाएँ प्रारम्भ हो चुकी हैं!
            </span>
            <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              {t.heroTitleTop}{' '}
              <span className="text-[#fde047]">{t.heroTitleHighlight}</span>
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#e3e9f3]">
              {t.heroDesc}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-amber-400/30 bg-white/10 p-2.5">
                <p className="text-[10px] font-bold uppercase text-[#fde047]">Director - NALANDA IAS</p>
                <p className="text-xs font-extrabold text-white">V.K. Shukla</p>
              </div>
              <div className="rounded-lg border border-red-400/30 bg-white/10 p-2.5">
                <p className="text-[10px] font-bold uppercase text-red-300">M.D. - Nalanda</p>
                <p className="text-xs font-extrabold text-white">Abhishek Bhardwaj</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href="#nalanda-chat"
                className="rounded-lg bg-[#fde047] px-4 py-2 text-xs font-bold text-[#17243a] transition-colors hover:bg-amber-300"
              >
                {t.ctaChat}
              </a>
              <a
                href="#nalanda-courses"
                className="rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-red-700"
              >
                {t.ctaCourses}
              </a>
            </div>
          </div>

          <div className="m-0 overflow-hidden rounded-2xl border-2 border-[#fde047]/60 bg-white p-0 shadow-xl md:col-span-6">
            <img
              src={STUDIO_IMAGES.nalandaBanner}
              alt="Nalanda IAS Kashipur Official Banner — V.K. Shukla & Abhishek Bhardwaj"
              className="m-0 block h-auto w-full max-w-full p-0"
            />
          </div>
        </div>
      </div>

      {/* Uniformed & Govt Selection Ribbon */}
      <div className="border-y border-red-200 bg-red-50 px-4 py-2.5 text-center text-[11px] font-bold text-red-900">
        🏆 Proud Selections Track: UK Police · Indian Army · CRPF · BSF · CISF · SSC · High Court · Railway · PCS
      </div>

      {/* Exam Tracks Grid */}
      <section id="nalanda-courses" className="px-4 py-6 sm:px-5">
        <h4 className="text-center font-display text-lg font-bold text-[#101c35]">
          {t.servicesHeading}
        </h4>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            {
              icon: BookOpen,
              courseValue: 'UPPCS / UKPCS & UPSC',
              title: 'UPPCS / UKPCS & UPSC',
              desc: 'Prelims Foundation, Mains Answer Writing, CSAT व Current Affairs की गाइडेंस।',
            },
            {
              icon: PenTool,
              courseValue: 'SSC (CGL / CPO / STENO / CHSL / MTS)',
              title: 'SSC (CGL, CPO, STENO, CHSL, MTS)',
              desc: 'Maths, Reasoning, English, GS व स्टेनोग्राफी की टारगेटेड परीक्षा तैयारी।',
            },
            {
              icon: ShieldCheck,
              courseValue: 'UK Police / Army / CRPF / BSF / CISF',
              title: 'UK Police, Army, CRPF, BSF & CISF',
              desc: 'वर्दीधारी सेवाओं (Uniformed & Defence Forces) के लिए विशेष बैच व टेस्ट सीरीज़।',
            },
            {
              icon: Award,
              courseValue: 'High Court / Railway & All One Day',
              title: 'High Court (Steno/Clerk) & Railway',
              desc: 'Railway, High Court क्लर्क व सभी One-Day Competitive Exams के सीमित सीट बैच।',
            },
          ].map((card) => {
            const Icon = card.icon;
            const active = formCourse === card.courseValue;
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => setFormCourse(card.courseValue)}
                className={`rounded-xl border bg-white p-4 text-left shadow-xs transition-all ${
                  active
                    ? 'border-[#e8b84d] ring-2 ring-[#e8b84d]/35'
                    : 'border-slate-200 hover:border-[#183b69]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-[#183b69]" aria-hidden="true" />
                  {active && (
                    <span className="text-[10px] font-bold text-[#b45309]">
                      Selected
                    </span>
                  )}
                </div>
                <h5 className="mt-2 font-display text-sm font-bold text-[#183b69]">
                  {card.title}
                </h5>
                <p className="mt-1 text-xs leading-relaxed text-[#5c6572]">
                  {card.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 24x7 Virtual Counsellor Guided Chatbot */}
      <section id="nalanda-chat" className="px-4 py-4 sm:px-5">
        <div className="text-center">
          <h4 className="font-display text-lg font-bold text-[#101c35]">
            {t.chatHeading}
          </h4>
          <p className="mt-0.5 text-xs text-slate-600">{t.chatSub}</p>
        </div>

        <div className="mx-auto mt-3 max-w-md overflow-hidden rounded-2xl bg-white shadow-md">
          <div className="flex items-center gap-3 bg-[#075e50] px-4 py-3 text-white">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e8b84d] font-bold text-[#101c35]">
              N
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">Nalanda IAS Assistant</p>
              <p className="text-[11px] text-[#d3eee4]">Guided UPSC Counsellor</p>
            </div>
          </div>

          <div
            ref={chatBodyRef}
            className="h-72 space-y-2.5 overflow-y-auto bg-[#edf1ed] p-3.5"
          >
            {chatMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className="space-y-2">
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      isUser
                        ? 'ml-auto rounded-tr-none bg-[#d6f8ce] text-[#111827]'
                        : 'rounded-tl-none bg-white text-[#202b3c] shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.actionLeadUrl && (
                    <a
                      href={msg.actionLeadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#168b55] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#127346]"
                    >
                      Send WhatsApp Enquiry →
                    </a>
                  )}

                  {msg.options && msg.options.length > 0 && (
                    <div className="grid gap-1.5">
                      {msg.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleOptionClick(opt)}
                          className="rounded-lg border border-[#168b55] bg-white px-3 py-2 text-left text-xs font-bold text-[#08734b] transition-colors hover:bg-[#d6f8ce]"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleChatSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'अपना जवाब लिखें (या MENU लिखें)...'
                  : 'Type your reply (or type MENU)...'
              }
              aria-label="Nalanda IAS chatbot input"
              className="min-w-0 flex-1 rounded-full border border-slate-300 px-3.5 py-2 text-xs text-slate-900 focus:border-[#168b55] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-full bg-[#168b55] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#127346]"
            >
              <span>Send</span>
              <Send className="h-3 w-3" aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      {/* Student Enquiry Form */}
      <section id="nalanda-lead" className="px-4 py-6 sm:px-5">
        <h4 className="text-center font-display text-lg font-bold text-[#101c35]">
          {t.formHeading}
        </h4>

        <form
          onSubmit={handleLeadSubmit}
          className="mx-auto mt-3 max-w-md space-y-3 rounded-xl bg-white p-4 shadow-sm sm:p-5"
        >
          <div>
            <label htmlFor="nalanda-name" className="block text-xs font-bold text-[#202b3c]">
              विद्यार्थी का नाम
            </label>
            <input
              id="nalanda-name"
              type="text"
              required
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="अपना पूरा नाम"
              className="mt-1 w-full rounded-lg border border-[#d7dce4] px-3 py-2 text-xs text-[#202b3c] focus:border-[#183b69] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="nalanda-phone" className="block text-xs font-bold text-[#202b3c]">
              मोबाइल नंबर
            </label>
            <input
              id="nalanda-phone"
              type="tel"
              required
              maxLength={10}
              value={formPhone}
              onChange={(e) => setFormPhone(e.target.value)}
              placeholder="10 अंकों का मोबाइल नंबर"
              className="mt-1 w-full rounded-lg border border-[#d7dce4] px-3 py-2 text-xs text-[#202b3c] focus:border-[#183b69] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="nalanda-course" className="block text-xs font-bold text-[#202b3c]">
              आप किस कोर्स में रुचि रखते हैं?
            </label>
            <select
              id="nalanda-course"
              value={formCourse}
              onChange={(e) => setFormCourse(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#d7dce4] bg-white px-3 py-2 text-xs text-[#202b3c] focus:border-[#183b69] focus:outline-none"
            >
              <option value="UPPCS / UKPCS & UPSC">UPPCS / UKPCS &amp; UPSC</option>
              <option value="SSC (CGL / CPO / STENO / CHSL / MTS)">SSC (CGL / CPO / STENO / CHSL / MTS)</option>
              <option value="UK Police / Army / CRPF / BSF / CISF">UK Police / Army / CRPF / BSF / CISF</option>
              <option value="High Court / Railway & All One Day">High Court / Railway &amp; All One Day</option>
              <option value="Free Demo Class">Free Demo Class</option>
            </select>
          </div>

          <div>
            <label htmlFor="nalanda-message" className="block text-xs font-bold text-[#202b3c]">
              आपका संदेश
            </label>
            <textarea
              id="nalanda-message"
              rows={2}
              value={formMessage}
              onChange={(e) => setFormMessage(e.target.value)}
              placeholder="अपनी जानकारी या सवाल लिखें"
              className="mt-1 w-full rounded-lg border border-[#d7dce4] px-3 py-2 text-xs text-[#202b3c] focus:border-[#183b69] focus:outline-none"
            />
          </div>

          {formError && (
            <p role="alert" className="text-xs font-semibold text-red-600">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#e8b84d] px-4 py-2.5 text-xs font-bold text-[#17243a] transition-colors hover:bg-[#dfab38]"
          >
            <UserCheck className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp पर Enquiry भेजें</span>
          </button>

          {submittedText && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-950">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Enquiry Sent to WhatsApp Bot Simulator!</span>
              </div>
              <a
                href={buildWhatsAppUrl(submittedText)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 font-bold text-[#101c35] underline"
              >
                Open on Real WhatsApp →
              </a>
            </div>
          )}
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-[#101c35] px-4 py-5 text-center text-xs text-white">
        <p className="font-display text-sm font-bold">
          NALANDA <span className="text-[#e8b84d]">IAS</span>
        </p>
        <p className="mt-1 text-white/85">{t.footerTag}</p>
        <p className="mt-1 text-[11px] text-white/80">
          Website Demo by <span className="font-semibold text-[#e8b84d]">Shivay Growth Studio</span>
        </p>
      </footer>
    </div>
  );
}
