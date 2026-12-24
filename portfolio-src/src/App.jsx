import { useMemo } from 'react'
import { NAV_ITEMS } from './data/portfolioData'
import { useActiveSection } from './hooks/useActiveSection'
import { useScrollReveal } from './hooks/useScrollReveal'
import { AmbientBackground } from './components/AmbientBackground'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Internship } from './components/Internship'
import { Projects } from './components/Projects'
import { Education } from './components/Education'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import './App.css'

export default function App() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), [])
  const activeSection = useActiveSection(sectionIds)
  useScrollReveal()

  return (
    <div className="app-shell">
      <AmbientBackground />

      <Navbar activeSection={activeSection} />

      <main className="main-content">
        <Hero />
        <div className="section-divider" aria-hidden="true" />
        <About />
        <div className="section-divider" aria-hidden="true" />
        <Skills />
        <div className="section-divider" aria-hidden="true" />
        <Internship />
        <div className="section-divider" aria-hidden="true" />
        <Projects />
        <div className="section-divider" aria-hidden="true" />
        <Education />
        <div className="section-divider" aria-hidden="true" />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
