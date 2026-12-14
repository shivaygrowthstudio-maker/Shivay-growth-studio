/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BUSINESS_DEMOS, BusinessDemo, Language, PricingPlan } from './data/demos';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DemoShowcase } from './components/DemoShowcase';
import { ServicesAndProcess } from './components/ServicesAndProcess';
import { AgencySections } from './components/AgencySections';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DemoPreviewModal, ModalPanelView } from './components/DemoPreviewModal';
import { PitchGuideModal } from './components/PitchGuideModal';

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
    <div className="min-h-screen bg-[#faf5ec] text-[#211715] transition-colors duration-200 dark:bg-[#070b14] dark:text-slate-100">
      <Navbar language={language} />

      <main>
        <HeroSection
          language={language}
          onChangeLanguage={setLanguage}
          theme={theme}
          onChangeTheme={setTheme}
          onOpenWhatsappBot={() => handleOpenDemoById(1, 'whatsapp')}
          onOpenPitchGuide={() => setPitchGuideOpen(true)}
        />
        <ServicesAndProcess language={language} />
        <DemoShowcase onSelectDemo={(demo) => handleOpenDemo(demo, 'web')} />
        <AgencySections language={language} onSelectPlan={handleSelectPlan} />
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

      <DemoPreviewModal
        demo={activeDemo}
        initialPanel={modalInitialPanel}
        onClose={() => setActiveDemo(null)}
        onRequestSolution={handleRequestSolution}
      />

      <PitchGuideModal
        open={pitchGuideOpen}
        language={language}
        onClose={() => setPitchGuideOpen(false)}
        onOpenDemoById={(id) => handleOpenDemoById(id, 'web')}
      />
    </div>
  );
}

