/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { BUSINESS_DEMOS, BusinessDemo, Language, PricingPlan } from './data/demos';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Spatial3DCanvas } from './components/Spatial3DCanvas';
import { DemoShowcase } from './components/DemoShowcase';
import { ServicesAndProcess } from './components/ServicesAndProcess';
import { AgencySections } from './components/AgencySections';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { ModalPanelView } from './components/DemoPreviewModal';

const Studio3DWorld = lazy(() =>
  import('./components/Studio3DWorld').then((m) => ({ default: m.Studio3DWorld }))
);
const DemoPreviewModal = lazy(() =>
  import('./components/DemoPreviewModal').then((m) => ({ default: m.DemoPreviewModal }))
);
const PitchGuideModal = lazy(() =>
  import('./components/PitchGuideModal').then((m) => ({ default: m.PitchGuideModal }))
);

export type ThemeMode = 'dark' | 'light';

export default function App() {
  const [language, setLanguage] = useState<Language>('hi');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('sgs-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [activeDemo, setActiveDemo] = useState<BusinessDemo | null>(null);
  const [modalInitialPanel, setModalInitialPanel] = useState<ModalPanelView>('web');
  const [pitchGuideOpen, setPitchGuideOpen] = useState(false);
  const [requestedDemoName, setRequestedDemoName] = useState<string>('');
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [is3dFullscreen, setIs3dFullscreen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramId = params.get('demo') ?? params.get('id');
    const pathMatch = window.location.pathname.match(/^\/(?:demo\/?)?(\d+)\/?$/i);
    const hashMatch = window.location.hash.match(/^#(?:demo-?)?(\d+)$/i);
    const rawId = paramId ?? pathMatch?.[1] ?? hashMatch?.[1];
    if (rawId) {
      const numId = Number(rawId);
      const found = BUSINESS_DEMOS.find((d) => d.id === numId);
      if (found) {
        setModalInitialPanel('web');
        setActiveDemo(found);
      }
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sgs-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  function scrollToContact() {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleRequestSolution(demoName: string) {
    setRequestedDemoName(demoName);
    scrollToContact();
  }

  function handleSelectPlan(plan: PricingPlan) {
    setSelectedPlan(plan);
    scrollToContact();
  }

  function handleOpenDemo(demo: BusinessDemo, panel: ModalPanelView = 'web') {
    setModalInitialPanel(panel);
    setActiveDemo(demo);
  }

  function handleOpenDemoById(demoId: number, panel: ModalPanelView = 'web') {
    const found = BUSINESS_DEMOS.find((d) => d.id === demoId) ?? BUSINESS_DEMOS[0];
    if (found) {
      handleOpenDemo(found, panel);
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-transparent text-[#211715] transition-colors duration-200 dark:text-slate-100">
      <Spatial3DCanvas theme={theme} />
      <Navbar language={language} />

      <main>
        <HeroSection
          language={language}
          onChangeLanguage={setLanguage}
          theme={theme}
          onChangeTheme={setTheme}
          onOpenWhatsappBot={() => handleOpenDemoById(15, 'whatsapp')}
          onOpenPitchGuide={() => setPitchGuideOpen(true)}
        />

        {/* 3D WebApp Interactive Studio */}
        <section id="studio3d" className="relative scroll-mt-16 py-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider text-[#8a6016] dark:text-sky-400">
                  {language === 'hi' ? 'इंटरैक्टिव 3D वेबऐप प्लैटफ़ॉर्म' : 'Interactive 3D WebApp Experience'}
                </p>
                <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-[#35100f] sm:text-3xl lg:text-4xl dark:text-white">
                  {language === 'hi' ? (
                    <>
                      3D वेबऐप <span className="text-[#8a6016] dark:text-amber-400">स्टूडियो हब</span>
                    </>
                  ) : (
                    <>
                      3D WebApp <span className="text-[#8a6016] dark:text-amber-400">Studio Campus</span>
                    </>
                  )}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#473933] dark:text-slate-300">
                  {language === 'hi'
                    ? '3D मॉडल को घुमाएं, ज़ूम करें, 5 बिज़नेस हब्स (Food, Fashion, Education, Automation, Healthcare) एक्सप्लोर करें और सीधा लाइव डेमो खोलें।'
                    : 'Orbit and inspect the 3D studio world, explore 5 business hubs with camera presets, and launch live demos directly.'}
                </p>
              </div>
              <p className="shrink-0 text-xs font-medium text-[#6e5d50] dark:text-slate-400">
                WebGL 3D · Touch &amp; Mouse Orbit
              </p>
            </div>

            <Suspense
              fallback={
                <div className="flex h-[460px] w-full items-center justify-center rounded-2xl border border-[#e6d8bd] bg-[#faf5ec] text-xs font-semibold text-[#6b5d50] sm:h-[600px] lg:h-[680px] dark:border-white/10 dark:bg-[#0b1222] dark:text-slate-300">
                  Loading 3D Studio Campus...
                </div>
              }
            >
              <Studio3DWorld
                onOpenDemo={(demo) => handleOpenDemo(demo, 'web')}
                isFullScreenMode={is3dFullscreen}
                onToggleFullScreen={() => setIs3dFullscreen((prev) => !prev)}
              />
            </Suspense>
          </div>
        </section>

        <ServicesAndProcess language={language} />
        <DemoShowcase theme={theme} onSelectDemo={(demo) => handleOpenDemo(demo, 'web')} />
        <AgencySections
          language={language}
          onSelectPlan={handleSelectPlan}
          onOpenDemoById={(id) => handleOpenDemoById(id, 'web')}
        />
        <ContactSection
          language={language}
          preselectedDemoName={requestedDemoName}
          preselectedPlan={selectedPlan}
        />
      </main>

      <Footer
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onChangeTheme={setTheme}
      />

      {activeDemo && (
        <Suspense fallback={null}>
          <DemoPreviewModal
            demo={activeDemo}
            initialPanel={modalInitialPanel}
            onClose={() => setActiveDemo(null)}
            onRequestSolution={handleRequestSolution}
          />
        </Suspense>
      )}

      {pitchGuideOpen && (
        <Suspense fallback={null}>
          <PitchGuideModal
            open={pitchGuideOpen}
            language={language}
            onClose={() => setPitchGuideOpen(false)}
            onOpenDemoById={(id) => handleOpenDemoById(id, 'web')}
          />
        </Suspense>
      )}
    </div>
  );
}

