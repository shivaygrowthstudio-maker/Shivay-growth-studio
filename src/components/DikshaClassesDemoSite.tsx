import { FormEvent, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  MapPin,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface DikshaClassesDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, studentName: string, className: string, batch: string) => void;
}

type SiteLang = 'hi' | 'en';

const COURSES = [
  {
    id: 'c6-8',
    defaultClass: 'Class 8',
    title: 'Class 6–8',
    hiDesc: 'Maths, Science, English और सभी प्रमुख विषय।',
    enDesc: 'Maths, Science, English and all core foundation subjects.',
  },
  {
    id: 'c9-10',
    defaultClass: 'Class 10',
    title: 'Class 9–10',
    hiDesc: 'Concept Building, Board Preparation और Tests।',
    enDesc: 'Concept building, Board exam preparation and weekly tests.',
  },
  {
    id: 'c11-12',
    defaultClass: 'Class 12',
    title: 'Class 11–12',
    hiDesc: 'Science, Commerce और विषय आधारित मार्गदर्शन।',
    enDesc: 'Science, Commerce and subject-focused senior guidance.',
  },
  {
    id: 'special',
    defaultClass: 'Class 10',
    title: 'Special Classes',
    hiDesc: 'Revision, Doubt Sessions और Exam Preparation।',
    enDesc: 'Focused revision, doubt sessions and exam preparation.',
  },
];

const BATCHES = [
  { id: 'Morning', label: 'Morning', time: '7 AM – 9 AM', hiSub: 'सुबह का बैच', enSub: 'Morning Batch' },
  { id: 'Afternoon', label: 'Afternoon', time: '12 PM – 2 PM', hiSub: 'दोपहर का बैच', enSub: 'Afternoon Batch' },
  { id: 'Evening', label: 'Evening', time: '4 PM – 7 PM', hiSub: 'शाम का बैच', enSub: 'Evening Batch' },
];

export function DikshaClassesDemoSite({ onSubmitToBot }: DikshaClassesDemoSiteProps) {
  const [siteLang, setSiteLang] = useState<SiteLang>('hi');
  const [imgError, setImgError] = useState(false);

  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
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
    if (!studentClass) {
      setFormError(isHi ? 'कृपया कक्षा चुनें।' : 'Please select a class.');
      return;
    }

    setFormError('');
    const formatted = `Diksha Classes - Admission Enquiry\nStudent: ${cleanName}\nMobile: ${cleanPhone}\nClass: ${studentClass}\nSubject: ${subject}\nBatch: ${timing}${
      message.trim() ? `\nMessage: ${message.trim()}` : ''
    }`;

    setSubmittedMsg(formatted);
    onSubmitToBot(formatted, cleanName, studentClass, timing);
  }

  return (
    <div className="overflow-hidden bg-white text-[#26344d]">
      {/* Header matching DIKSHA CLASSES navy + orange identity */}
      <header className="flex flex-wrap items-center justify-between gap-3 bg-[#10234d] px-4 py-3 text-white">
        <div className="font-display text-base font-extrabold tracking-tight">
          DIKSHA <span className="text-[#ff7900]">CLASSES</span>
        </div>

        <nav aria-label="Diksha Classes demo sections" className="hidden sm:flex items-center gap-4 text-xs text-white/90">
          <a href="#dc-home" className="hover:text-[#ff9b37]">
            {isHi ? 'होम' : 'Home'}
          </a>
          <a href="#dc-about" className="hover:text-[#ff9b37]">
            {isHi ? 'हमारे बारे में' : 'About'}
          </a>
          <a href="#dc-courses" className="hover:text-[#ff9b37]">
            {isHi ? 'कोर्स' : 'Courses'}
          </a>
          <a href="#dc-batches" className="hover:text-[#ff9b37]">
            {isHi ? 'बैच' : 'Batches'}
          </a>
          <a href="#dc-contact" className="hover:text-[#ff9b37]">
            {isHi ? 'संपर्क' : 'Contact'}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setSiteLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
          className="rounded-md bg-[#ff7900] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#e56d00]"
        >
          {isHi ? 'English' : 'हिन्दी'}
        </button>
      </header>

      {/* Hero Banner */}
      <div
        id="dc-home"
        className="grid grid-cols-1 items-center gap-5 bg-gradient-to-br from-[#10234d] to-[#174b91] p-5 text-white sm:grid-cols-12 sm:p-6"
      >
        <div className="sm:col-span-7">
          <p className="text-[11px] font-semibold tracking-wider text-[#ff9b37]">
            Class 6 to 12 · Kashipur Coaching
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-extrabold leading-tight sm:text-[28px]">
            {isHi ? (
              <>
                मजबूत कॉन्सेप्ट्स,
                <br />
                <span className="text-[#ff9b37]">बेहतर भविष्य!</span>
              </>
            ) : (
              <>
                Strong Concepts,
                <br />
                <span className="text-[#ff9b37]">Brighter Future!</span>
              </>
            )}
          </h3>
          <p className="mt-2.5 text-xs leading-relaxed text-white/90 sm:text-sm">
            {isHi
              ? 'दीक्षा क्लासेस — मज़बूत कॉन्सेप्ट्स और व्यक्तिगत ध्यान। कक्षा 6 से 12 तक बेहतर शिक्षा और व्यक्तिगत मार्गदर्शन।'
              : 'Diksha Classes — Strong concepts and personal attention. Quality coaching and individual guidance for Classes 6 to 12.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href="#dc-courses"
              className="rounded-md bg-[#ff7900] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#e56d00]"
            >
              {isHi ? 'कोर्स देखें' : 'Explore Courses'}
            </a>
            <a
              href="#dc-contact"
              className="rounded-md bg-white px-4 py-2 text-xs font-bold text-[#10234d] transition-colors hover:bg-slate-100"
            >
              Admission Enquiry
            </a>
          </div>
        </div>

        <div className="sm:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/20 shadow-lg">
            {!imgError ? (
              <img
                src={STUDIO_IMAGES.coaching}
                alt="Diksha Classes smart classroom and coaching students"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="grid h-full w-full place-items-center bg-[#10234d] text-white"
              >
                <GraduationCap className="h-10 w-10 text-[#ff9b37]" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* About Us */}
      <section id="dc-about" className="bg-[#f3f6fc] px-5 py-6 text-center">
        <h4 className="font-display text-lg font-bold text-[#10234d]">
          {isHi ? 'हमारे बारे में' : 'About Us'}
        </h4>
        <p className="mt-0.5 text-xs text-slate-500">
          {isHi
            ? 'सीखने का सही तरीका, सफलता की सही दिशा'
            : 'The right way to learn, the right direction to succeed'}
        </p>
        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#26344d] sm:text-sm">
          {isHi
            ? 'हमारा उद्देश्य विद्यार्थियों की बुनियादी समझ मजबूत करना, नियमित अभ्यास कराना और हर विद्यार्थी को व्यक्तिगत ध्यान देना है।'
            : "Our goal is to strengthen students' fundamentals, provide regular practice and ensure individual attention."}
        </p>
      </section>

      {/* Courses Grid */}
      <section id="dc-courses" className="px-5 py-6">
        <div className="text-center">
          <h4 className="font-display text-lg font-bold text-[#10234d]">
            {isHi ? 'हमारे कोर्स' : 'Our Courses'}
          </h4>
          <p className="mt-0.5 text-xs text-slate-500">
            {isHi
              ? 'अपनी कक्षा के अनुसार कोर्स चुनें (क्लिक करके फॉर्म में भरें)'
              : 'Select a course to pre-fill the admission enquiry form'}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {COURSES.map((course) => {
            const selected = studentClass === course.defaultClass;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setStudentClass(course.defaultClass)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  selected
                    ? 'border-[#ff7900] bg-orange-50/70 shadow-sm'
                    : 'border-[#e9edf5] bg-white hover:border-[#174b91]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <BookOpen className="h-5 w-5 text-[#ff7900]" aria-hidden="true" />
                  {selected && (
                    <span className="text-[10px] font-bold text-[#ff7900]">
                      Selected
                    </span>
                  )}
                </div>
                <h5 className="mt-2 font-display text-sm font-bold text-[#174b91]">
                  {course.title}
                </h5>
                <p className="mt-1 text-xs leading-relaxed text-[#26344d]">
                  {isHi ? course.hiDesc : course.enDesc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Batch Timings */}
      <section id="dc-batches" className="bg-[#10234d] px-5 py-6 text-white">
        <div className="text-center">
          <h4 className="font-display text-lg font-bold text-white">
            {isHi ? 'बैच टाइमिंग' : 'Batch Timings'}
          </h4>
          <p className="mt-0.5 text-xs text-slate-300">
            {isHi
              ? 'अपनी सुविधा के अनुसार बैच चुनें'
              : 'Choose a batch according to your convenience'}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {BATCHES.map((b) => {
            const active = timing === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setTiming(b.id)}
                className={`rounded-xl border p-3.5 text-center transition-all ${
                  active
                    ? 'border-[#ff7900] bg-white ring-2 ring-[#ff7900]/40'
                    : 'border-white/10 bg-white hover:border-[#ff9b37]'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#174b91]">
                  <Clock className="h-3.5 w-3.5 text-[#ff7900]" aria-hidden="true" />
                  <span>{b.label}</span>
                </div>
                <div className="mt-1.5 font-display text-base font-extrabold text-[#ff7900] tabular-nums">
                  {b.time}
                </div>
                <p className="mt-0.5 text-[11px] text-[#26344d]">
                  {isHi ? b.hiSub : b.enSub}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Why Choose Diksha Classes */}
      <section className="bg-[#f3f6fc] px-5 py-6">
        <div className="text-center">
          <h4 className="font-display text-lg font-bold text-[#10234d]">
            {isHi ? 'दीक्षा क्लासेस क्यों चुनें?' : 'Why Choose Diksha Classes?'}
          </h4>
          <p className="mt-0.5 text-xs text-slate-500">
            {isHi ? 'आपकी सफलता हमारी प्राथमिकता' : 'Your success is our priority'}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: Users, title: 'Personal Attention', desc: 'हर विद्यार्थी पर व्यक्तिगत ध्यान।' },
            { icon: Lightbulb, title: 'Strong Concepts', desc: 'विषयों की बुनियादी समझ पर फोकस।' },
            { icon: Award, title: 'Regular Tests', desc: 'नियमित अभ्यास और मूल्यांकन।' },
            { icon: HelpCircle, title: 'Doubt Support', desc: 'सवाल पूछने और समझने का अवसर।' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#e9edf5] bg-white p-3.5 text-center shadow-xs"
              >
                <Icon className="mx-auto h-5 w-5 text-[#ff7900]" aria-hidden="true" />
                <h5 className="mt-2 font-display text-xs font-bold text-[#174b91]">
                  {item.title}
                </h5>
                <p className="mt-1 text-[11px] leading-snug text-[#26344d]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Admission Enquiry Form */}
      <section id="dc-contact" className="bg-[#eaf0fa] px-5 py-6">
        <div className="text-center">
          <h4 className="font-display text-lg font-bold text-[#10234d]">
            Admission Enquiry Form
          </h4>
          <p className="mt-0.5 text-xs text-slate-600">
            {isHi
              ? 'आज ही जानकारी प्राप्त करें और कॉलबैक का अनुरोध करें।'
              : 'Get information and request a callback today.'}
          </p>
        </div>

        <form
          onSubmit={handleFormSubmit}
          className="mx-auto mt-4 max-w-lg space-y-3 rounded-xl bg-white p-4 shadow-md sm:p-5"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="dc-name" className="block text-xs font-bold text-[#26344d]">
                Student Name / विद्यार्थी का नाम
              </label>
              <input
                id="dc-name"
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter student name"
                className="mt-1 w-full rounded-md border border-[#d7dfeb] px-3 py-2 text-xs text-[#26344d] focus:border-[#174b91] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="dc-phone" className="block text-xs font-bold text-[#26344d]">
                Mobile Number / मोबाइल नंबर
              </label>
              <input
                id="dc-phone"
                type="tel"
                required
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10 digit mobile number"
                className="mt-1 w-full rounded-md border border-[#d7dfeb] px-3 py-2 text-xs text-[#26344d] focus:border-[#174b91] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="dc-class" className="block text-xs font-bold text-[#26344d]">
                Class / कक्षा
              </label>
              <select
                id="dc-class"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#d7dfeb] bg-white px-2.5 py-2 text-xs text-[#26344d] focus:border-[#174b91] focus:outline-none"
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

            <div>
              <label htmlFor="dc-subject" className="block text-xs font-bold text-[#26344d]">
                Subject / विषय
              </label>
              <select
                id="dc-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#d7dfeb] bg-white px-2.5 py-2 text-xs text-[#26344d] focus:border-[#174b91] focus:outline-none"
              >
                <option value="All Subjects">All Subjects</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Biology">Biology</option>
                <option value="English">English</option>
              </select>
            </div>

            <div>
              <label htmlFor="dc-timing" className="block text-xs font-bold text-[#26344d]">
                Preferred Batch
              </label>
              <select
                id="dc-timing"
                value={timing}
                onChange={(e) => setTiming(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#d7dfeb] bg-white px-2.5 py-2 text-xs text-[#26344d] focus:border-[#174b91] focus:outline-none"
              >
                <option value="Morning">Morning (7–9 AM)</option>
                <option value="Afternoon">Afternoon (12–2 PM)</option>
                <option value="Evening">Evening (4–7 PM)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="dc-message" className="block text-xs font-bold text-[#26344d]">
              Message / अन्य जानकारी
            </label>
            <textarea
              id="dc-message"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your message"
              className="mt-1 w-full rounded-md border border-[#d7dfeb] px-3 py-2 text-xs text-[#26344d] focus:border-[#174b91] focus:outline-none"
            />
          </div>

          {formError && (
            <p role="alert" className="text-xs font-semibold text-red-600">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#ff7900] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#e56d00]"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Submit Enquiry (Test in WhatsApp Bot)</span>
          </button>

          {submittedMsg && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-950">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Enquiry Sent to WhatsApp Bot Simulator!</span>
              </div>
              <a
                href={buildWhatsAppUrl(submittedMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-bold text-[#10234d] underline"
              >
                Open on Real WhatsApp →
              </a>
            </div>
          )}
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b1836] px-4 py-5 text-center text-xs text-white">
        <p className="font-display text-sm font-bold">
          DIKSHA <span className="text-[#ff9b37]">CLASSES</span>
        </p>
        <p className="mt-1 text-white/80">
          {isHi
            ? 'मजबूत कॉन्सेप्ट्स और व्यक्तिगत ध्यान'
            : 'Strong concepts and personal attention'}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] text-white/85">
          <span className="inline-flex items-center gap-1">
            <Phone className="h-3 w-3 text-[#ff9b37]" aria-hidden="true" />
            Kashipur Coaching Desk
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3 text-[#ff9b37]" aria-hidden="true" />
            Kashipur, Uttarakhand
          </span>
        </div>
        <p className="mt-2 text-[11px] text-white/60">
          © 2026 Diksha Classes | Powered by Shivay Growth Studio
        </p>
      </footer>
    </div>
  );
}
