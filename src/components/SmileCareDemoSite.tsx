import { FormEvent, useState } from 'react';
import {
  Clock,
  MapPin,
  Phone,
} from 'lucide-react';

interface SmileCareDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    patientName: string,
    summary: string
  ) => void;
}

export function SmileCareDemoSite({ onSubmitToBot }: SmileCareDemoSiteProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Dental Checkup');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [successToast, setSuccessToast] = useState('');

  const servicesList = [
    { title: 'Dental Checkup', price: '₹299', desc: 'Professional cleaning and oral hygiene care to help maintain healthy teeth.' },
    { title: 'Teeth Cleaning', price: '₹599', desc: 'Oral health assessment and professional plaque removal.' },
    { title: 'Teeth Whitening', price: '₹1,499', desc: 'Professional whitening consultation and cosmetic treatment options.' },
    { title: 'Braces & Aligners', price: '₹15,000+', desc: 'Orthodontic consultation for teeth alignment and bite correction.' },
    { title: 'Dental Implants', price: '₹8,000+', desc: 'Consultation for tooth replacement and implant treatment options.' },
    { title: 'Root Canal', price: '₹2,500+', desc: 'Dental evaluation and treatment for damaged or infected teeth.' },
  ];

  const doctorsList = [
    { name: 'Dr. Rahul Sharma', qual: 'BDS, MDS | Senior Dentist', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600' },
    { name: 'Dr. Priya Verma', qual: 'BDS | Cosmetic Dentist', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600' },
    { name: 'Dr. Amit Kumar', qual: 'BDS, MDS | Orthodontist', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600' },
  ];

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
    
    setSuccessToast(`अपॉइंटमेंट अनुरोध सफल! WhatsApp पर भेजा जा रहा है...`);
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
              Your Trusted Dental Partner
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-display leading-tight mt-3 text-[#103b48]">
              Healthy Teeth.<br />
              <span className="text-[#087e8b]">Beautiful Smile.</span>
            </h1>
            <p className="text-[#536773] text-sm sm:text-base leading-relaxed mt-4">
              Experience comfortable, modern and personalized dental care with our professional team. Your smile deserves the best care.
            </p>
            <div className="flex gap-3 mt-6 flex-wrap">
              <a
                href="#appointment"
                className="bg-[#087e8b] hover:bg-[#103b48] text-white font-bold px-6 py-3 rounded-lg transition-colors text-sm shadow-md"
              >
                Book Appointment →
              </a>
              <a
                href="#services"
                className="bg-[#ff9f68] hover:bg-[#e88b54] text-[#103b48] font-bold px-6 py-3 rounded-lg transition-colors text-sm shadow-md"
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
              ⭐ Professional Dental Care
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
          <h3 className="text-2xl sm:text-3xl font-bold text-[#087e8b]">100%</h3>
          <p className="text-xs sm:text-sm text-[#536773] mt-1">Patient Focused</p>
        </div>
      </div>

      {/* Services */}
      <section id="services" className="py-12 bg-[#f5fbfb] px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[#087e8b] text-xs font-extrabold tracking-widest uppercase">Our Services</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display mt-2 text-[#103b48]">Complete Dental Care</h2>
            <p className="text-sm text-[#536773] mt-2">Professional dental services designed to support your oral health and smile.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {servicesList.map((srv) => (
              <div key={srv.title} className="bg-white rounded-xl overflow-hidden shadow-md hover:-translate-y-1 transition-all p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-lg text-[#103b48]">{srv.title}</h3>
                    <span className="text-xs font-bold text-[#087e8b] bg-[#eaf8f8] px-2.5 py-1 rounded-full">{srv.price}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#536773] leading-relaxed">{srv.desc}</p>
                </div>
                <a
                  href="#appointment"
                  onClick={() => setService(srv.title)}
                  className="mt-4 text-xs font-bold text-[#087e8b] inline-flex items-center gap-1 hover:underline"
                >
                  Book This Service →
                </a>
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
            {doctorsList.map((doc) => (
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
            <h2 className="text-3xl font-bold font-display mt-2">Let's Take Care Of Your Smile</h2>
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
                  className="w-full p-2.5 text-xs sm:text-sm border border-slate-200 rounded-lg focus:border-[#087e8b] outline-none"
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
                  className="w-full p-2.5 text-xs sm:text-sm border border-slate-200 rounded-lg focus:border-[#087e8b] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Choose Service *</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full p-2.5 text-xs sm:text-sm border border-slate-200 rounded-lg focus:border-[#087e8b] outline-none bg-white"
                >
                  {servicesList.map((s) => (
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
                  className="w-full p-2.5 text-xs sm:text-sm border border-slate-200 rounded-lg focus:border-[#087e8b] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Additional Message / Concern</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={2}
                  placeholder="Tell us about your dental concern..."
                  className="w-full p-2.5 text-xs sm:text-sm border border-slate-200 rounded-lg focus:border-[#087e8b] outline-none"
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
