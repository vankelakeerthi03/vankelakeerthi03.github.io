import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AmbientBackground } from './components/AmbientBackground';
import { CursorGlow } from './components/CursorGlow';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { NAV_ITEMS } from './data/portfolioData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setLoading(false), prefersReduced ? 100 : 950);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <a href="#home" className="skip-link">
          Skip to main content
        </a>

        <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>

        <AmbientBackground />
        <CursorGlow />

        <Navbar activeSection={activeSection} />

        <main>
          <Hero />
          <div className="section-divider" aria-hidden="true" />
          <About />
          <div className="section-divider" aria-hidden="true" />
          <Skills />
          <div className="section-divider" aria-hidden="true" />
          <Experience />
          <div className="section-divider" aria-hidden="true" />
          <Projects />
          <div className="section-divider" aria-hidden="true" />
          <Certifications />
          <div className="section-divider" aria-hidden="true" />
          <Education />
          <div className="section-divider" aria-hidden="true" />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
