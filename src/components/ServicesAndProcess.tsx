import {
  AGENCY_SERVICES,
  CASE_HIGHLIGHTS,
  Language,
  PROCESS_STEPS,
} from '../data/demos';

interface ServicesAndProcessProps {
  language: Language;
}

export function ServicesAndProcess({ language }: ServicesAndProcessProps) {
  return (
    <>
      {/* 9 Digital Marketing & Web Services */}
      <section
        id="solutions"
        className="border-t border-[#e6d8bd] py-16 sm:py-24 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
              What We Do
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#35100f] sm:text-4xl dark:text-white">
              {language === 'hi'
                ? 'आपके बिज़नेस के लिए Daily Growth Solutions'
                : 'Complete Digital Growth Solutions for Local Brands'}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#473933] sm:text-base dark:text-slate-300">
              {language === 'hi'
                ? 'हर दिन आपका ब्रांड ऑनलाइन मौजूद रहे और सही ग्राहकों तक पहुंचे — वेबसाइट से लेकर Social Media, Meta & Google Ads और WhatsApp तक।'
                : 'Keep your brand visible every day across Google Search, Maps, Instagram, and WhatsApp with structured monthly execution.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AGENCY_SERVICES.map((service) => (
              <article
                key={service.number}
                className="flex flex-col justify-between rounded-2xl border border-[#e6d8bd] bg-white p-6 transition-colors duration-200 hover:border-[#c9a45c] dark:border-white/10 dark:bg-[#0d1426] dark:hover:border-blue-500/40"
              >
                <div>
                  <p className="font-display text-sm font-bold text-[#8a6016] tabular-nums dark:text-sky-400">
                    {service.number}.
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#35100f] dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                    {service.desc}
                  </p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-[#e6d8bd] pt-4 text-xs text-[#6b5d50] dark:border-white/10 dark:text-slate-400">
                  {service.bullets.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Adjacent Proof / Local Implementation Highlights */}
          <div className="mt-14 rounded-2xl border border-[#e6d8bd] bg-[#f4ebda] p-6 sm:p-8 dark:border-white/10 dark:bg-[#0a101f]">
            <div className="flex flex-col justify-between gap-4 border-b border-[#dfd0b2] pb-6 sm:flex-row sm:items-end dark:border-white/10">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
                  Local Implementation Proof
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#35100f] dark:text-white">
                  Built for Real Local Workflows in Kashipur
                </h3>
              </div>
              <p className="text-xs text-[#6b5d50] dark:text-slate-400">
                Ready setups featured in the Live Demos section above
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CASE_HIGHLIGHTS.map((item) => (
                <div key={item.business} className="space-y-2">
                  <p className="text-xs font-medium text-[#6b5d50] dark:text-slate-400">
                    {item.category}
                  </p>
                  <h4 className="font-display text-base font-bold text-[#35100f] dark:text-white">
                    {item.business}
                  </h4>
                  <p className="text-sm font-semibold text-[#8a6016] tabular-nums dark:text-sky-400">
                    {item.outcome}
                  </p>
                  <p className="text-xs leading-relaxed text-[#473933] dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process Section */}
      <section
        id="process"
        className="border-t border-[#e6d8bd] bg-[#fffdf8] py-16 sm:py-24 dark:border-white/10 dark:bg-transparent"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
              How We Work
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#35100f] sm:text-4xl dark:text-white">
              {language === 'hi' ? 'हमारा 4-Step Process' : 'Our 4-Step Execution Process'}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#473933] sm:text-base dark:text-slate-300">
              {language === 'hi'
                ? 'Simple, transparent और result-focused तरीका — Discovery से लेकर Monthly Growth तक।'
                : 'A clear, transparent workflow from initial discovery call to measurable monthly growth.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#e6d8bd] bg-white p-6 dark:border-white/10 dark:bg-[#0d1426]"
              >
                <p className="font-display text-3xl font-extrabold text-[#8a6016] tabular-nums dark:text-sky-400">
                  {step.number}
                </p>
                <h3 className="mt-4 font-display text-lg font-bold text-[#35100f] dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
