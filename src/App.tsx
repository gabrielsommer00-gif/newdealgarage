import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { NAV_ITEMS } from './config/siteConfig';
import { ScrollProgressRail } from './components/SectionDivider';
import { CinematicIntro } from './components/CinematicIntro';
import { Header } from './components/Header';
import { CinematicHero } from './components/CinematicHero';
import { GarageSection } from './components/GarageSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { SocialSection } from './components/SocialSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MediaReviewModal } from './components/MediaReviewModal';

type IntroPhase = 'playing' | 'exiting' | 'done';

export default function App() {
  // Abertura obrigatória em todo carregamento ou recarga completa da página
  const [introPhase, setIntroPhase] = useState<IntroPhase>('playing');
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [preselectedSubject, setPreselectedSubject] = useState<string>('');

  // Garante início no topo em recargas completas para revelar o Hero ao final da abertura
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleIntroFadeStart = useCallback(() => {
    setIntroPhase('exiting');
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroPhase('done');
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(sectionId === 'manifesto' ? 'inicio' : sectionId);
  }, []);

  const handleSelectForContact = useCallback((subject: string) => {
    setPreselectedSubject(subject);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection('contato');
    }
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isSiteRevealed = introPhase !== 'playing';
  const isNavigationUnlocked = introPhase === 'done';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080A0D] text-[#F3F3F0] overflow-x-clip">
        {introPhase !== 'done' && (
          <CinematicIntro
            onFadeStart={handleIntroFadeStart}
            onComplete={handleIntroComplete}
          />
        )}

        <div
          aria-hidden={!isNavigationUnlocked}
          inert={!isNavigationUnlocked}
          className={`transition-opacity duration-[1250ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isSiteRevealed ? 'opacity-100' : 'opacity-0'
          } ${isNavigationUnlocked ? 'pointer-events-auto' : 'pointer-events-none select-none'}`}
        >
          <a
            href="#conteudo-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#D62832] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:text-[#F3F3F0]"
          >
            Pular para o conteúdo principal
          </a>
          <ScrollProgressRail />
          <Header activeSection={activeSection} onNavigate={handleNavigate} />

          <main id="conteudo-principal">
            <CinematicHero
              onNavigate={handleNavigate}
              introCompleted={isNavigationUnlocked}
            />
            <GarageSection onNavigate={handleNavigate} />
            <ServicesSection onSelectServiceForContact={handleSelectForContact} />
            <GallerySection />
            <ExperiencesSection onSelectEventForContact={handleSelectForContact} />
            <SocialSection />
            <LocationSection />
            <ContactSection preselectedSubject={preselectedSubject} />
          </main>

          <Footer onNavigate={handleNavigate} />
          {isNavigationUnlocked && <MediaReviewModal />}
        </div>
      </div>
    </MotionConfig>
  );
}
