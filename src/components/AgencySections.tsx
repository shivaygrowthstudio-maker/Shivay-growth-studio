import { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Check,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  Sparkles,
  Utensils,
  Wrench,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLIENT_REVIEWS,
  Language,
  PRICING_PLANS,
  PricingPlan,
  STUDIO_IMAGES,
  WORK_SHOWCASE,
} from '../data/demos';
import { Tilt3D } from './Tilt3D';

interface AgencySectionsProps {
  language: Language;
  onSelectPlan: (plan: PricingPlan) => void;
}

function getWorkIcon(id: string) {
  switch (id) {
    case 'restaurant':
      return Utensils;
    case 'fitness':
      return Dumbbell;
    case 'retail':
      return ShoppingBag;
    case 'realestate':
      return Building2;
    case 'fashion':
      return Sparkles;
    case 'healthcare':
      return HeartPulse;
    case 'salon':
      return Sparkles;
    case 'homeservice':
      return Wrench;
    case 'education':
    default:
      return GraduationCap;
  }
}

export function AgencySections({ language, onSelectPlan }: AgencySectionsProps) {
  const [aboutImgError, setAboutImgError] = useState(false);
  const [failedWorkIds, setFailedWorkIds] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* About Section */}
      <section
        id="about"
        className="border-t border-[#e6d8bd] py-16 sm:py-24 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* 3D Team Studio Visual Panel */}
            <div className="stage-perspective-3d lg:col-span-5">
              <Tilt3D maxTilt={7} scale={1.03} liftZ={20} className="h-full">
                <div className="demo-card-3d-rim preserve-3d relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-2xl border border-[#d9c39b] dark:border-white/15">
                  {!aboutImgError ? (
                    <img
                      src={STUDIO_IMAGES.aboutTeam}
                      alt="Shivay Growth Studio Indian marketing and design team collaborating in Kashipur"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setAboutImgError(true)}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(145deg, #35100f 0%, #6b1d1a 55%, #b45309 100%)',
                      }}
                    />
                  )}

                  {/* Measured Bottom Gradient Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/15"
                  />

                  <div className="card-depth-z-md relative z-10 p-6 sm:p-7 text-white">
                    <p className="text-xs font-semibold tracking-wider text-[#f5dfb1] dark:text-sky-300">
                      Kashipur Growth Blueprint
                    </p>
                    <p className="mt-1.5 font-display text-xl font-bold text-white">
                      Offline Trust Meets Digital Visibility
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                      Shivay Growth Studio · Kashipur Strategy &amp; Execution
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2 text-xs">
                      <div className="flex items-center justify-between rounded-lg border border-white/15 bg-black/45 px-3.5 py-2 backdrop-blur-sm">
                        <span className="font-semibold text-white">
                          1. Google Search &amp; Maps
                        </span>
                        <span className="text-[#f5dfb1] dark:text-sky-300">
                          Local Discovery
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-white/15 bg-black/45 px-3.5 py-2 backdrop-blur-sm">
                        <span className="font-semibold text-white">
                          2. Instagram Reels &amp; Meta Ads
                        </span>
                        <span className="text-[#f5dfb1] dark:text-sky-300">
                          Targeted Reach
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-[#c9a45c]/50 bg-[#35100f]/80 px-3.5 py-2 backdrop-blur-sm dark:border-blue-400/35 dark:bg-blue-950/75">
                        <span className="font-semibold text-white">
                          3. Website + WhatsApp Desk
                        </span>
                        <span className="text-emerald-300">Direct Enquiries</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </div>

            {/* About Copy */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
                About Shivay Growth Studio
              </p>
              <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#35100f] sm:text-4xl dark:text-white">
                {language === 'hi'
                  ? 'छोटे बिज़नेस के लिए, बड़ी सोच के साथ'
                  : 'Practical Digital Growth for Local Businesses'}
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-[#473933] sm:text-base dark:text-slate-300">
                {language === 'hi'
                  ? 'हम मानते हैं कि हर local business — चाहे वो restaurant हो, clinic हो, boutique हो या coaching centre — डिजिटल दुनिया में अपनी मजबूत जगह बना सकता है। बस सही strategy और consistent execution की ज़रूरत है।'
                  : 'Every local business — whether a restaurant, pharmacy, boutique, or coaching institute — deserves a clear digital system that brings real local enquiries without unnecessary complexity.'}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#473933] sm:text-base dark:text-slate-300">
                {language === 'hi'
                  ? 'Shivay Growth Studio आपके बिज़नेस को सिर्फ online नहीं लाता — हमारा focus है real customers, real enquiries और measurable growth।'
                  : 'Shivay Growth Studio focuses on real customers, structured WhatsApp enquiries, and measurable monthly growth.'}
              </p>

              <ul className="mt-7 divide-y divide-[#e6d8bd] border-t border-b border-[#e6d8bd] dark:divide-white/10 dark:border-white/10">
                {[
                  'हर महीने clear deliverables — कोई confusion नहीं',
                  'Local market की समझ और Hindi + English दोनों content',
                  'Transparent monthly reporting और direct communication',
                  'Small-business-friendly flexible monthly packages',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 py-3 text-sm text-[#211715] dark:text-slate-200"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#8a6016] dark:text-sky-400"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="border-t border-[#e6d8bd] bg-[#f1e8d7] py-16 sm:py-24 dark:border-white/10 dark:bg-transparent"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
              Packages
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#35100f] sm:text-4xl dark:text-white">
              Simple &amp; Transparent Packages
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#473933] sm:text-base dark:text-slate-300">
              {language === 'hi'
                ? 'शुरुआत छोटी करें, फिर बिज़नेस के हिसाब से बढ़ाते जाएं। कोई hidden charge नहीं।'
                : 'Start with what your business needs today and scale as enquiries grow. No hidden fees.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <Tilt3D
                key={plan.id}
                maxTilt={6}
                scale={plan.featured ? 1.04 : 1.02}
                className="h-full"
              >
                <div
                  className={`card-3d-slab flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-7 shadow-lg ${
                    plan.featured
                      ? 'border-[#c9a45c] bg-[#fffdf6] ring-2 ring-amber-500/40 dark:border-blue-500/60 dark:bg-[#0f1933] dark:ring-blue-500/30'
                      : 'border-[#e6d8bd] bg-white dark:border-white/10 dark:bg-[#0d1426]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold text-[#35100f] dark:text-white">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-bold text-[#8a6016] dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-display text-3xl font-extrabold text-[#8a6016] tabular-nums dark:text-white">
                        {plan.priceLabel}
                      </span>
                      <span className="text-xs text-[#6b5d50] dark:text-slate-400">
                        {plan.periodLabel}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                      {plan.desc}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#e6d8bd] pt-5 dark:border-white/10">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#211715] dark:text-slate-200"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6016] dark:text-sky-400"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan)}
                    className={`mt-8 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                      plan.featured
                        ? 'btn-3d-gold bg-[#35100f] text-[#f5dfb1] shadow-lg dark:bg-blue-600 dark:text-white'
                        : 'btn-3d-tactile border border-[#d9c7a3] bg-[#faf5ec] text-[#35100f] dark:border-white/15 dark:bg-white/[0.03] dark:text-white'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </Tilt3D>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-[#6b5d50] dark:text-slate-400">
            * कीमतें आपके बिज़नेस की जरूरत और प्लेटफॉर्म स्कोप के अनुसार कस्टमाइज़ की जाती हैं।
          </p>
        </div>
      </section>

      {/* Portfolio / Our Work Showcase */}
      <section
        id="work"
        className="border-t border-[#e6d8bd] py-16 sm:py-24 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
              Our Work
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#35100f] sm:text-4xl dark:text-white">
              {language === 'hi' ? 'हमारे काम की झलक' : 'Campaign & Digital Work Highlights'}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#473933] sm:text-base dark:text-slate-300">
              Sample local industry engagements across hospitality, fitness, retail, real estate, and education.
            </p>
          </div>

          <div className="stage-perspective-3d mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {WORK_SHOWCASE.map((work) => {
              const Icon = getWorkIcon(work.id);
              const showPhoto = Boolean(work.imageSrc) && !failedWorkIds[work.id];

              return (
                <Tilt3D key={work.id} maxTilt={8} scale={1.03} liftZ={20} className="h-full">
                  <article className="demo-card-3d-rim preserve-3d group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#e6d8bd] bg-white transition-colors duration-200 hover:border-[#c9a45c] dark:border-white/10 dark:bg-[#0d1426] dark:hover:border-blue-500/40">
                    {/* Work Visual Header: Indian Photography with 3D Z-Depth */}
                    <div className="preserve-3d relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden border-b border-[#e6d8bd] dark:border-white/10">
                      {showPhoto ? (
                        <img
                          src={work.imageSrc}
                          alt={`${work.title} — ${work.sector} digital showcase`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedWorkIds((prev) => ({ ...prev, [work.id]: true }))
                          }
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <>
                          <div
                            aria-hidden="true"
                            className="absolute inset-0"
                            style={{ background: work.accentGradient }}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-25"
                            style={{
                              backgroundImage:
                                'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
                              backgroundSize: '28px 28px',
                            }}
                          />
                        </>
                      )}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15"
                      />

                      <div className="preserve-3d relative z-10 flex items-center justify-between p-4">
                        <span className="card-depth-z-sm text-xs font-semibold tracking-wider text-[#f5dfb1]">
                          {work.sector}
                        </span>
                        <div className="card-depth-z-lg grid h-9 w-9 place-items-center rounded-lg border border-white/30 bg-black/55 text-white shadow-xl">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>

                      <div className="card-depth-z-md relative z-10 p-4 text-white">
                        <p className="font-display text-lg font-bold text-white">
                          {work.title}
                        </p>
                      </div>
                    </div>

                    <div className="card-depth-z-sm flex-1 p-5">
                      <p className="text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                        {work.desc}
                      </p>
                    </div>
                    <div className="border-t border-[#e6d8bd] px-5 py-3 text-xs font-medium text-[#6b5d50] dark:border-white/10 dark:text-slate-400">
                      Focus:{' '}
                      <span className="font-semibold text-[#35100f] dark:text-slate-200">
                        {work.metric}
                      </span>
                    </div>
                  </article>
                </Tilt3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Feedback + Consultation CTA Band */}
      <section className="border-t border-[#e6d8bd] bg-[#fffdf8] py-16 sm:py-24 dark:border-white/10 dark:bg-transparent">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
              Client Feedback
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#35100f] sm:text-4xl dark:text-white">
              {language === 'hi' ? 'क्लाइंट्स क्या कहते हैं' : 'What Local Partners Say'}
            </h2>
            <p className="mt-3 text-xs text-[#6b5d50] dark:text-slate-400">
              Sample showcase reviews representing local service workflows
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLIENT_REVIEWS.map((rev) => (
              <Tilt3D key={rev.id} maxTilt={5} scale={1.02} className="h-full">
                <blockquote
                  className="card-3d-slab flex h-full flex-col justify-between rounded-2xl border border-[#e6d8bd] bg-white p-6 shadow-md dark:border-white/10 dark:bg-[#0d1426]"
                >
                  <p className="text-sm leading-relaxed text-[#211715] dark:text-slate-200">
                    {rev.quote}
                  </p>
                  <footer className="mt-5 border-t border-[#e6d8bd] pt-4 dark:border-white/10">
                    <p className="text-xs font-semibold text-[#35100f] dark:text-white">
                      {rev.author}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6b5d50] dark:text-slate-400">
                      {rev.businessType} · {rev.note}
                    </p>
                  </footer>
                </blockquote>
              </Tilt3D>
            ))}
          </div>

          {/* Ready to Grow Banner */}
          <Tilt3D maxTilt={3} scale={1.01}>
            <div className="card-3d-slab mt-14 rounded-3xl border border-[#c9a45c] bg-[#35100f] p-8 text-center text-white shadow-2xl sm:p-10 dark:border-blue-500/30 dark:bg-[#0d162c]">
              <p className="text-xs font-semibold tracking-wider text-[#f1d89b] dark:text-sky-400">
                Ready to Grow?
              </p>
              <h3 className="mt-2 text-balance font-display text-2xl font-bold text-[#f1d89b] sm:text-3xl dark:text-white">
                {language === 'hi'
                  ? 'आज ही अपनी Digital Journey शुरू करें'
                  : 'Start Your Digital Growth Journey Today'}
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[#e8d9c5] dark:text-slate-300">
                {language === 'hi'
                  ? 'पहला consultation बिल्कुल फ्री है। बस एक WhatsApp मैसेज भेजें या नीचे फ़ॉर्म भरें।'
                  : 'Your first discovery consultation is free. Message us on WhatsApp or fill out the enquiry form below.'}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Shivay Growth Studio, mujhe free consultation chahiye.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-tactile inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#128c4b] px-6 py-2.5 text-sm font-bold text-white shadow-lg dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <span>WhatsApp पर बात करें</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Tilt3D>
        </div>
      </section>
    </>
  );
}
