import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  GraduationCap,
  Send,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface BhuvikaInstituteDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    studentName: string,
    course: string
  ) => void;
}

type SiteLang = 'hi' | 'en';

interface BhuvikaCourse {
  name: string;
  fee: string;
  duration: string;
}

const COURSES: BhuvikaCourse[] = [
  { name: 'Foundation Course', fee: '₹5,000', duration: '3 Months' },
  { name: 'Competitive Exam', fee: '₹8,000', duration: '6 Months' },
  { name: 'Computer Course', fee: '₹3,000', duration: '3 Months' },
  { name: 'English Speaking', fee: '₹2,500', duration: '2 Months' },
  { name: 'Advanced Coaching', fee: '₹10,000', duration: '6 Months' },
  { name: 'Personality Development', fee: '₹2,000', duration: '2 Months' },
];

const FACULTY = [
  {
    initials: 'M1',
    name: 'Mr. Faculty 01',
    subject: 'Mathematics & Reasoning',
    experience: '8+ Years',
  },
  {
    initials: 'F2',
    name: 'Ms. Faculty 02',
    subject: 'English & Communication',
    experience: '6+ Years',
  },
  {
    initials: 'G3',
    name: 'Mr. Faculty 03',
    subject: 'General Studies',
    experience: '10+ Years',
  },
];

const RESULTS = [
  { title: 'Student Achievement 01', score: '95%', desc: 'Demo Topper Achievement' },
  { title: 'Student Achievement 02', score: '92%', desc: 'Demo Academic Achievement' },
  { title: 'Student Achievement 03', score: '90%', desc: 'Demo Academic Achievement' },
];

const QUALIFICATIONS = [
  '10th Pass',
  '12th Pass',
  'Graduate',
  'Post Graduate',
  'Other',
];

export function BhuvikaInstituteDemoSite({
  onSubmitToBot,
}: BhuvikaInstituteDemoSiteProps) {
  const [siteLang, setSiteLang] = useState<SiteLang>('hi');
  const [heroImgError, setHeroImgError] = useState(false);

  const [student, setStudent] = useState('');
  const [phone, setPhone] = useState('');
  const [father, setFather] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('Foundation Course');
  const [qualification, setQualification] = useState('12th Pass');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  const isHi = siteLang === 'hi';

  function handleChooseCourse(courseName: string) {
    setCourse(courseName);
    const el = document.getElementById('bi-admission');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanStudent = student.trim();
    const cleanPhone = phone.trim();

    if (!cleanStudent) {
      setFormError(
        isHi ? 'कृपया छात्र का पूरा नाम लिखें।' : 'Please enter student full name.'
      );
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
    if (!course) {
      setFormError(isHi ? 'कृपया एक कोर्स चुनें।' : 'Please select a course.');
      return;
    }

    setFormError('');
    const formatted = `New Admission Enquiry - Bhuvika Institute\nStudent: ${cleanStudent}\nMobile: ${cleanPhone}${
      father.trim() ? `\nFather: ${father.trim()}` : ''
    }${email.trim() ? `\nEmail: ${email.trim()}` : ''}\nCourse: ${course}\nQualification: ${qualification}${
      message.trim() ? `\nMessage: ${message.trim()}` : ''
    }`;

    setSubmittedMsg(formatted);
    onSubmitToBot(formatted, cleanStudent, course);
  }

  return (
    <div className="overflow-hidden bg-[#f5f7fc] text-[#26334b]">
      {/* Sticky Header matching Navy + Gold identity */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 bg-[#101d3a] px-4 py-3 text-white shadow-sm">
        <div className="flex items-center gap-1.5 font-display text-base font-extrabold tracking-tight text-[#e6b84a]">
          <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>BHUVIKA INSTITUTE</span>
        </div>

        <nav
          aria-label="Bhuvika Institute demo sections"
          className="hidden sm:flex items-center gap-4 text-xs text-white/90"
        >
          <a href="#bi-home" className="hover:text-[#e6b84a]">
            {isHi ? 'होम' : 'Home'}
          </a>
          <a href="#bi-courses" className="hover:text-[#e6b84a]">
            {isHi ? 'कोर्सेज' : 'Courses'}
          </a>
          <a href="#bi-faculty" className="hover:text-[#e6b84a]">
            {isHi ? 'फैकल्टी' : 'Faculty'}
          </a>
          <a href="#bi-results" className="hover:text-[#e6b84a]">
            {isHi ? 'रिजल्ट' : 'Results'}
          </a>
          <a href="#bi-admission" className="hover:text-[#e6b84a]">
            {isHi ? 'एडमिशन' : 'Admission'}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setSiteLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
          className="rounded-md border border-[#e6b84a] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#e6b84a] hover:text-[#101d3a]"
        >
          {isHi ? 'EN / हिंदी' : 'हिंदी / EN'}
        </button>
      </header>

      {/* Official Bhuvika Institute Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#d7deea] bg-white p-0">
        <img
          src={STUDIO_IMAGES.bhuvikaInstituteBanner}
          alt="Bhuvika Institute — Learn, Grow, Lead"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Hero Section */}
      <section id="bi-home" className="relative overflow-hidden bg-[#101d3a] px-5 py-10 text-center text-white">
        {!heroImgError ? (
          <img
            src={STUDIO_IMAGES.coaching}
            alt="Bhuvika Institute classroom and student preparation backdrop"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#101d3a]/95 via-[#19396d]/85 to-[#101d3a]/95"
        />

        <div className="relative z-10 mx-auto max-w-xl">
          <h1 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
            {isHi ? 'उज्ज्वल भविष्य की शुरुआत' : 'Start Your Bright Future'}
          </h1>
          <p className="mt-2.5 text-xs text-slate-200 sm:text-sm">
            {isHi
              ? 'भुविका इंस्टीट्यूट के साथ अपने सपनों को नई उड़ान दें।'
              : 'Give your dreams a new direction with Bhuvika Institute.'}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <a
              href="#bi-courses"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#e6b84a] px-4 py-2 text-xs font-bold text-[#17233e] transition-colors hover:bg-[#ecc45f]"
            >
              <span>{isHi ? 'कोर्स देखें' : 'Explore Courses'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#bi-admission"
              className="inline-flex items-center rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#101d3a] transition-colors hover:bg-slate-100"
            >
              {isHi ? 'अभी एडमिशन लें' : 'Apply Now'}
            </a>
          </div>
        </div>
      </section>

      {/* 4-Column Stats Strip */}
      <div className="grid grid-cols-2 gap-2 border-b border-[#d7deea] bg-white px-4 py-4 sm:grid-cols-4">
        {[
          { num: '500+', label: 'Students' },
          { num: '20+', label: 'Expert Faculty' },
          { num: '50+', label: 'Courses / Batches' },
          { num: '95%', label: 'Demo Success Rate' },
        ].map((stat) => (
          <div key={stat.label} className="p-2 text-center">
            <p className="font-display text-lg font-extrabold text-[#b58927] tabular-nums">
              {stat.num}
            </p>
            <p className="text-[11px] text-[#718096]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Our Courses */}
      <section id="bi-courses" className="px-4 py-8 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-xl font-bold text-[#101d3a]">
            {isHi ? 'हमारे कोर्सेज' : 'Our Courses'}
          </h2>
          <p className="mt-1 text-xs text-[#718096]">
            {isHi ? 'अपने भविष्य के लिए सही कोर्स चुनें' : 'Choose the right course for your future'}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {COURSES.map((c) => (
            <div
              key={c.name}
              className="flex flex-col justify-between rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <GraduationCap className="h-4 w-4 text-[#19396d]" aria-hidden="true" />
                  <span className="text-[11px] font-medium text-[#718096]">
                    {c.duration}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-sm font-bold text-[#101d3a]">
                  {c.name}
                </h3>
                <p className="mt-1 font-display text-base font-extrabold text-[#ad811e] tabular-nums">
                  {c.fee}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleChooseCourse(c.name)}
                className="mt-3 w-full rounded-lg bg-[#e6b84a] px-3 py-2 text-xs font-bold text-[#17233e] transition-colors hover:bg-[#ecc45f]"
              >
                {isHi ? 'अभी आवेदन करें' : 'Apply Now'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Expert Faculty */}
      <section id="bi-faculty" className="border-t border-[#e2e8f0] bg-white px-4 py-8 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-xl font-bold text-[#101d3a]">
            {isHi ? 'हमारी अनुभवी फैकल्टी' : 'Our Expert Faculty'}
          </h2>
          <p className="mt-1 text-xs text-[#718096]">
            {isHi ? 'समर्पित मेंटर्स से सीखें' : 'Learn from dedicated mentors'}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {FACULTY.map((f) => (
            <div
              key={f.name}
              className="rounded-xl border border-[#e2e8f0] bg-[#f5f7fc] p-4 text-center"
            >
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#19396d] font-display text-sm font-extrabold text-[#e6b84a]">
                {f.initials}
              </div>
              <h3 className="mt-3 font-display text-sm font-bold text-[#101d3a]">
                {f.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#26334b]">{f.subject}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#718096]">
                <UserCheck className="h-3 w-3 text-[#b58927]" aria-hidden="true" />
                <span>Experience: {f.experience}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Results */}
      <section id="bi-results" className="border-t border-[#e2e8f0] px-4 py-8 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-xl font-bold text-[#101d3a]">
            {isHi ? 'हमारे शानदार रिजल्ट' : 'Our Results'}
          </h2>
          <p className="mt-1 text-xs text-[#718096]">
            {isHi ? 'सफलता की कहानियाँ जो प्रेरित करती हैं' : 'Success stories that inspire'}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {RESULTS.map((r) => (
            <div
              key={r.title}
              className="rounded-xl border border-[#e6b84a]/70 bg-[#eef5ff] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#101d3a]">{r.title}</span>
                <Award className="h-4 w-4 text-[#b58927]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl font-extrabold text-[#19396d] tabular-nums">
                {r.score}
              </p>
              <p className="mt-1 text-[11px] text-[#4b5c76]">{r.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-[11px] text-[#718096]">
          Note: All names and results are sample demo content.
        </p>
      </section>

      {/* Online Admission Registration Form */}
      <section id="bi-admission" className="border-t border-[#e2e8f0] bg-white px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-xl">
          <div className="text-center">
            <h2 className="font-display text-xl font-bold text-[#101d3a]">
              {isHi ? 'ऑनलाइन एडमिशन रजिस्ट्रेशन' : 'Online Admission Registration'}
            </h2>
            <p className="mt-1 text-xs text-[#718096]">
              {isHi
                ? 'अपनी जानकारी भरें और हमारी टीम से संपर्क प्राप्त करें।'
                : 'Fill in your details and our team will contact you.'}
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-[#d7deea] bg-[#f5f7fc] p-5 shadow-xs">
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bi-student"
                    className="mb-1 block text-xs font-bold text-[#101d3a]"
                  >
                    {isHi ? 'छात्र का पूरा नाम *' : 'Student Full Name *'}
                  </label>
                  <input
                    id="bi-student"
                    type="text"
                    value={student}
                    onChange={(e) => setStudent(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-[#d7deea] bg-white px-3 py-2 text-xs text-[#26334b] focus:border-[#19396d] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bi-phone"
                    className="mb-1 block text-xs font-bold text-[#101d3a]"
                  >
                    {isHi ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    id="bi-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10 digit mobile number"
                    className="w-full rounded-lg border border-[#d7deea] bg-white px-3 py-2 text-xs text-[#26334b] focus:border-[#19396d] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bi-father"
                    className="mb-1 block text-xs font-bold text-[#101d3a]"
                  >
                    {isHi ? 'पिता का नाम' : "Father's Name"}
                  </label>
                  <input
                    id="bi-father"
                    type="text"
                    value={father}
                    onChange={(e) => setFather(e.target.value)}
                    placeholder="Father's name"
                    className="w-full rounded-lg border border-[#d7deea] bg-white px-3 py-2 text-xs text-[#26334b] focus:border-[#19396d] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bi-email"
                    className="mb-1 block text-xs font-bold text-[#101d3a]"
                  >
                    {isHi ? 'ईमेल पता' : 'Email Address'}
                  </label>
                  <input
                    id="bi-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full rounded-lg border border-[#d7deea] bg-white px-3 py-2 text-xs text-[#26334b] focus:border-[#19396d] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bi-course"
                    className="mb-1 block text-xs font-bold text-[#101d3a]"
                  >
                    {isHi ? 'कोर्स चुनें *' : 'Select Course *'}
                  </label>
                  <select
                    id="bi-course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full rounded-lg border border-[#d7deea] bg-white px-3 py-2 text-xs text-[#26334b] focus:border-[#19396d] focus:outline-none"
                  >
                    {COURSES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} — {c.fee}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="bi-qual"
                    className="mb-1 block text-xs font-bold text-[#101d3a]"
                  >
                    {isHi ? 'शैक्षणिक योग्यता' : 'Qualification'}
                  </label>
                  <select
                    id="bi-qual"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full rounded-lg border border-[#d7deea] bg-white px-3 py-2 text-xs text-[#26334b] focus:border-[#19396d] focus:outline-none"
                  >
                    {QUALIFICATIONS.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="bi-msg"
                  className="mb-1 block text-xs font-bold text-[#101d3a]"
                >
                  {isHi ? 'अन्य जानकारी' : 'Message'}
                </label>
                <textarea
                  id="bi-msg"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your message"
                  className="w-full rounded-lg border border-[#d7deea] bg-white px-3 py-2 text-xs text-[#26334b] focus:border-[#19396d] focus:outline-none"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700"
                >
                  {formError}
                </p>
              )}

              {submittedMsg && (
                <div className="rounded-lg border border-emerald-200 bg-[#e9f8ed] p-3 text-xs text-[#176b35]">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Registration Details Ready!</span>
                  </div>
                  <p className="mt-1">
                    {isHi
                      ? 'आपका एडमिशन विवरण दाईं ओर WhatsApp बॉट में भेज दिया गया है।'
                      : 'Your registration details have been synced to the WhatsApp Bot simulator.'}
                  </p>
                  <a
                    href={buildWhatsAppUrl(submittedMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[#e6b84a] px-3 py-1.5 text-xs font-bold text-[#17233e]"
                  >
                    <span>Send Registration on WhatsApp</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#e6b84a] px-4 py-2.5 text-xs font-bold text-[#17233e] transition-colors hover:bg-[#ecc45f]"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isHi ? 'एडमिशन फॉर्म सबमिट करें' : 'Submit Admission Form'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#101d3a] px-4 py-5 text-center text-[11px] text-[#aebbd0]">
        <p className="font-display text-sm font-bold text-white">BHUVIKA INSTITUTE</p>
        <p className="mt-1">उज्ज्वल भविष्य की शुरुआत — भुविका इंस्टीट्यूट के साथ।</p>
        <p className="mt-2 text-white/85">
          Website Demo by{' '}
          <strong className="text-[#e6b84a]">Shivay Growth Studio</strong>
        </p>
      </footer>
    </div>
  );
}
