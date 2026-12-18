import { FormEvent, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Send,
  Target,
  UserCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface CivilsClubDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, studentName: string, courseName: string) => void;
}

type CourseKey = 'upsc' | 'pcs' | 'prelims' | 'mains';
type SiteLang = 'hi' | 'en';

interface CivilsCourse {
  name: string;
  duration: string;
  fee: number;
  syllabus: string[];
}

const COURSES: Record<CourseKey, CivilsCourse> = {
  upsc: {
    name: 'UPSC Foundation',
    duration: '12 Months',
    fee: 75000,
    syllabus: [
      'Indian History',
      'Indian Geography',
      'Indian Polity',
      'Indian Economy',
      'Environment',
      'CSAT',
      'Current Affairs',
      'Mock Tests',
    ],
  },
  pcs: {
    name: 'State PCS',
    duration: '10 Months',
    fee: 55000,
    syllabus: [
      'General Studies',
      'State GK',
      'History',
      'Geography',
      'Indian Polity',
      'Current Affairs',
      'Mock Tests',
    ],
  },
  prelims: {
    name: 'Prelims Batch',
    duration: '6 Months',
    fee: 25000,
    syllabus: ['GS Paper I', 'CSAT', 'Current Affairs', 'Previous Year Papers', 'Mock Tests'],
  },
  mains: {
    name: 'Mains Batch',
    duration: '6 Months',
    fee: 35000,
    syllabus: [
      'GS Paper I',
      'GS Paper II',
      'GS Paper III',
      'GS Paper IV',
      'Essay Writing',
      'Answer Writing',
      'Test Series',
    ],
  },
};

function formatINR(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`;
}

function getTodayIso(): string {
  const today = new Date();
  return new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split('T')[0];
}

export function CivilsClubDemoSite({ onSubmitToBot }: CivilsClubDemoSiteProps) {
  const [lang, setLang] = useState<SiteLang>('hi');
  const [selectedCourseKey, setSelectedCourseKey] = useState<CourseKey>('upsc');
  const [imgError, setImgError] = useState(false);

  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [batch, setBatch] = useState('Morning Batch');
  const [applicationType, setApplicationType] = useState('Book Counselling');
  const [date, setDate] = useState('');
  const [education, setEducation] = useState('Graduation Completed');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  const isEn = lang === 'en';
  const activeCourse = COURSES[selectedCourseKey];
  const minDate = getTodayIso();

  function handleSelectCourse(key: CourseKey) {
    setSelectedCourseKey(key);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMobile = mobile.trim();

    if (!cleanName) {
      setFormError(isEn ? 'Please enter student full name.' : 'कृपया अपना पूरा नाम लिखें।');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      setFormError(
        isEn
          ? 'Please enter a valid 10-digit Indian mobile number.'
          : 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।'
      );
      return;
    }

    setFormError('');
    const details =
      `THE CIVILS CLUB - NEW ENQUIRY\n\n` +
      `Name: ${cleanName}\nMobile: ${cleanMobile}\nEmail: ${email.trim() || 'Not provided'}\n` +
      `Course: ${activeCourse.name}\nDuration: ${activeCourse.duration}\n` +
      `Demo Fee: ${formatINR(activeCourse.fee)}\n` +
      `Batch: ${batch}\n` +
      `Type: ${applicationType}\n` +
      `Date: ${date || 'Not selected'}\n` +
      `Education: ${education}` +
      (message.trim() ? `\nMessage: ${message.trim()}` : '');

    setSubmittedMsg(details);
    onSubmitToBot(details, cleanName, activeCourse.name);
  }

  return (
    <div className="overflow-hidden bg-[#faf8f2] text-[#25364a]">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 bg-[#102a43] px-4 py-3 text-white">
        <div>
          <div className="font-display text-base font-extrabold tracking-wide text-[#d6ad60]">
            THE CIVILS CLUB
          </div>
          <p className="text-[9px] tracking-[2px] text-white/85">
            LEARN · PREPARE · ACHIEVE
          </p>
        </div>

        <select
          aria-label="Select Civils Club demo language"
          value={lang}
          onChange={(e) => setLang(e.target.value as SiteLang)}
          className="rounded-md bg-white px-2.5 py-1.5 text-xs font-bold text-[#102a43] focus:outline-none"
        >
          <option value="hi">हिंदी</option>
          <option value="en">English</option>
        </select>
      </header>

      {/* Secondary Nav */}
      <nav
        aria-label="The Civils Club sections"
        className="flex gap-4 overflow-x-auto bg-[#173f5f] px-4 py-2 text-xs text-white/95 whitespace-nowrap"
      >
        <a href="#cc-home" className="hover:text-[#d6ad60]">Home</a>
        <a href="#cc-about" className="hover:text-[#d6ad60]">About</a>
        <a href="#cc-courses" className="hover:text-[#d6ad60]">Courses</a>
        <a href="#cc-syllabus" className="hover:text-[#d6ad60]">Syllabus</a>
        <a href="#cc-admission" className="hover:text-[#d6ad60]">Admission</a>
        <a href="#cc-faq" className="hover:text-[#d6ad60]">FAQ</a>
      </nav>

      {/* Official The Civils Club Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#d6ad60]/30 bg-[#0d1f35] p-0">
        <img
          src={STUDIO_IMAGES.civilsClubBanner}
          alt="The Civils Club — Building Better Together"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Hero */}
      <div id="cc-home" className="relative overflow-hidden px-5 py-9 text-center text-white">
        {!imgError ? (
          <img
            src={STUDIO_IMAGES.coaching}
            alt="The Civils Club UPSC and State PCS preparation classroom"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(120deg, rgba(16,42,67,0.92), rgba(23,63,95,0.9))',
          }}
        />
        <div className="relative z-10">
          <p className="text-[11px] font-bold tracking-widest text-[#d6ad60]">
            ADMISSIONS OPEN · SMART DEMO
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
            {isEn ? (
              <>
                Your Dream <span className="text-[#d6ad60]">IAS</span>,
                <br />
                Our Guidance.
              </>
            ) : (
              <>
                आपका लक्ष्य <span className="text-[#d6ad60]">IAS</span>,
                <br />
                हमारी जिम्मेदारी मार्गदर्शन।
              </>
            )}
          </h3>
          <p className="mx-auto mt-2.5 max-w-lg text-xs leading-relaxed text-slate-200 sm:text-sm">
            {isEn
              ? 'Structured guidance, expert strategy and smart learning for Civil Services preparation.'
              : 'सिविल सेवा की तैयारी के लिए Structured Guidance, Expert Strategy और Smart Learning का अनुभव।'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <a
              href="#cc-courses"
              className="rounded-lg bg-[#d6ad60] px-4 py-2 text-xs font-bold text-[#102a43] transition-colors hover:bg-[#c89c4d]"
            >
              {isEn ? 'Explore Courses →' : 'कोर्स देखें →'}
            </a>
            <a
              href="#cc-admission"
              className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#102a43] transition-colors hover:bg-slate-100"
            >
              {isEn ? 'Apply Now' : 'अभी आवेदन करें'}
            </a>
          </div>
        </div>
      </div>

      {/* About */}
      <section id="cc-about" className="px-4 py-6 sm:px-5">
        <div className="text-center">
          <h4 className="font-display text-lg font-bold text-[#102a43]">
            Welcome to The Civils Club
          </h4>
          <p className="text-xs text-slate-600">आपकी सिविल सेवा तैयारी का स्मार्ट साथी</p>
        </div>
        <div className="mt-3 rounded-xl border border-[#eadbb9] bg-white p-4 shadow-xs">
          <h5 className="font-display text-sm font-bold text-[#102a43]">हमारा उद्देश्य</h5>
          <p className="mt-1 text-xs leading-relaxed text-[#25364a]">
            छात्रों को UPSC और State PCS परीक्षाओं के लिए व्यवस्थित पाठ्यक्रम, नियमित अभ्यास, टेस्ट सीरीज और मार्गदर्शन उपलब्ध कराने का एक आधुनिक प्लेटफॉर्म।
          </p>
        </div>
      </section>

      {/* Our Courses & Programs */}
      <section id="cc-courses" className="px-4 py-4 sm:px-5">
        <div className="text-center">
          <h4 className="font-display text-lg font-bold text-[#102a43]">
            Our Courses &amp; Programs
          </h4>
          <p className="text-xs text-slate-600">किसी भी कोर्स पर क्लिक करके सिलेबस व फीस देखें</p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(Object.keys(COURSES) as CourseKey[]).map((key) => {
            const c = COURSES[key];
            const isSelected = selectedCourseKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectCourse(key)}
                className={`rounded-xl border bg-white p-4 text-left shadow-xs transition-all ${
                  isSelected
                    ? 'border-[#d6ad60] ring-2 ring-[#d6ad60]/40'
                    : 'border-slate-200 hover:border-[#173f5f]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#75531b]">
                  <span>{c.duration}</span>
                  {isSelected && <span className="text-[#102a43]">Selected</span>}
                </div>
                <h5 className="mt-1.5 font-display text-sm font-bold text-[#102a43]">
                  {c.name}
                </h5>
                <p className="mt-1 font-display text-lg font-extrabold text-[#a77c2d] tabular-nums">
                  {formatINR(c.fee)}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Structured course with syllabus and practice.
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Course Details & Syllabus */}
      <section id="cc-syllabus" className="bg-white px-4 py-6 sm:px-5">
        <div className="text-center">
          <h4 className="font-display text-lg font-bold text-[#102a43]">
            Course Details &amp; Syllabus
          </h4>
          <p className="text-xs text-slate-600">कोर्स चुनते ही पूरी जानकारी देखें</p>
        </div>

        <div className="mx-auto mt-3 max-w-xl rounded-xl border border-[#eadbb9] bg-[#faf8f2] p-4">
          <label
            htmlFor="cc-course-select"
            className="block text-xs font-bold text-[#102a43]"
          >
            Select Your Course
          </label>
          <select
            id="cc-course-select"
            value={selectedCourseKey}
            onChange={(e) => handleSelectCourse(e.target.value as CourseKey)}
            className="mt-1.5 w-full rounded-lg border border-[#d8dee8] bg-white px-3 py-2 text-xs font-semibold text-[#102a43]"
          >
            <option value="upsc">UPSC Foundation</option>
            <option value="pcs">State PCS</option>
            <option value="prelims">Prelims Batch</option>
            <option value="mains">Mains Batch</option>
          </select>

          <div className="mt-3 rounded-lg border border-[#eadbb9] bg-white p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-display text-sm font-bold text-[#102a43]">
                {activeCourse.name}
              </h5>
              <span className="text-xs font-bold text-[#a77c2d] tabular-nums">
                {activeCourse.duration} · {formatINR(activeCourse.fee)}
              </span>
            </div>
            <p className="mt-2 text-xs font-bold text-[#173f5f]">Syllabus Includes:</p>
            <ul className="mt-1.5 grid grid-cols-2 gap-1 text-xs text-[#25364a]">
              {activeCourse.syllabus.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#102a43] px-4 py-6 text-white sm:px-5">
        <h4 className="text-center font-display text-lg font-bold text-white">
          Why Choose Us?
        </h4>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: BookOpen, title: 'Structured Syllabus', desc: 'सुव्यवस्थित पाठ्यक्रम।' },
            { icon: ClipboardCheck, title: 'Mock Tests', desc: 'नियमित टेस्ट अभ्यास।' },
            { icon: Target, title: 'Exam Strategy', desc: 'लक्ष्य आधारित तैयारी।' },
            { icon: Compass, title: 'Guidance', desc: 'व्यक्तिगत मार्गदर्शन।' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-xl bg-white p-3 text-center text-[#102a43]">
                <Icon className="mx-auto h-5 w-5 text-[#a77c2d]" aria-hidden="true" />
                <p className="mt-1.5 font-display text-xs font-bold">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Smart Admission & Counselling Form */}
      <section id="cc-admission" className="px-4 py-6 sm:px-5">
        <div className="text-center">
          <h4 className="font-display text-lg font-bold text-[#102a43]">
            Smart Admission &amp; Counselling
          </h4>
          <p className="text-xs text-slate-600">अपनी जानकारी भरें और आवेदन WhatsApp पर भेजें</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-3 max-w-xl space-y-3 rounded-xl bg-white p-4 shadow-sm sm:p-5"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="cc-name" className="block text-xs font-bold text-[#102a43]">
                Student Full Name *
              </label>
              <input
                id="cc-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="अपना पूरा नाम लिखें"
                className="mt-1 w-full rounded-lg border border-[#d8dee8] px-3 py-2 text-xs text-[#25364a]"
              />
            </div>

            <div>
              <label htmlFor="cc-mobile" className="block text-xs font-bold text-[#102a43]">
                Mobile Number *
              </label>
              <input
                id="cc-mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="10 Digit Mobile Number"
                className="mt-1 w-full rounded-lg border border-[#d8dee8] px-3 py-2 text-xs text-[#25364a]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="cc-email" className="block text-xs font-bold text-[#102a43]">
                Email Address
              </label>
              <input
                id="cc-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="mt-1 w-full rounded-lg border border-[#d8dee8] px-3 py-2 text-xs text-[#25364a]"
              />
            </div>

            <div>
              <label htmlFor="cc-form-course" className="block text-xs font-bold text-[#102a43]">
                Select Course *
              </label>
              <select
                id="cc-form-course"
                value={selectedCourseKey}
                onChange={(e) => handleSelectCourse(e.target.value as CourseKey)}
                className="mt-1 w-full rounded-lg border border-[#d8dee8] bg-white px-2.5 py-2 text-xs text-[#25364a]"
              >
                <option value="upsc">UPSC Foundation</option>
                <option value="pcs">State PCS</option>
                <option value="prelims">Prelims Batch</option>
                <option value="mains">Mains Batch</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="cc-batch" className="block text-xs font-bold text-[#102a43]">
                Select Batch *
              </label>
              <select
                id="cc-batch"
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#d8dee8] bg-white px-2.5 py-2 text-xs text-[#25364a]"
              >
                <option value="Morning Batch">Morning Batch</option>
                <option value="Evening Batch">Evening Batch</option>
                <option value="Weekend Batch">Weekend Batch</option>
              </select>
            </div>

            <div>
              <label htmlFor="cc-type" className="block text-xs font-bold text-[#102a43]">
                Application Type *
              </label>
              <select
                id="cc-type"
                value={applicationType}
                onChange={(e) => setApplicationType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#d8dee8] bg-white px-2.5 py-2 text-xs text-[#25364a]"
              >
                <option value="Book Counselling">Book Counselling</option>
                <option value="Apply for Admission">Apply for Admission</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="cc-date" className="block text-xs font-bold text-[#102a43]">
                Preferred Counselling Date
              </label>
              <input
                id="cc-date"
                type="date"
                min={minDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#d8dee8] px-3 py-2 text-xs text-[#25364a]"
              />
            </div>

            <div>
              <label htmlFor="cc-education" className="block text-xs font-bold text-[#102a43]">
                Education Qualification
              </label>
              <select
                id="cc-education"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#d8dee8] bg-white px-2.5 py-2 text-xs text-[#25364a]"
              >
                <option value="Graduation Completed">Graduation Completed</option>
                <option value="Final Year Graduation">Final Year Graduation</option>
                <option value="12th Pass">12th Pass</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cc-msg" className="block text-xs font-bold text-[#102a43]">
              Message (Optional)
            </label>
            <textarea
              id="cc-msg"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="अपना सवाल लिखें..."
              className="mt-1 w-full rounded-lg border border-[#d8dee8] px-3 py-2 text-xs text-[#25364a]"
            />
          </div>

          {/* Live Application Summary Box */}
          <div className="rounded-lg border border-[#eadbb9] bg-[#f8f4e9] p-3 text-xs">
            <p className="font-bold text-[#102a43]">Application Summary</p>
            <p className="mt-1 text-[#25364a]">
              <strong>Course:</strong> {activeCourse.name} ·{' '}
              <strong>Duration:</strong> {activeCourse.duration} ·{' '}
              <strong>Demo Fee:</strong> {formatINR(activeCourse.fee)}
            </p>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-semibold text-red-600">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#d6ad60] px-4 py-2.5 text-xs font-bold text-[#102a43] transition-colors hover:bg-[#c89c4d]"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Submit Application (Test in WhatsApp Bot) →</span>
          </button>

          {submittedMsg && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-950">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Smart Application Sent to WhatsApp Bot Simulator!</span>
              </div>
              <a
                href={buildWhatsAppUrl(submittedMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 font-bold text-[#102a43] underline"
              >
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open on Real WhatsApp →</span>
              </a>
            </div>
          )}
        </form>
      </section>

      {/* FAQ Section */}
      <section id="cc-faq" className="px-4 py-4 sm:px-5">
        <h4 className="text-center font-display text-lg font-bold text-[#102a43]">
          Frequently Asked Questions
        </h4>
        <div className="mx-auto mt-3 max-w-xl space-y-2 text-xs">
          {[
            {
              q: 'UPSC Foundation कोर्स कितने महीने का है?',
              a: 'इस डेमो में 12 महीने का प्रोग्राम दिया गया है।',
            },
            {
              q: 'क्या Counselling उपलब्ध है?',
              a: 'हाँ, आप एडमिशन फॉर्म में Counselling चुन सकते हैं।',
            },
            {
              q: 'क्या Weekend Batch उपलब्ध है?',
              a: 'हाँ, Weekend Batch डेमो में शामिल है।',
            },
            {
              q: 'क्या ऑनलाइन आवेदन कर सकते हैं?',
              a: 'हाँ, फॉर्म भरकर WhatsApp पर आवेदन भेज सकते हैं।',
            },
          ].map((item) => (
            <details
              key={item.q}
              className="rounded-lg border border-slate-200 bg-white p-3"
            >
              <summary className="cursor-pointer font-bold text-[#102a43]">
                {item.q}
              </summary>
              <p className="mt-1.5 text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-4 bg-[#091d30] px-4 py-5 text-center text-xs text-white">
        <p className="font-display text-sm font-bold text-[#d6ad60]">THE CIVILS CLUB</p>
        <p className="mt-1 text-white/85">सिविल सेवा की तैयारी के लिए Smart Guidance</p>
        <p className="mt-2 text-[11px] text-white/70">
          Website Demo by Shivay Growth Studio · © 2026 The Civils Club
        </p>
      </footer>
    </div>
  );
}
