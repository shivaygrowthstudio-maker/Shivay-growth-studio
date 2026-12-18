import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  GraduationCap,
  Landmark,
  Laptop,
  Lightbulb,
  Send,
  Target,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES } from '../data/demos';

interface DishaEducationDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    studentName: string,
    course: string,
    interest: string
  ) => void;
}

type SiteLang = 'hi' | 'en';

interface DishaCourse {
  id: string;
  selectValue: string;
  icon: typeof BookOpen;
  hiTitle: string;
  enTitle: string;
  hiDesc: string;
  enDesc: string;
}

const DISHA_COURSES: DishaCourse[] = [
  {
    id: 'c6-8',
    selectValue: 'Class 6–8',
    icon: BookOpen,
    hiTitle: 'कक्षा 6–8',
    enTitle: 'Classes 6–8',
    hiDesc: 'बेसिक शिक्षा और विषयों की मजबूत नींव।',
    enDesc: 'Build strong foundations in core subjects.',
  },
  {
    id: 'c9-10',
    selectValue: 'Class 9–10',
    icon: GraduationCap,
    hiTitle: 'कक्षा 9–10',
    enTitle: 'Classes 9–10',
    hiDesc: 'स्कूल परीक्षा और बोर्ड की बेहतर तैयारी।',
    enDesc: 'Strong preparation for school and board exams.',
  },
  {
    id: 'c11-12',
    selectValue: 'Class 11–12 Science',
    icon: Award,
    hiTitle: 'कक्षा 11–12',
    enTitle: 'Classes 11–12',
    hiDesc: 'Science, Commerce और Arts के लिए मार्गदर्शन।',
    enDesc: 'Guidance for Science, Commerce and Arts.',
  },
  {
    id: 'competitive',
    selectValue: 'Competitive Exams',
    icon: Landmark,
    hiTitle: 'प्रतियोगी परीक्षाएँ',
    enTitle: 'Competitive Exams',
    hiDesc: 'सरकारी नौकरी और प्रवेश परीक्षाओं की तैयारी।',
    enDesc: 'Preparation for government jobs and entrance exams.',
  },
  {
    id: 'graduation',
    selectValue: 'Graduation',
    icon: Briefcase,
    hiTitle: 'ग्रेजुएशन',
    enTitle: 'Graduation',
    hiDesc: 'उच्च शिक्षा और कॉलेज संबंधी मार्गदर्शन।',
    enDesc: 'Higher education and college guidance.',
  },
  {
    id: 'skills',
    selectValue: 'Professional Skills',
    icon: Laptop,
    hiTitle: 'प्रोफेशनल स्किल्स',
    enTitle: 'Professional Skills',
    hiDesc: 'कंप्यूटर, डिजिटल स्किल्स और करियर विकास।',
    enDesc: 'Computer, digital skills and career development.',
  },
];

const COURSE_OPTIONS = [
  'Class 6–8',
  'Class 9–10',
  'Class 11–12 Science',
  'Class 11–12 Commerce',
  'Class 11–12 Arts',
  'Competitive Exams',
  'Graduation',
  'Professional Skills',
  'Other',
];

const INTEREST_OPTIONS = [
  'Free Counselling',
  'Demo Class',
  'Admission Information',
];

const FAQS = [
  {
    hiQ: 'क्या करियर काउंसलिंग और डेमो क्लास सच में फ्री है?',
    enQ: 'Are career counselling and demo classes really free?',
    hiA: 'जी हाँ! छात्र और अभिभावक बिना किसी शुल्क के 1-on-1 करियर काउंसलिंग और ट्रायल डेमो क्लास बुक कर सकते हैं।',
    enA: 'Yes! Students and parents can book a 1-on-1 career counselling session and demo class at zero cost.',
  },
  {
    hiQ: 'कौन-कौन से कोर्स और कक्षाओं के लिए गाइडेंस मिलती है?',
    enQ: 'Which classes and courses are covered?',
    hiA: 'कक्षा 6 से 12 (Science, Commerce, Arts), प्रतियोगी परीक्षाएँ, ग्रेजुएशन और प्रोफेशनल स्किल डेवलपमेंट सभी शामिल हैं।',
    enA: 'Classes 6 to 12 (Science, Commerce, Arts), competitive exams, graduation streams, and professional skills are all covered.',
  },
  {
    hiQ: 'फॉर्म भरने के बाद संपर्क कैसे होता है?',
    enQ: 'How does the team follow up after form submission?',
    hiA: 'जैसे ही आप फॉर्म सबमिट करते हैं, आपकी डिटेल्स सीधे हमारे WhatsApp काउंसलिंग डेस्क पर जाती हैं और 10–15 मिनट में स्लॉट कन्फर्म किया जाता है।',
    enA: 'As soon as you submit the form, your request syncs to our WhatsApp counselling desk and a slot is confirmed promptly.',
  },
];

export function DishaEducationDemoSite({ onSubmitToBot }: DishaEducationDemoSiteProps) {
  const [siteLang, setSiteLang] = useState<SiteLang>('hi');
  const [imgError, setImgError] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('Class 9–10');
  const [currentClass, setCurrentClass] = useState('');
  const [city, setCity] = useState('');
  const [interest, setInterest] = useState('Free Counselling');
  const [formError, setFormError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState('');

  const isHi = siteLang === 'hi';

  function handleSelectCourseCard(courseValue: string) {
    setCourse(courseValue);
    const el = document.getElementById('de-booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleSubmit(e: FormEvent) {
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
    if (!course) {
      setFormError(isHi ? 'कृपया एक कोर्स चुनें।' : 'Please select a course.');
      return;
    }

    setFormError('');
    const formatted = `Disha Education - Enquiry\nStudent: ${cleanName}\nMobile: ${cleanPhone}\nCourse: ${course}${
      currentClass.trim() ? `\nCurrent Class: ${currentClass.trim()}` : ''
    }${city.trim() ? `\nCity: ${city.trim()}` : ''}\nInterest: ${interest}`;

    setSubmittedSummary(formatted);
    onSubmitToBot(formatted, cleanName, course, interest);
  }

  return (
    <div className="overflow-hidden bg-[#f8fcf9] text-[#19372b]">
      {/* Sticky Header matching Disha Education Emerald Identity */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#dce9df] bg-white/95 px-4 py-3 shadow-xs backdrop-blur-xs">
        <a href="#de-home" className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#087443] text-base font-extrabold text-white">
            D
          </div>
          <div className="leading-tight">
            <p className="font-display text-sm font-extrabold tracking-tight text-[#064e32]">
              DISHA EDUCATION
            </p>
            <p className="text-[10px] font-medium text-[#64766c]">
              {isHi ? 'सही दिशा, सही करियर' : 'Right Direction, Right Career'}
            </p>
          </div>
        </a>

        <nav
          aria-label="Disha Education demo sections"
          className="hidden sm:flex items-center gap-4 text-xs font-semibold text-[#19372b]"
        >
          <a href="#de-home" className="hover:text-[#087443]">
            {isHi ? 'होम' : 'Home'}
          </a>
          <a href="#de-courses" className="hover:text-[#087443]">
            {isHi ? 'कोर्सेज' : 'Courses'}
          </a>
          <a href="#de-about" className="hover:text-[#087443]">
            {isHi ? 'हमारे बारे में' : 'About'}
          </a>
          <a href="#de-booking" className="hover:text-[#087443]">
            {isHi ? 'एडमिशन' : 'Admission'}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setSiteLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
          className="rounded-lg border border-[#cfe5d6] bg-[#eaf8ef] px-3 py-1.5 text-xs font-bold text-[#087443] transition-colors hover:bg-[#d2f0dc]"
        >
          {isHi ? 'EN' : 'हिंदी'}
        </button>
      </header>

      {/* Official Disha Education Banner */}
      <div className="relative m-0 w-full overflow-hidden border-b border-[#dce9df] bg-white p-0">
        <img
          src={STUDIO_IMAGES.dishaEducationBanner}
          alt="Disha Education — Learn, Grow, Achieve"
          loading="lazy"
          decoding="async"
          className="m-0 block h-auto w-full max-w-full p-0"
        />
      </div>

      {/* Hero Section */}
      <section
        id="de-home"
        className="bg-gradient-to-br from-[#eaf8ef] via-[#f8fcf9] to-[#d8f1e1] px-4 py-8 sm:px-6 sm:py-10"
      >
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-[11px] font-bold tracking-wider text-[#087443]">
              {isHi ? 'एडमिशन और काउंसलिंग शुरू' : 'ADMISSIONS & COUNSELLING OPEN'}
            </p>

            <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight text-[#064e32] sm:text-3xl">
              {isHi ? (
                <>
                  आपके सपनों को मिलेगी{' '}
                  <span className="text-[#087443]">सही दिशा!</span>
                </>
              ) : (
                <>
                  Give Your Dreams the{' '}
                  <span className="text-[#087443]">Right Direction!</span>
                </>
              )}
            </h1>

            <p className="mt-3 text-xs leading-relaxed text-[#526b5d] sm:text-sm">
              {isHi
                ? 'बेहतर शिक्षा, सही मार्गदर्शन और शानदार करियर की शुरुआत। आज ही फ्री काउंसलिंग और डेमो क्लास बुक करें।'
                : 'Start your journey towards quality education, expert guidance and a brighter career. Book your free counselling and demo class today.'}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href="#de-booking"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#087443] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#064e32]"
              >
                <span>{isHi ? 'फ्री काउंसलिंग बुक करें' : 'Book Free Counselling'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#de-courses"
                className="inline-flex items-center rounded-lg border border-[#087443] bg-white px-4 py-2.5 text-xs font-bold text-[#087443] transition-colors hover:bg-[#eaf8ef]"
              >
                {isHi ? 'कोर्स देखें' : 'Explore Courses'}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] font-bold text-[#35654a]">
              <span className="inline-flex items-center gap-1">
                <Check className="h-3.5 w-3.5 text-[#087443]" aria-hidden="true" />
                {isHi ? 'फ्री काउंसलिंग' : 'Free Counselling'}
              </span>
              <span className="inline-flex items-center gap-1">
                <Check className="h-3.5 w-3.5 text-[#087443]" aria-hidden="true" />
                {isHi ? 'डेमो क्लास' : 'Demo Class'}
              </span>
              <span className="inline-flex items-center gap-1">
                <Check className="h-3.5 w-3.5 text-[#087443]" aria-hidden="true" />
                {isHi ? 'करियर गाइडेंस' : 'Career Guidance'}
              </span>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-2xl border border-[#cfe5d6] bg-white p-3.5 shadow-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#087443] to-[#064e32]">
                {!imgError ? (
                  <img
                    src={STUDIO_IMAGES.coaching}
                    alt="Disha Education counselling and student learning environment"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Compass className="h-10 w-10 text-[#ffad33]" aria-hidden="true" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#064e32]/95 via-[#064e32]/40 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 text-center text-white">
                  <p className="font-display text-xs font-extrabold tracking-wide text-[#ffad33]">
                    YOUR FUTURE STARTS HERE
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#e0f5e8]">
                    {isHi ? 'सीखें · बढ़ें · सफलता पाएं' : 'Learn · Grow · Succeed'}
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-[#f0f8f2] px-2 py-2 text-center">
                  <strong className="block font-display text-sm font-extrabold text-[#087443] tabular-nums">
                    01
                  </strong>
                  <span className="text-[10px] font-medium text-[#64766c]">
                    {isHi ? 'सही दिशा' : 'Right Path'}
                  </span>
                </div>
                <div className="rounded-lg bg-[#f0f8f2] px-2 py-2 text-center">
                  <strong className="block font-display text-sm font-extrabold text-[#087443] tabular-nums">
                    02
                  </strong>
                  <span className="text-[10px] font-medium text-[#64766c]">
                    {isHi ? 'सही मार्गदर्शन' : 'Guidance'}
                  </span>
                </div>
                <div className="rounded-lg bg-[#f0f8f2] px-2 py-2 text-center">
                  <strong className="block font-display text-sm font-extrabold text-[#087443] tabular-nums">
                    03
                  </strong>
                  <span className="text-[10px] font-medium text-[#64766c]">
                    {isHi ? 'सफल भविष्य' : 'Future'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="de-courses" className="px-4 py-8 sm:px-6">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-wider text-[#087443]">
            {isHi ? 'हमारे कोर्सेज' : 'OUR COURSES'}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-[#064e32]">
            {isHi ? 'अपनी पसंद का कोर्स चुनें' : 'Choose Your Learning Path'}
          </h2>
          <p className="mx-auto mt-1 max-w-md text-xs text-[#64766c]">
            {isHi
              ? 'अपनी रुचि और करियर लक्ष्य के अनुसार सही कोर्स का चुनाव करें।'
              : 'Choose a course that matches your interests and career goals.'}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {DISHA_COURSES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#e4efe7] bg-white p-4 shadow-xs transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#087443]/40"
              >
                <div>
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#eaf8ef] text-[#087443]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#064e32]">
                    {isHi ? item.hiTitle : item.enTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#64766c]">
                    {isHi ? item.hiDesc : item.enDesc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectCourseCard(item.selectValue)}
                  className="mt-3 inline-flex items-center gap-1 text-left text-xs font-bold text-[#087443] hover:underline"
                >
                  <span>{isHi ? 'पूछताछ करें →' : 'Enquire Now →'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="de-about" className="border-y border-[#e4efe7] bg-[#eff8f1] px-4 py-8 sm:px-6">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-wider text-[#087443]">
            {isHi ? 'हमें क्यों चुनें?' : 'WHY CHOOSE US?'}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-[#064e32]">
            {isHi ? 'आपकी सफलता, हमारा लक्ष्य' : 'Your Success Is Our Goal'}
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              icon: Users,
              hiT: 'विशेषज्ञ मार्गदर्शन',
              enT: 'Expert Guidance',
              hiD: 'सही विषय और करियर चुनने में सहायता।',
              enD: 'Support in choosing the right subjects and career.',
            },
            {
              icon: Lightbulb,
              hiT: 'स्मार्ट लर्निंग',
              enT: 'Smart Learning',
              hiD: 'समझने में आसान सीखने का अनुभव।',
              enD: 'Easy-to-understand learning experience.',
            },
            {
              icon: Target,
              hiT: 'लक्ष्य आधारित तैयारी',
              enT: 'Goal Based Learning',
              hiD: 'आपके लक्ष्य के अनुसार पढ़ाई की योजना।',
              enD: 'Study plan aligned with your goals.',
            },
            {
              icon: Compass,
              hiT: 'पर्सनल काउंसलिंग',
              enT: 'Personal Counselling',
              hiD: 'आपके सवालों के लिए व्यक्तिगत सहायता।',
              enD: 'Personal support for your questions.',
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.enT}
                className="rounded-xl border border-[#dce9df] bg-white p-3.5 text-center"
              >
                <div className="mx-auto grid h-8 w-8 place-items-center rounded-lg bg-[#eaf8ef] text-[#087443]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-display text-xs font-bold text-[#064e32]">
                  {isHi ? feat.hiT : feat.enT}
                </h3>
                <p className="mt-1 text-[11px] leading-snug text-[#64766c]">
                  {isHi ? feat.hiD : feat.enD}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Free Counselling & Admission Enquiry Booking Section */}
      <section id="de-booking" className="px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl bg-[#064e32] p-5 text-white md:col-span-5">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#ffad33]">
                {isHi ? 'आपका अगला कदम' : 'YOUR NEXT STEP'}
              </p>
              <h2 className="mt-2 font-display text-xl font-bold leading-snug">
                {isHi ? 'आज ही फ्री काउंसलिंग बुक करें!' : 'Book Your Free Counselling Today!'}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#d5eadc]">
                {isHi
                  ? 'अपनी जानकारी भरें। हमारी टीम आपकी पढ़ाई और करियर से संबंधित जानकारी के लिए संपर्क करेगी।'
                  : 'Submit your details. Our team will contact you about your education and career options.'}
              </p>

              <ul className="mt-4 space-y-2 text-xs text-[#e8f5ec]">
                {[
                  isHi ? 'फ्री करियर काउंसलिंग' : 'Free Career Counselling',
                  isHi ? 'डेमो क्लास की जानकारी' : 'Demo Class Information',
                  isHi ? 'कोर्स और एडमिशन डिटेल' : 'Course & Admission Details',
                  isHi ? 'व्यक्तिगत मार्गदर्शन' : 'Personal Guidance',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#ffad33]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-white/15 pt-3 text-[11px] text-[#c6dfce]">
              {isHi
                ? 'सीधे WhatsApp ऑटोमेशन बॉट में टेस्ट होता है।'
                : 'Synced live with WhatsApp automation simulator.'}
            </div>
          </div>

          <div className="rounded-2xl border border-[#dce9df] bg-white p-5 shadow-sm md:col-span-7">
            <h2 className="font-display text-base font-bold text-[#064e32]">
              Admission Enquiry Form
            </h2>
            <p className="mt-0.5 text-xs text-[#64766c]">
              {isHi
                ? 'नीचे दी गई जानकारी भरें और WhatsApp पर भेजें।'
                : 'Fill in your details and send your enquiry through WhatsApp.'}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="de-name"
                  className="mb-1 block text-xs font-bold text-[#345543]"
                >
                  {isHi ? 'विद्यार्थी का नाम *' : 'Student Name *'}
                </label>
                <input
                  id="de-name"
                  type="text"
                  maxLength={70}
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder={isHi ? 'अपना पूरा नाम लिखें' : 'Enter full name'}
                  className="w-full rounded-lg border border-[#dce9df] bg-[#fbfefc] px-3 py-2 text-xs text-[#19372b] focus:border-[#087443] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="de-phone"
                  className="mb-1 block text-xs font-bold text-[#345543]"
                >
                  {isHi ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                </label>
                <input
                  id="de-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={isHi ? '10 अंकों का मोबाइल नंबर' : '10-digit mobile number'}
                  className="w-full rounded-lg border border-[#dce9df] bg-[#fbfefc] px-3 py-2 text-xs text-[#19372b] focus:border-[#087443] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="de-course"
                    className="mb-1 block text-xs font-bold text-[#345543]"
                  >
                    {isHi ? 'कोर्स चुनें *' : 'Select Course *'}
                  </label>
                  <select
                    id="de-course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full rounded-lg border border-[#dce9df] bg-[#fbfefc] px-3 py-2 text-xs text-[#19372b] focus:border-[#087443] focus:outline-none"
                  >
                    {COURSE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="de-class"
                    className="mb-1 block text-xs font-bold text-[#345543]"
                  >
                    {isHi ? 'वर्तमान कक्षा' : 'Current Class'}
                  </label>
                  <input
                    id="de-class"
                    type="text"
                    value={currentClass}
                    onChange={(e) => setCurrentClass(e.target.value)}
                    placeholder={isHi ? 'जैसे Class 10' : 'e.g. Class 10'}
                    className="w-full rounded-lg border border-[#dce9df] bg-[#fbfefc] px-3 py-2 text-xs text-[#19372b] focus:border-[#087443] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="de-city"
                    className="mb-1 block text-xs font-bold text-[#345543]"
                  >
                    {isHi ? 'शहर / स्थान' : 'City / Location'}
                  </label>
                  <input
                    id="de-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={isHi ? 'अपना शहर लिखें' : 'Enter city'}
                    className="w-full rounded-lg border border-[#dce9df] bg-[#fbfefc] px-3 py-2 text-xs text-[#19372b] focus:border-[#087443] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="de-interest"
                    className="mb-1 block text-xs font-bold text-[#345543]"
                  >
                    {isHi ? 'आप किसमें रुचि रखते हैं?' : 'Interested In'}
                  </label>
                  <select
                    id="de-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-lg border border-[#dce9df] bg-[#fbfefc] px-3 py-2 text-xs text-[#19372b] focus:border-[#087443] focus:outline-none"
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700"
                >
                  {formError}
                </p>
              )}

              {submittedSummary && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>
                      {isHi
                        ? 'इन्क्वायरी WhatsApp बॉट में भेज दी गई है!'
                        : 'Enquiry sent to the WhatsApp Bot simulator!'}
                    </span>
                  </div>
                  <a
                    href={buildWhatsAppUrl(submittedSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-bold text-[#087443] underline"
                  >
                    <span>
                      {isHi ? 'असली WhatsApp पर खोलें →' : 'Open on Real WhatsApp →'}
                    </span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#087443] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#064e32]"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isHi ? 'WhatsApp पर Enquiry भेजें →' : 'Send Enquiry on WhatsApp →'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-[#e4efe7] bg-[#f2faf4] px-4 py-7 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center font-display text-base font-bold text-[#064e32]">
            {isHi ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently Asked Questions'}
          </h2>
          <div className="mt-4 space-y-2">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.enQ}
                  className="overflow-hidden rounded-xl border border-[#e5eee7] bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-bold text-[#064e32]"
                  >
                    <span>{isHi ? faq.hiQ : faq.enQ}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#087443] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="border-t border-[#e5eee7] px-4 py-3 text-xs leading-relaxed text-[#64766c]">
                      {isHi ? faq.hiA : faq.enA}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#073b29] px-4 py-5 text-center text-[11px] text-[#c6dfce]">
        <p className="font-semibold text-white">
          DISHA EDUCATION · {isHi ? 'सही दिशा, सही करियर' : 'Right Direction, Right Career'}
        </p>
        <p className="mt-1">
          © 2026 Disha Education · Demo Built by{' '}
          <span className="font-bold text-[#ffad33]">Shivay Growth Studio</span>
        </p>
      </footer>
    </div>
  );
}
