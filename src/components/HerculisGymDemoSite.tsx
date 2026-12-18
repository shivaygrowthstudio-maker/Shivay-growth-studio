import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Calculator,
  Check,
  Clock,
  Download,
  Dumbbell,
  Lock,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Settings,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface HerculisGymDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

interface GymMemberEnquiry {
  id: string;
  name: string;
  phone: string;
  plan: string;
  goal: string;
  date: string;
  status: string;
}

const DB_KEY = 'herculis_gym_members_v2';
const ADMIN_PIN = '1234';

const PROGRAMS = [
  {
    title: 'STRENGTH TRAINING',
    desc: 'Build muscle, increase strength and improve your performance.',
    img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600',
  },
  {
    title: 'CARDIO TRAINING',
    desc: 'Improve endurance and cardiovascular fitness.',
    img: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600',
  },
  {
    title: 'PERSONAL TRAINING',
    desc: 'Get coaching and a workout routine built around your goals.',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600',
  },
  {
    title: 'YOGA & FLEXIBILITY',
    desc: 'Improve mobility, flexibility, balance and mindful movement.',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600',
  },
  {
    title: 'WEIGHT MANAGEMENT',
    desc: 'Build sustainable fitness habits with guided programs.',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
  },
  {
    title: 'FUNCTIONAL FITNESS',
    desc: 'Improve coordination and everyday physical performance.',
    img: 'https://images.unsplash.com/photo-1599058917212-d750089bc07f?w=600',
  },
];

const TRAINERS = [
  {
    name: 'RAHUL SHARMA',
    role: 'STRENGTH COACH',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600',
  },
  {
    name: 'PRIYA VERMA',
    role: 'FITNESS COACH',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600',
  },
  {
    name: 'AMIT KUMAR',
    role: 'PERSONAL TRAINER',
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600',
  },
];

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500',
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500',
  'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=500',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500',
  'https://images.unsplash.com/photo-1599058917212-d750089bc07f?w=500',
];

const FAQS = [
  {
    q: 'What are the gym opening hours?',
    a: 'Demo timing is Monday to Saturday, 5 AM to 10 PM. Confirm actual timings with the gym.',
  },
  {
    q: 'Can beginners join?',
    a: 'Yes. Beginners can request guidance and a suitable starting workout plan.',
  },
  {
    q: 'Do you provide personal training?',
    a: 'Contact the gym to confirm personal training availability.',
  },
  {
    q: 'How can I join the gym?',
    a: 'Select a membership plan and submit your details through WhatsApp.',
  },
  {
    q: 'Do I need to book a trial session?',
    a: 'Contact the gym to ask about trial sessions and availability.',
  },
];

export function HerculisGymDemoSite({ onSubmitToBot }: HerculisGymDemoSiteProps) {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // BMI Calculator State
  const [weightKg, setWeightKg] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [bmiResult, setBmiResult] = useState<{ value: string; category: string } | null>(
    null
  );

  // Registration Form State
  const [memberName, setMemberName] = useState('');
  const [memberPhone, setMemberPhone] = useState('');
  const [memberPlan, setMemberPlan] = useState('');
  const [goal, setGoal] = useState('');

  // Admin & Members State
  const [members, setMembers] = useState<GymMemberEnquiry[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(DB_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const regSectionRef = useRef<HTMLDivElement>(null);
  const restoreInputRef = useRef<HTMLInputElement>(null);

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  }

  function saveMembersList(next: GymMemberEnquiry[]) {
    setMembers(next);
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  function selectPlanAndScroll(planLabel: string) {
    setMemberPlan(planLabel);
    regSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleCalculateBmi() {
    const w = Number(weightKg);
    const h = Number(heightCm);
    if (!w || !h || w < 1 || w > 500 || h < 50 || h > 250) {
      showToast('Please enter valid height and weight.');
      return;
    }
    const bmi = w / Math.pow(h / 100, 2);
    let category = 'Obesity range';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 25) category = 'Normal range';
    else if (bmi < 30) category = 'Overweight';

    setBmiResult({
      value: `BMI: ${bmi.toFixed(1)}`,
      category,
    });
  }

  function handleRegisterSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = memberName.trim();
    const trimmedPhone = memberPhone.trim();
    if (!trimmedName || !memberPlan || !goal) {
      showToast('Please fill all required fields.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(trimmedPhone)) {
      showToast('Enter a valid 10-digit Indian mobile number.');
      return;
    }

    const newMember: GymMemberEnquiry = {
      id: Date.now().toString(),
      name: trimmedName,
      phone: trimmedPhone,
      plan: memberPlan,
      goal,
      date: new Date().toLocaleString('en-IN'),
      status: 'New',
    };

    saveMembersList([newMember, ...members]);

    const message = [
      'Hello Herculis Gym!',
      '',
      'I want to register for membership.',
      '',
      `Name: ${trimmedName}`,
      `Mobile: ${trimmedPhone}`,
      `Plan: ${memberPlan}`,
      `Fitness Goal: ${goal}`,
      '',
      'Please contact me with further details.',
    ].join('\n');

    showToast('Registration saved! Opening WhatsApp bot...');
    onSubmitToBot(message, trimmedName, `${memberPlan} · ${goal}`);

    setMemberName('');
    setMemberPhone('');
    setMemberPlan('');
    setGoal('');
  }

  function handleAdminLogin() {
    if (adminPin !== ADMIN_PIN) {
      showToast('Incorrect admin PIN. Demo PIN: 1234');
      return;
    }
    setLoginModalOpen(false);
    setAdminPin('');
    setAdminPanelOpen(true);
  }

  function handleDeleteMember(id: string) {
    saveMembersList(members.filter((m) => m.id !== id));
    showToast('Enquiry deleted.');
  }

  function downloadBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function handleExportCsv() {
    if (!members.length) {
      showToast('No data to export.');
      return;
    }
    const headers = ['Date', 'Name', 'Phone', 'Plan', 'Goal', 'Status'];
    const rows = members.map((m) => [m.date, m.name, m.phone, m.plan, m.goal, m.status]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(','))
      .join('\n');
    downloadBlob(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }), 'herculis-members.csv');
  }

  function handleBackupJson() {
    downloadBlob(
      new Blob([JSON.stringify(members, null, 2)], { type: 'application/json' }),
      'herculis-backup.json'
    );
  }

  function handleRestoreFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '[]'));
        if (
          !Array.isArray(parsed) ||
          parsed.some((m) => !m || typeof m !== 'object' || !m.id || !m.name || !m.phone)
        ) {
          throw new Error('Invalid');
        }
        saveMembersList(parsed);
        showToast('Backup restored.');
      } catch {
        showToast('Invalid backup file.');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  }

  const monthlyCount = members.filter((m) => m.plan.startsWith('Monthly')).length;
  const yearlyCount = members.filter((m) => m.plan.startsWith('Yearly')).length;

  return (
    <div className="relative bg-[#090b18] text-white font-sans antialiased">
      {/* Toast Banner */}
      {toast && (
        <div className="fixed bottom-16 left-1/2 z-50 -translate-x-1/2 rounded-md bg-[#20c66b] px-5 py-3 text-xs font-extrabold text-[#06150c] shadow-2xl">
          {toast}
        </div>
      )}

      {/* Topbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#ff6b00] px-5 py-2 text-[11px] font-extrabold text-[#111]">
        <span>
          📍 {lang === 'en' ? 'Main Market, Your City' : 'मेन मार्केट, आपका शहर'}
        </span>
        <span>☎ +91 98765 43210 | MON–SAT: 5 AM – 10 PM</span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#252a3b] bg-[#090b18]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#herculis-home" className="font-display text-2xl font-black tracking-wide">
            HERCULIS<span className="text-[#ff6b00]"> GYM.</span>
          </a>

          <nav className="hidden items-center gap-5 md:flex">
            <a href="#herculis-about" className="text-[11px] font-extrabold hover:text-[#ff6b00]">
              ABOUT
            </a>
            <a href="#herculis-services" className="text-[11px] font-extrabold hover:text-[#ff6b00]">
              SERVICES
            </a>
            <a href="#herculis-trainers" className="text-[11px] font-extrabold hover:text-[#ff6b00]">
              TRAINERS
            </a>
            <a href="#herculis-pricing" className="text-[11px] font-extrabold hover:text-[#ff6b00]">
              PLANS
            </a>
            <a href="#herculis-bmi" className="text-[11px] font-extrabold hover:text-[#ff6b00]">
              BMI
            </a>
            <button
              type="button"
              onClick={() => regSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#ff6b00] px-4 py-2 text-xs font-black text-[#111] transition hover:bg-white"
            >
              JOIN NOW
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
              className="border border-[#ff6b00] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#ff6b00] hover:text-[#111]"
            >
              {lang === 'en' ? 'हिंदी' : 'English'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="p-1.5 text-white md:hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="flex flex-col gap-2 border-t border-[#252a3b] bg-[#101321] p-4 md:hidden">
            <a href="#herculis-about" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold">
              ABOUT
            </a>
            <a href="#herculis-services" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold">
              SERVICES
            </a>
            <a href="#herculis-pricing" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold">
              PLANS
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                regSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#ff6b00] py-2 text-xs font-black text-[#111]"
            >
              JOIN NOW
            </button>
          </div>
        )}
      </header>

      {/* Official Herculis Gym Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#252a3b] bg-[#090b18] p-0">
        <img
          src={STUDIO_IMAGES.herculisGymBanner}
          alt="Herculis Gym — Discipline Builds Legacy"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Hero Section */}
      <section
        id="herculis-home"
        className="relative flex min-h-[460px] items-center bg-cover bg-center px-4 py-16 sm:px-8"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #090b18 8%, rgba(9,11,24,0.92) 48%, rgba(9,11,24,0.35)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600')",
        }}
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="max-w-xl">
            <p className="text-[11px] font-black tracking-[3px] text-[#ff6b00]">
              NO EXCUSES. JUST RESULTS.
            </p>
            <h1 className="mt-4 font-display text-5xl font-black uppercase leading-[0.9] sm:text-7xl">
              BUILD YOUR <br />
              <span className="text-[#ff6b00]">STRONGEST</span> <br />
              SELF.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#c3c5ce]">
              {lang === 'en'
                ? 'Transform your body. Build your strength. Unlock your potential with expert coaching and a premium fitness experience.'
                : 'अपने शरीर को बदलें, ताकत बढ़ाएं और विशेषज्ञ ट्रेनिंग के साथ अपनी फिटनेस क्षमता को पहचानें।'}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#herculis-pricing"
                className="bg-[#ff6b00] px-5 py-3 text-xs font-black tracking-wide text-[#111] transition hover:bg-white"
              >
                {lang === 'en' ? 'EXPLORE MEMBERSHIP →' : 'मेंबरशिप देखें →'}
              </a>
              <a
                href="#herculis-services"
                className="border border-[#ff6b00] px-5 py-3 text-xs font-black tracking-wide text-white transition hover:bg-[#ff6b00] hover:text-[#111]"
              >
                {lang === 'en' ? 'OUR SERVICES' : 'हमारी सेवाएं'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 border-b-[3px] border-[#ff6b00] bg-[#121626] py-7 sm:grid-cols-4">
        {[
          { num: '1000+', label: 'MEMBERS' },
          { num: '15+', label: 'EXPERT TRAINERS' },
          { num: '50+', label: 'FITNESS EQUIPMENT' },
          { num: '5+', label: 'YEARS EXPERIENCE' },
        ].map((s, i) => (
          <div
            key={s.label}
            className={`text-center ${i < 3 ? 'sm:border-r sm:border-[#252a3b]' : ''}`}
          >
            <h2 className="font-display text-3xl font-black text-[#ff6b00] sm:text-4xl">
              {s.num}
            </h2>
            <p className="mt-1 text-[11px] font-semibold text-[#a4a9b9]">{s.label}</p>
          </div>
        ))}
      </div>

      {/* About Section */}
      <section id="herculis-about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div className="h-[340px] overflow-hidden border-2 border-[#ff6b00]">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900"
              alt="Herculis Gym Interior"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-[11px] font-black tracking-[3px] text-[#ff6b00]">ABOUT HERCULIS</p>
            <h2 className="mt-3 font-display text-4xl font-black uppercase leading-none sm:text-5xl">
              {lang === 'en' ? 'MORE THAN A GYM. A LIFESTYLE.' : 'सिर्फ जिम नहीं, एक लाइफस्टाइल।'}
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-[#a4a9b9] sm:text-sm">
              {lang === 'en'
                ? 'Welcome to Herculis Gym, a fitness destination designed to help you achieve your goals. From beginners to experienced athletes, our environment supports every fitness journey.'
                : 'Herculis Gym में आपका स्वागत है। शुरुआती लोगों से लेकर अनुभवी खिलाड़ियों तक, हम हर फिटनेस यात्रा में आपका साथ देते हैं।'}
            </p>
            <div className="mt-5 space-y-2.5 text-xs font-bold">
              {[
                'Modern Fitness Equipment',
                'Certified Fitness Trainers',
                'Personalized Workout Programs',
                'Friendly Fitness Community',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#ff6b00]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => regSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-6 bg-[#ff6b00] px-6 py-3 text-xs font-black text-[#111] hover:bg-white"
            >
              START YOUR JOURNEY
            </button>
          </div>
        </div>
      </section>

      {/* Services / Programs Section */}
      <section id="herculis-services" className="bg-[#101321] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="text-[11px] font-black tracking-[3px] text-[#ff6b00]">WHAT WE OFFER</p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase">OUR FITNESS PROGRAMS</h2>
            <p className="mt-2 text-xs text-[#a4a9b9]">
              Everything you need to become stronger, healthier and more confident.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((prog) => (
              <div
                key={prog.title}
                className="group overflow-hidden border border-[#252a3b] bg-[#121626] transition hover:-translate-y-1.5 hover:border-[#ff6b00]"
              >
                <img
                  src={prog.img}
                  alt={prog.title}
                  className="h-44 w-full object-cover brightness-90"
                />
                <div className="p-5">
                  <h3 className="font-display text-xl font-black uppercase">{prog.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#a4a9b9]">{prog.desc}</p>
                  <button
                    type="button"
                    onClick={() => regSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
                    className="mt-4 inline-block text-[11px] font-black text-[#ff6b00] hover:underline"
                  >
                    EXPLORE →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="herculis-trainers" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <p className="text-[11px] font-black tracking-[3px] text-[#ff6b00]">MEET THE TEAM</p>
          <h2 className="mt-2 font-display text-4xl font-black uppercase">EXPERT FITNESS TRAINERS</h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {TRAINERS.map((tr) => (
            <div
              key={tr.name}
              className="border border-[#252a3b] bg-[#121626] pb-5 text-center transition hover:-translate-y-1.5 hover:border-[#ff6b00]"
            >
              <img src={tr.img} alt={tr.name} className="h-64 w-full object-cover" />
              <h3 className="mt-4 font-display text-xl font-black uppercase">{tr.name}</h3>
              <p className="text-[11px] font-bold text-[#ff6b00]">{tr.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Plans */}
      <section id="herculis-pricing" className="bg-[#101321] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="text-[11px] font-black tracking-[3px] text-[#ff6b00]">MEMBERSHIP OPTIONS</p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase">CHOOSE YOUR PLAN</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              {
                name: 'MONTHLY',
                price: '₹999',
                period: '/ month',
                value: 'Monthly - ₹999',
                featured: false,
                perks: ['Gym Access', 'Cardio & Strength Area', 'Basic Fitness Assessment', 'Locker Facility'],
              },
              {
                name: 'QUARTERLY',
                price: '₹2499',
                period: '/ 3 months',
                value: 'Quarterly - ₹2499',
                featured: true,
                perks: ['Gym Access', 'Cardio & Strength Area', 'Fitness Assessment', 'Workout Guidance'],
              },
              {
                name: 'YEARLY',
                price: '₹7999',
                period: '/ year',
                value: 'Yearly - ₹7999',
                featured: false,
                perks: ['Gym Access', 'Fitness Assessment', 'Workout Guidance', 'Progress Review'],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`bg-[#121626] p-6 ${
                  plan.featured
                    ? 'border-2 border-[#ff6b00] shadow-[0_0_30px_rgba(255,107,0,0.18)]'
                    : 'border border-[#252a3b]'
                }`}
              >
                {plan.featured && (
                  <p className="mb-1 text-[10px] font-black tracking-[2px] text-[#ff6b00]">
                    POPULAR PLAN
                  </p>
                )}
                <h3 className="font-display text-2xl font-black">{plan.name}</h3>
                <p className="my-4 font-display text-4xl font-black text-[#ff6b00]">
                  {plan.price} <small className="text-xs font-sans text-[#a4a9b9]">{plan.period}</small>
                </p>
                <div className="space-y-2 border-b border-[#252a3b] pb-4 text-xs text-[#a4a9b9]">
                  {plan.perks.map((perk) => (
                    <p key={perk}>✓ {perk}</p>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => selectPlanAndScroll(plan.value)}
                  className="mt-5 w-full bg-[#ff6b00] py-3 text-xs font-black text-[#111] transition hover:bg-white"
                >
                  JOIN NOW
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BMI Calculator */}
      <section id="herculis-bmi" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 text-center">
          <p className="text-[11px] font-black tracking-[3px] text-[#ff6b00]">FITNESS TOOL</p>
          <h2 className="mt-2 font-display text-4xl font-black uppercase">BMI CALCULATOR</h2>
        </div>
        <div className="mx-auto max-w-2xl border border-[#252a3b] bg-[#121626] p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11px] font-extrabold">WEIGHT (KG)</label>
              <input
                type="number"
                min={1}
                max={500}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                placeholder="Example: 70"
                className="w-full border border-[#252a3b] bg-[#090b18] p-3 text-xs text-white focus:border-[#ff6b00] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-extrabold">HEIGHT (CM)</label>
              <input
                type="number"
                min={50}
                max={250}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="Example: 175"
                className="w-full border border-[#252a3b] bg-[#090b18] p-3 text-xs text-white focus:border-[#ff6b00] focus:outline-none"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={handleCalculateBmi}
            className="mt-4 inline-flex items-center gap-2 bg-[#ff6b00] px-5 py-3 text-xs font-black text-[#111] hover:bg-white"
          >
            <Calculator className="h-4 w-4" />
            <span>CALCULATE BMI</span>
          </button>

          {bmiResult && (
            <div className="mt-5 border-l-4 border-[#ff6b00] bg-[#090b18] p-4 text-center">
              <h3 className="font-display text-2xl font-black text-[#ff6b00]">
                {bmiResult.value}
              </h3>
              <p className="text-sm font-bold text-white">{bmiResult.category}</p>
              <p className="mt-1 text-[10px] text-[#a4a9b9]">
                BMI is a screening measure, not a medical diagnosis.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Gallery & Reviews */}
      <section className="bg-[#101321] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div>
            <div className="mb-8 text-center">
              <p className="text-[11px] font-black tracking-[3px] text-[#ff6b00]">OUR GALLERY</p>
              <h2 className="mt-2 font-display text-4xl font-black uppercase">INSIDE HERCULIS GYM</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {GALLERY_IMAGES.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Herculis Gym Gallery ${i + 1}`}
                  className="h-40 w-full object-cover transition hover:scale-[1.02]"
                />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-8 text-center">
              <p className="text-[11px] font-black tracking-[3px] text-[#ff6b00]">MEMBER STORIES</p>
              <h2 className="mt-2 font-display text-4xl font-black uppercase">WHAT MEMBERS SAY</h2>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                { name: 'RAHUL S.', quote: '"Great equipment and a motivating atmosphere. The trainers are very supportive."' },
                { name: 'PRIYA M.', quote: '"A clean and energetic environment. I enjoy my daily workout here."' },
                { name: 'AMIT K.', quote: '"Good training guidance and a welcoming fitness community."' },
              ].map((rev) => (
                <div key={rev.name} className="border border-[#252a3b] bg-[#121626] p-5">
                  <div className="mb-2 flex gap-0.5 text-[#ff6b00]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-[#a4a9b9]">{rev.quote}</p>
                  <h4 className="mt-4 font-display text-lg font-black">{rev.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="mb-8 text-center">
          <p className="text-[11px] font-black tracking-[3px] text-[#ff6b00]">GOT QUESTIONS?</p>
          <h2 className="mt-2 font-display text-4xl font-black uppercase">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>
        <div className="divide-y divide-[#252a3b] border-t border-b border-[#252a3b]">
          {FAQS.map((item) => (
            <details key={item.q} className="p-4">
              <summary className="cursor-pointer text-xs font-extrabold">{item.q}</summary>
              <p className="mt-2 text-xs leading-relaxed text-[#a4a9b9]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Orange Join Banner */}
      <section className="bg-gradient-to-r from-[#ff6b00] to-[#e94b00] px-4 py-12 text-center text-[#111]">
        <p className="text-[11px] font-black tracking-[3px]">YOUR TRANSFORMATION STARTS HERE</p>
        <h2 className="my-2 font-display text-4xl font-black uppercase sm:text-5xl">
          READY TO GET STRONGER?
        </h2>
        <button
          type="button"
          onClick={() => regSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
          className="mt-4 bg-[#090b18] px-6 py-3 text-xs font-black text-white hover:bg-black"
        >
          JOIN HERCULIS GYM →
        </button>
      </section>

      {/* Member Registration Form */}
      <section ref={regSectionRef} className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="mb-8 text-center">
          <p className="text-[11px] font-black tracking-[3px] text-[#ff6b00]">MEMBER REGISTRATION</p>
          <h2 className="mt-2 font-display text-4xl font-black uppercase">JOIN OUR FITNESS FAMILY</h2>
        </div>
        <form
          onSubmit={handleRegisterSubmit}
          className="space-y-4 border border-[#252a3b] bg-[#121626] p-6"
        >
          <div>
            <label className="mb-1.5 block text-[11px] font-extrabold">FULL NAME</label>
            <input
              type="text"
              required
              maxLength={70}
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              placeholder="Enter your name"
              className="w-full border border-[#252a3b] bg-[#090b18] p-3 text-xs text-white focus:border-[#ff6b00] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-extrabold">MOBILE NUMBER</label>
            <input
              type="tel"
              required
              maxLength={10}
              value={memberPhone}
              onChange={(e) => setMemberPhone(e.target.value.replace(/\D/g, ''))}
              placeholder="10 digit mobile number"
              className="w-full border border-[#252a3b] bg-[#090b18] p-3 text-xs text-white focus:border-[#ff6b00] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-extrabold">SELECT MEMBERSHIP</label>
            <select
              required
              value={memberPlan}
              onChange={(e) => setMemberPlan(e.target.value)}
              className="w-full border border-[#252a3b] bg-[#090b18] p-3 text-xs text-white focus:border-[#ff6b00] focus:outline-none"
            >
              <option value="">Choose a plan</option>
              <option value="Monthly - ₹999">Monthly - ₹999</option>
              <option value="Quarterly - ₹2499">Quarterly - ₹2499</option>
              <option value="Yearly - ₹7999">Yearly - ₹7999</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-extrabold">FITNESS GOAL</label>
            <select
              required
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full border border-[#252a3b] bg-[#090b18] p-3 text-xs text-white focus:border-[#ff6b00] focus:outline-none"
            >
              <option value="">Choose your goal</option>
              <option value="Muscle Building">Muscle Building</option>
              <option value="Weight Management">Weight Management</option>
              <option value="General Fitness">General Fitness</option>
              <option value="Strength Training">Strength Training</option>
              <option value="Improve Endurance">Improve Endurance</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-[#ff6b00] py-3.5 text-xs font-black text-[#111] transition hover:bg-white"
          >
            SUBMIT REGISTRATION →
          </button>
          <p className="text-[10px] text-[#a4a9b9]">
            Saves an enquiry in the browser Admin Dashboard and sends details via WhatsApp Bot.
          </p>
        </form>
      </section>

      {/* Contact & Google Map */}
      <section className="bg-[#101321] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="border border-[#252a3b] bg-[#121626] p-6 text-center">
              <MapPin className="mx-auto h-6 w-6 text-[#ff6b00]" />
              <h3 className="mt-2 font-display text-xl font-black">OUR LOCATION</h3>
              <p className="mt-1 text-xs text-[#a4a9b9]">Main Market, Your City, India</p>
            </div>
            <div className="border border-[#252a3b] bg-[#121626] p-6 text-center">
              <Phone className="mx-auto h-6 w-6 text-[#ff6b00]" />
              <h3 className="mt-2 font-display text-xl font-black">CALL US</h3>
              <p className="mt-1 text-xs text-[#a4a9b9]">+91 98765 43210</p>
            </div>
            <div className="border border-[#252a3b] bg-[#121626] p-6 text-center">
              <Clock className="mx-auto h-6 w-6 text-[#ff6b00]" />
              <h3 className="mt-2 font-display text-xl font-black">OPENING HOURS</h3>
              <p className="mt-1 text-xs text-[#a4a9b9]">
                Monday – Saturday <br /> 5 AM – 10 PM
              </p>
            </div>
          </div>

          <div className="mt-6 h-64 overflow-hidden border border-[#252a3b]">
            <iframe
              src="https://www.google.com/maps?q=Kashipur%20Uttarakhand&output=embed"
              title="Herculis Gym Map"
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Footer + Admin Trigger */}
      <footer className="border-t border-[#252a3b] bg-[#050711] px-4 py-8 text-center">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-[#ff6b00]" />
            <span className="font-display text-lg font-black">HERCULIS GYM.</span>
          </div>
          <p className="text-[11px] text-[#a4a9b9]">
            © {new Date().getFullYear()} HERCULIS GYM. Demo by Shivay Growth Studio.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLoginModalOpen(true)}
              className="inline-flex items-center gap-1.5 border border-[#ff6b00] bg-[#22283b] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#ff6b00] hover:text-[#111]"
            >
              <Settings className="h-3.5 w-3.5" />
              <span>ADMIN (PIN: 1234)</span>
            </button>
            <a
              href={buildWhatsAppUrl(
                'Hello Herculis Gym! I want to know about membership plans.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#20c66b] px-3 py-1.5 text-[11px] font-extrabold text-[#06150c]"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>

      {/* Admin Login Modal */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-sm border border-[#ff6b00] bg-[#121626] p-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-2xl font-black">
                <Lock className="h-5 w-5 text-[#ff6b00]" />
                <span>ADMIN LOGIN</span>
              </h2>
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                className="text-white hover:text-[#ff6b00]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-[11px] font-extrabold">ADMIN PIN</label>
              <input
                type="password"
                inputMode="numeric"
                value={adminPin}
                onChange={(e) => setAdminPin(e.target.value)}
                placeholder="Enter demo PIN (1234)"
                className="w-full border border-[#252a3b] bg-[#090b18] p-3 text-xs text-white focus:border-[#ff6b00] focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={handleAdminLogin}
              className="mt-4 w-full bg-[#ff6b00] py-3 text-xs font-black text-[#111] hover:bg-white"
            >
              LOGIN TO DASHBOARD
            </button>
            <p className="mt-3 text-[10px] text-[#a4a9b9]">Demo PIN: 1234</p>
          </div>
        </div>
      )}

      {/* Admin Dashboard Overlay */}
      {adminPanelOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#090b18] p-5">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#252a3b] pb-4">
              <h2 className="font-display text-3xl font-black text-[#ff6b00]">HERCULIS ADMIN</h2>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1 bg-[#ff6b00] px-3 py-1.5 text-[11px] font-black text-[#111]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>EXPORT CSV</span>
                </button>
                <button
                  type="button"
                  onClick={handleBackupJson}
                  className="inline-flex items-center gap-1 bg-[#ff6b00] px-3 py-1.5 text-[11px] font-black text-[#111]"
                >
                  <span>BACKUP JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => restoreInputRef.current?.click()}
                  className="inline-flex items-center gap-1 bg-[#ff6b00] px-3 py-1.5 text-[11px] font-black text-[#111]"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>RESTORE BACKUP</span>
                </button>
                <input
                  ref={restoreInputRef}
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={handleRestoreFile}
                />
                <button
                  type="button"
                  onClick={() => setAdminPanelOpen(false)}
                  className="inline-flex items-center gap-1 bg-rose-600 px-3 py-1.5 text-[11px] font-black text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>CLOSE DASHBOARD</span>
                </button>
              </div>
            </div>

            <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="border border-[#252a3b] bg-[#121626] p-5">
                <p className="text-[11px] text-[#a4a9b9]">TOTAL ENQUIRIES</p>
                <h3 className="mt-1 font-display text-3xl font-black text-[#ff6b00]">
                  {members.length}
                </h3>
              </div>
              <div className="border border-[#252a3b] bg-[#121626] p-5">
                <p className="text-[11px] text-[#a4a9b9]">MONTHLY PLAN</p>
                <h3 className="mt-1 font-display text-3xl font-black text-[#ff6b00]">
                  {monthlyCount}
                </h3>
              </div>
              <div className="border border-[#252a3b] bg-[#121626] p-5">
                <p className="text-[11px] text-[#a4a9b9]">YEARLY PLAN</p>
                <h3 className="mt-1 font-display text-3xl font-black text-[#ff6b00]">
                  {yearlyCount}
                </h3>
              </div>
            </div>

            <h3 className="mb-3 font-display text-2xl font-black">MEMBER ENQUIRIES</h3>
            <div className="overflow-x-auto border border-[#252a3b] bg-[#121626]">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#252a3b] text-[#ff6b00]">
                    <th className="p-3">DATE</th>
                    <th className="p-3">NAME</th>
                    <th className="p-3">PHONE</th>
                    <th className="p-3">PLAN</th>
                    <th className="p-3">GOAL</th>
                    <th className="p-3">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.id} className="border-b border-[#252a3b]">
                      <td className="p-3 text-[#a4a9b9]">{m.date}</td>
                      <td className="p-3 font-bold">{m.name}</td>
                      <td className="p-3">{m.phone}</td>
                      <td className="p-3">{m.plan}</td>
                      <td className="p-3">{m.goal}</td>
                      <td className="flex gap-1.5 p-3">
                        <a
                          href={`tel:${m.phone}`}
                          className="bg-[#ff6b00] px-2.5 py-1 text-[10px] font-black text-[#111]"
                        >
                          CALL
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDeleteMember(m.id)}
                          className="inline-flex items-center gap-1 bg-rose-600 px-2.5 py-1 text-[10px] font-black text-white"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>DELETE</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {members.length === 0 && (
                <p className="p-5 text-xs text-[#a4a9b9]">No registrations yet.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
