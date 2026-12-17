import { FormEvent, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Instagram,
  MapPin,
  Phone,
  QrCode,
  Send,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/demos';

interface DikshaClassesDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, studentName: string, className: string, batch: string) => void;
}

type SiteLang = 'hi' | 'en';

const BANNER_IMAGE_PATH = '/assets/aistudio/Screenshot_2026-12-17-01-26-57-697_com.google.android.apps.maps-edit_d84ac6fe.jpg';

const BRANCHES = [
  {
    id: 'kashipur',
    name: 'Kashipur Center',
    nameHi: 'काशीपुर सेंटर',
    address: 'Cheema Chauraha, Kashipur',
    faculty: 'Arun Sir',
    phones: ['9917243444', '7900260004'],
    primaryPhone: '9917243444',
  },
  {
    id: 'jaspur',
    name: 'Jaspur Khurd Center',
    nameHi: 'जसपुर खुर्द सेंटर',
    address: 'Behind SDM Court, Jaspur Khurd',
    faculty: 'Mam / Sir',
    phones: ['9412606782', '8698897799'],
    primaryPhone: '9412606782',
  },
  {
    id: 'rudrapur',
    name: 'Rudrapur Center',
    nameHi: 'रुद्रपुर सेंटर',
    address: 'C-59/2, Alliance City-1, Rudrapur',
    faculty: 'Kanchan Mam',
    phones: ['6395740872', '8449892590'],
    primaryPhone: '6395740872',
  },
];

const BOARDS = [
  { id: 'cbse', name: 'CBSE Board', badge: 'Class 6–12' },
  { id: 'state', name: 'State Board (UK / UP)', badge: 'Board Top Prep' },
  { id: 'nios', name: 'NIOS Board', badge: 'Study to Career' },
];

const BATCHES = [
  { id: 'Morning', label: 'Morning', time: '7:00 AM – 9:00 AM', hiSub: 'सुबह का बैच', enSub: 'Morning Batch' },
  { id: 'Afternoon', label: 'Afternoon', time: '12:00 PM – 2:00 PM', hiSub: 'दोपहर का बैच', enSub: 'Afternoon Batch' },
  { id: 'Evening', label: 'Evening', time: '4:00 PM – 7:00 PM', hiSub: 'शाम का बैच', enSub: 'Evening Batch' },
];

export function DikshaClassesDemoSite({ onSubmitToBot }: DikshaClassesDemoSiteProps) {
  const [siteLang, setSiteLang] = useState<SiteLang>('hi');
  const [imgError, setImgError] = useState(false);

  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('kashipur');
  const [selectedBoard, setSelectedBoard] = useState('CBSE Board');
  const [studentClass, setStudentClass] = useState('Class 10');
  const [subject, setSubject] = useState('All Subjects');
  const [timing, setTiming] = useState('Morning');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  const isHi = siteLang === 'hi';

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = studentName.trim();
    const cleanPhone = phone.trim();

    if (!cleanName) {
      setFormError(isHi ? 'कृपया विद्यार्थी का नाम लिखें।' : 'Please enter student name.');
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(cleanPhone)) {
      setFormError(
        isHi
          ? 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें (6–9 से शुरू)।'
          : 'Please enter a valid 10-digit Indian mobile number.'
      );
      return;
    }

    const branchObj = BRANCHES.find((b) => b.id === selectedBranch) ?? BRANCHES[0];

    setFormError('');
    const formatted = `DIKSHA CLASSES - Admission Enquiry\nStudent: ${cleanName}\nMobile: ${cleanPhone}\nBranch: ${branchObj.name} (${branchObj.address})\nFaculty Contact: ${branchObj.faculty} (${branchObj.primaryPhone})\nBoard: ${selectedBoard}\nClass: ${studentClass}\nSubject: ${subject}\nBatch: ${timing}${
      message.trim() ? `\nNote: ${message.trim()}` : ''
    }`;

    setSubmittedMsg(formatted);
    onSubmitToBot(formatted, cleanName, `${selectedBoard} ${studentClass}`, timing);
  }

  return (
    <div className="overflow-hidden bg-[#0c0d10] text-[#e8e9ed]">
      {/* Sacred Shloka Bar */}
      <div className="bg-gradient-to-r from-[#171408] via-[#2a220e] to-[#171408] border-b border-[#d4af37]/40 py-1.5 px-4 text-center">
        <p className="font-serif text-xs sm:text-sm font-semibold tracking-wider text-[#f5d77f]">
          ॐ असतो मा सद्गमय । तमसो मा ज्योतिर्गमय ।
        </p>
      </div>

      {/* Brand Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0f1117] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-lg border border-[#d4af37] bg-black text-[#d4af37] font-serif font-black text-xs shadow-md">
            DC
          </div>
          <div>
            <div className="font-serif text-base sm:text-lg font-black tracking-wider text-[#f5d77f]">
              DIKSHA <span className="text-white">CLASSES</span>
            </div>
            <p className="text-[10px] text-amber-300/80 font-mono tracking-tight">
              EST. 1994 · Reg. UDYAM-UK-12-0052718
            </p>
          </div>
        </div>

        <nav aria-label="Diksha Classes sections" className="hidden md:flex items-center gap-5 text-xs font-semibold text-slate-300">
          <a href="#dc-official-card" className="hover:text-[#f5d77f]">
            {isHi ? 'ऑफ़िशियल कार्ड' : 'Official Card'}
          </a>
          <a href="#dc-branches" className="hover:text-[#f5d77f]">
            {isHi ? '3 सेंटर्स व फैकल्टी' : '3 Centers & Faculty'}
          </a>
          <a href="#dc-courses" className="hover:text-[#f5d77f]">
            {isHi ? 'बोर्ड व कोर्स' : 'Courses & Boards'}
          </a>
          <a href="#dc-enquiry" className="hover:text-[#f5d77f]">
            {isHi ? 'एडमिशन फॉर्म' : 'Admission Form'}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSiteLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
            className="rounded-md border border-[#d4af37]/60 bg-[#1e190b] px-3 py-1.5 text-xs font-bold text-[#f5d77f] transition-colors hover:bg-[#d4af37] hover:text-black"
          >
            {isHi ? 'English' : 'हिन्दी'}
          </button>
          <a
            href="tel:9917243444"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-amber-600 via-amber-500 to-[#d4af37] px-3 py-1.5 text-xs font-bold text-slate-950 shadow-md hover:scale-105 transition-transform"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>9917243444</span>
          </a>
        </div>
      </header>

      {/* Official Banner Image Showcase Section */}
      <section id="dc-official-card" className="p-4 sm:p-6 bg-gradient-to-b from-[#0f1117] to-[#141822]">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-0.5 text-[10px] font-bold text-amber-300 uppercase tracking-widest">
                <Sparkles className="h-3 w-3" />
                State · CBSE · NIOS Board Coaching
              </span>
              <h2 className="mt-1 font-serif text-xl sm:text-2xl font-black text-[#f5d77f]">
                GUIDING EVERY STEP — STUDY TO CAREER
              </h2>
            </div>
            <div className="flex items-center gap-1 text-amber-400 text-xs">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 text-[11px] font-bold text-slate-200">5.0 Star Rating</span>
            </div>
          </div>

          {/* Actual User Uploaded Banner Asset Display */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-[#d4af37]/70 shadow-2xl bg-black">
            {!imgError ? (
              <img
                src={BANNER_IMAGE_PATH}
                alt="Diksha Classes official card banner Kashipur Jaspur Khurd Rudrapur"
                onError={() => setImgError(true)}
                className="w-full h-auto object-contain transition-transform duration-500 hover:scale-[1.01]"
              />
            ) : (
              <div className="p-8 text-center bg-black border border-amber-500/30">
                <GraduationCap className="h-12 w-12 mx-auto text-[#d4af37]" />
                <h3 className="font-serif text-xl font-bold text-[#f5d77f] mt-2">DIKSHA CLASSES</h3>
                <p className="text-xs text-slate-400">Guiding Every Step - Study to Career</p>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <span className="font-mono text-[11px] text-[#f5d77f]">
              🏛️ Reg. No. UDYAM-UK-12-0052718 · Established 1994
            </span>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1 text-pink-400">
                <Instagram className="h-3.5 w-3.5" />
                @dikshaclasses
              </span>
              <span className="inline-flex items-center gap-1 text-sky-400">
                <QrCode className="h-3.5 w-3.5" />
                QR Verified Address
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Pillars (From official card) */}
      <section className="border-y border-white/10 bg-[#0d0f14] px-4 py-8">
        <div className="mx-auto max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-amber-500/30 bg-gradient-to-b from-[#1a160d] to-[#0f1118] p-4 text-center shadow-lg">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-amber-500/20 text-[#f5d77f] mb-3">
              <Users className="h-6 w-6" />
            </div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#f5d77f]">
              EXPERT FACULTIES
            </h4>
            <p className="mt-1 text-xs text-slate-300 font-medium">
              {isHi ? 'व्यक्तिगत ध्यान और अनुभवी मार्गदर्शन (Personalized Attention)' : 'Personalized Attention & Experienced Guidance'}
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-gradient-to-b from-[#1a160d] to-[#0f1118] p-4 text-center shadow-lg">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-amber-500/20 text-[#f5d77f] mb-3">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#f5d77f]">
              PROVEN RESULTS
            </h4>
            <p className="mt-1 text-xs text-slate-300 font-medium">
              {isHi ? 'आपकी सफलता हमारी प्राथमिकता (Your Success, Our Priority)' : 'Your Success, Our Priority'}
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-gradient-to-b from-[#1a160d] to-[#0f1118] p-4 text-center shadow-lg">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-amber-500/20 text-[#f5d77f] mb-3">
              <Target className="h-6 w-6" />
            </div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#f5d77f]">
              CAREER FOCUSED
            </h4>
            <p className="mt-1 text-xs text-slate-300 font-medium">
              {isHi ? 'मजबूत नींव, उज्ज्वल भविष्य (Strong Foundation, Bright Future)' : 'Strong Foundation, Bright Future'}
            </p>
          </div>
        </div>
      </section>

      {/* 3 Centers & Direct Contact Numbers */}
      <section id="dc-branches" className="px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-6">
            <span className="text-[11px] font-bold text-[#f5d77f] uppercase tracking-wider">
              3 Official Branches Across Uttarakhand
            </span>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-white">
              {isHi ? 'हमारे 3 प्रमुख सेंटर्स और संपर्क सूत्र' : 'Our 3 Centers & Faculty Contacts'}
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              {isHi
                ? 'काशीपुर, जसपुर खुर्द और रुद्रपुर में किसी भी सेंटर पर सीधे कॉल या WhatsApp करें'
                : 'Directly call or WhatsApp any branch in Kashipur, Jaspur Khurd or Rudrapur'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BRANCHES.map((b) => (
              <div
                key={b.id}
                className="rounded-2xl border border-amber-500/30 bg-[#12151f] p-5 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <h4 className="font-serif text-base font-bold text-[#f5d77f]">{b.name}</h4>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-amber-500/20 text-amber-300">
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-slate-300 font-medium leading-relaxed">
                    📍 {b.address}
                  </p>

                  <div className="mt-3 rounded-lg bg-black/40 border border-white/5 p-2.5">
                    <p className="text-[11px] text-amber-400 font-bold flex items-center gap-1">
                      <UserCheck className="h-3.5 w-3.5" />
                      Faculty: {b.faculty}
                    </p>
                    <div className="mt-1.5 space-y-1">
                      {b.phones.map((p) => (
                        <a
                          key={p}
                          href={`tel:${p}`}
                          className="flex items-center gap-1.5 text-xs text-slate-200 hover:text-[#f5d77f] font-mono"
                        >
                          <Phone className="h-3 w-3 text-emerald-400" />
                          <span>{p}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2">
                  <a
                    href={`tel:${b.primaryPhone}`}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-amber-500/20 border border-amber-500/40 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-black transition-colors"
                  >
                    <Phone className="h-3 w-3" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(`Hello ${b.faculty} (Diksha Classes ${b.name}), I want admission info for Class 6-12.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-[#128c4b] py-2 text-xs font-bold text-white hover:bg-[#0f7540] transition-colors"
                  >
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Boards & Courses */}
      <section id="dc-courses" className="border-t border-white/10 bg-[#0f1117] px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-6">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#f5d77f]">
              {isHi ? 'मान्यता प्राप्त बोर्ड और कक्षाएं' : 'Recognized Boards & Programs'}
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              State Board · CBSE Board · NIOS Board (Classes 6 to 12)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {BOARDS.map((bd) => (
              <div
                key={bd.id}
                className="rounded-xl border border-white/10 bg-[#161a24] p-4 text-center hover:border-amber-500/50 transition-colors"
              >
                <BookOpen className="h-5 w-5 mx-auto text-[#d4af37]" />
                <h4 className="mt-2 font-serif text-sm font-bold text-white">{bd.name}</h4>
                <span className="mt-1 inline-block rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                  {bd.badge}
                </span>
              </div>
            ))}
          </div>

          {/* Batches Grid */}
          <div className="rounded-2xl border border-amber-500/30 bg-[#131722] p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-serif text-sm font-bold text-[#f5d77f] flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {isHi ? 'बैच शेड्यूल (Batch Timings)' : 'Batch Schedule'}
              </h4>
              <span className="text-[11px] text-slate-400">Regular & Doubt Sessions</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {BATCHES.map((b) => (
                <div
                  key={b.id}
                  className="rounded-xl border border-white/10 bg-black/40 p-3.5 text-center"
                >
                  <p className="text-xs font-bold text-slate-300">{b.label}</p>
                  <p className="mt-1 font-mono text-sm font-extrabold text-[#f5d77f]">{b.time}</p>
                  <p className="mt-0.5 text-[10px] text-slate-400">{isHi ? b.hiSub : b.enSub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admission Enquiry Form */}
      <section id="dc-enquiry" className="px-4 py-8 sm:px-6 bg-gradient-to-b from-[#0c0d10] to-[#141926]">
        <div className="mx-auto max-w-2xl">
          <div className="text-center mb-6">
            <span className="text-[11px] font-bold text-[#f5d77f] uppercase tracking-wider">
              Online Admission Desk
            </span>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-white">
              {isHi ? 'ऑनलाइन एडमिशन व डेमो क्लास इन्क्वायरी' : 'Online Admission & Free Demo Class'}
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              {isHi
                ? 'फॉर्म भरें — यह सीधा हमारे WhatsApp बॉट और फैकल्टी तक पहुँचता है'
                : 'Fill out this form — directly routed to our WhatsApp Bot and faculty'}
            </p>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="rounded-2xl border-2 border-amber-500/40 bg-[#10131d] p-5 sm:p-6 shadow-2xl space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Student Name / विद्यार्थी का नाम *
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Mobile Number / मोबाइल नंबर *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Select Center / सेंटर *
                </label>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171a24] px-3 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
                >
                  <option value="kashipur">Kashipur (Cheema Chauraha)</option>
                  <option value="jaspur">Jaspur Khurd (Behind SDM Court)</option>
                  <option value="rudrapur">Rudrapur (Alliance City-1)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Board / बोर्ड *
                </label>
                <select
                  value={selectedBoard}
                  onChange={(e) => setSelectedBoard(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171a24] px-3 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
                >
                  <option value="CBSE Board">CBSE Board</option>
                  <option value="State Board">State Board</option>
                  <option value="NIOS Board">NIOS Board</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Class / कक्षा *
                </label>
                <select
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171a24] px-3 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
                >
                  <option value="Class 6">Class 6</option>
                  <option value="Class 7">Class 7</option>
                  <option value="Class 8">Class 8</option>
                  <option value="Class 9">Class 9</option>
                  <option value="Class 10">Class 10</option>
                  <option value="Class 11">Class 11</option>
                  <option value="Class 12">Class 12</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Subject Focus / विषय
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171a24] px-3 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
                >
                  <option value="All Subjects">All Subjects</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Science">Science (Physics/Chem/Bio)</option>
                  <option value="Commerce">Commerce &amp; Accounts</option>
                  <option value="English">English</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Preferred Batch Timing
                </label>
                <select
                  value={timing}
                  onChange={(e) => setTiming(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171a24] px-3 py-2.5 text-xs text-white focus:border-[#d4af37] focus:outline-none"
                >
                  <option value="Morning">Morning (7:00 AM – 9:00 AM)</option>
                  <option value="Afternoon">Afternoon (12:00 PM – 2:00 PM)</option>
                  <option value="Evening">Evening (4:00 PM – 7:00 PM)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300">
                Additional Note / कोई विशेष प्रश्न
              </label>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about batch start date, fees structure, or demo class..."
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-bold text-red-400">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-[#d4af37] py-3 text-xs sm:text-sm font-extrabold text-slate-950 shadow-xl hover:scale-[1.01] active:scale-95 transition-all"
            >
              <Send className="h-4 w-4" />
              <span>Submit Admission Enquiry (Test in Bot)</span>
            </button>

            {submittedMsg && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-4 text-xs text-emerald-200">
                <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Enquiry Successfully Submitted &amp; Routed to Faculty!</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-300">
                  Sent to WhatsApp bot simulation. You can also chat directly on real WhatsApp:
                </p>
                <a
                  href={buildWhatsAppUrl(submittedMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-bold text-amber-300 underline"
                >
                  Send on Real WhatsApp to Faculty →
                </a>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#090b10] px-4 py-6 text-center text-xs text-slate-400">
        <p className="font-serif text-sm font-bold text-[#f5d77f]">
          DIKSHA CLASSES · GUIDING EVERY STEP - STUDY TO CAREER
        </p>
        <p className="mt-1 text-[11px] text-slate-400">
          State · CBSE · NIOS Board Coaching · Est. 1994 · Reg. UDYAM-UK-12-0052718
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-4 text-[11px] text-amber-300/80">
          <span>Kashipur (Cheema Chauraha): 9917243444</span>
          <span>Jaspur Khurd (SDM Court): 9412606782</span>
          <span>Rudrapur (Alliance City-1): 6395740872</span>
        </div>
        <p className="mt-3 text-[10px] text-slate-500">
          Powered by Shivay Growth Studio — Digital Growth &amp; Interactive Web Systems for Kashipur
        </p>
      </footer>
    </div>
  );
}
