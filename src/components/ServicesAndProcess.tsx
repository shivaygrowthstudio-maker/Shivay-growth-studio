import {
  AGENCY_SERVICES,
  CASE_HIGHLIGHTS,
  Language,
  PROCESS_STEPS,
  STUDIO_IMAGES,
} from '../data/demos';
import { Tilt3D } from './Tilt3D';

interface ServicesAndProcessProps {
  language: Language;
}

const SERVICE_IMAGES: Record<string, string> = {
  '01': STUDIO_IMAGES.boutique,
  '02': STUDIO_IMAGES.retail,
  '03': STUDIO_IMAGES.automation,
  '04': STUDIO_IMAGES.realestateVilla,
  '05': STUDIO_IMAGES.heroAgency,
  '06': STUDIO_IMAGES.bakery,
  '07': STUDIO_IMAGES.salon,
  '08': STUDIO_IMAGES.fitness,
  '09': STUDIO_IMAGES.coaching,
};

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

          <div className="stage-perspective-3d mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AGENCY_SERVICES.map((service) => {
              const serviceImg = SERVICE_IMAGES[service.number] ?? STUDIO_IMAGES.heroAgency;
              return (
                <Tilt3D
                  key={service.number}
                  maxTilt={8}
                  scale={1.03}
                  liftZ={18}
                  className="h-full"
                >
                  <article className="demo-card-3d-rim preserve-3d group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#e6d8bd] bg-white hover:border-[#c9a45c] dark:border-white/10 dark:bg-[#0d1426] dark:hover:border-blue-500/40">
                    <div>
                      {/* 3D Photographic Service Header */}
                      <div className="preserve-3d relative h-36 w-full overflow-hidden border-b border-[#e6d8bd] dark:border-white/10">
                        <img
                          src={serviceImg}
                          alt={service.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15"
                        />
                        <div className="card-depth-z-md absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/50 bg-[#35100f]/90 font-display text-sm font-extrabold text-[#f5dfb1] shadow-md tabular-nums dark:border-blue-400/40 dark:bg-blue-950/90 dark:text-sky-300">
                            {String(service.number).padStart(2, '0')}
                          </span>
                          <span className="text-[11px] font-semibold text-white/90">
                            3D Service Unit
                          </span>
                        </div>
                      </div>

                      <div className="card-depth-z-sm p-6 pb-0">
                        <h3 className="font-display text-lg font-bold text-[#35100f] dark:text-white">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                          {service.desc}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-1.5 border-t border-[#e6d8bd] p-6 pt-4 text-xs text-[#6b5d50] dark:border-white/10 dark:text-slate-400">
                      {service.bullets.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <span className="text-[#8a6016] dark:text-sky-400">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Tilt3D>
              );
            })}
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

          <div className="stage-perspective-3d mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <Tilt3D key={step.number} maxTilt={8} scale={1.03} liftZ={16} className="h-full">
                <div className="demo-card-3d-rim preserve-3d flex h-full flex-col justify-between rounded-2xl border border-[#e6d8bd] bg-white p-6 dark:border-white/10 dark:bg-[#0d1426]">
                  <div>
                    <div className="card-depth-z-md flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 font-display text-xl font-extrabold text-[#8a6016] shadow-inner dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300">
                        {step.number}
                      </span>
                      <span className="text-[11px] font-bold text-[#8a6016]/80 dark:text-sky-400/80">
                        Stage {step.number}
                      </span>
                    </div>
                    <h3 className="card-depth-z-sm mt-4 font-display text-lg font-bold text-[#35100f] dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-5 h-1 w-full rounded-full bg-gradient-to-r from-amber-500/40 to-transparent dark:from-blue-500/40" />
                </div>
              </Tilt3D>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
