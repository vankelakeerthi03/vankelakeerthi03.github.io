import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, Sparkles, User } from 'lucide-react'
import { ASSETS, PROFILE } from '../data/portfolioData'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { TechIcon } from './TechIcons'
import './Hero.css'

const FLOATING_ICONS = [
  { id: 'python', label: 'Python', className: 'float-icon--python' },
  { id: 'django', label: 'Django', className: 'float-icon--django' },
  { id: 'react', label: 'React.js (Basic)', className: 'float-icon--react' },
  { id: 'sql', label: 'SQL', className: 'float-icon--sql' },
  { id: 'javascript', label: 'JavaScript', className: 'float-icon--js' },
  { id: 'drf', label: 'Django REST Framework', className: 'float-icon--drf' },
]

export function Hero() {
  const typedTitle = useTypingEffect(PROFILE.typingTitles, {
    typeSpeed: 68,
    deleteSpeed: 38,
    pauseMs: 2200,
  })
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5
    setParallax({ x: relX * 22, y: relY * 18 })
  }

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 })
  }

  const scrollToSection = (e, id) => {
    e.preventDefault()
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      window.history.replaceState(null, '', '#home')
      return
    }
    const el = document.getElementById(id)
    if (el) {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76)
      window.scrollTo({ top, behavior: 'smooth' })
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  return (
    <section
      id="home"
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__greeting">
            <span className="hero__greeting-line" aria-hidden="true" />
            <span>HELLO, I&apos;M</span>
          </p>

          <h1 className="hero__name">
            <span className="hero__name-line gradient-text">KEERTHI</span>
            <span className="hero__name-line hero__name-line--accent">VANKELA</span>
          </h1>

          <div className="hero__title-row" aria-live="polite">
            <span className="hero__title-prefix" aria-hidden="true">
              &gt;_
            </span>
            <p className="hero__title">
              <span className="hero__title-typed">{typedTitle}</span>
              <span className="hero__cursor" aria-hidden="true" />
            </p>
          </div>

          <p className="hero__subtitle">{PROFILE.subtitle}</p>

          <p className="hero__description">{PROFILE.heroDescription}</p>

          <div className="hero__actions">
            <a
              href="#projects"
              id="hero-explore-btn"
              className="btn btn-primary"
              onClick={(e) => scrollToSection(e, 'projects')}
            >
              <span>Explore My Work</span>
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#about"
              id="hero-about-btn"
              className="btn btn-secondary"
              onClick={(e) => scrollToSection(e, 'about')}
            >
              <User size={17} />
              <span>About Me</span>
            </a>

            {/* Rendered strictly when an actual resume file is detected in public/ */}
            {ASSETS.resumeUrl && (
              <a
                id="hero-resume-btn"
                href={ASSETS.resumeUrl}
                download
                className="btn btn-secondary"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </a>
            )}
          </div>
        </div>

        <div className="hero__visual">
          <div
            className="hero__portal"
            style={{
              transform: `translate3d(${parallax.x * 0.55}px, ${parallax.y * 0.55}px, 0)`,
            }}
          >
            {/* Pulsing aura behind portal */}
            <div className="hero__aura" aria-hidden="true" />

            {/* Dual rotating neon rings */}
            <div className="hero__orbit hero__orbit--outer" aria-hidden="true" />
            <div className="hero__orbit hero__orbit--inner" aria-hidden="true" />

            {/* Floating confirmed technology icons */}
            {FLOATING_ICONS.map((icon, index) => (
              <div
                key={icon.id}
                className={`hero__float-icon ${icon.className}`}
                title={icon.label}
                aria-hidden="true"
                style={{
                  transform: `translate3d(${parallax.x * (0.35 + (index % 3) * 0.18)}px, ${
                    parallax.y * (0.35 + (index % 2) * 0.25)
                  }px, 0)`,
                }}
              >
                <TechIcon id={icon.id} size={26} />
              </div>
            ))}

            {/* Avatar portal frame: uses keerthi-neon-avatar.png if present, else stylized KV holographic emblem */}
            <div className="hero__avatar-frame">
              <div className="hero__avatar-inner">
                {ASSETS.avatarUrl ? (
                  <img
                    src={ASSETS.avatarUrl}
                    alt="Keerthi Vankela — Full Stack Developer"
                    className="hero__avatar-img"
                  />
                ) : (
                  <div
                    className="hero__monogram"
                    role="img"
                    aria-label="Keerthi Vankela neon monogram emblem"
                  >
                    <div className="hero__monogram-ring" aria-hidden="true" />
                    <span className="hero__monogram-letters gradient-text">KV</span>
                    <span className="hero__monogram-role">
                      <Sparkles size={13} aria-hidden="true" />
                      Full Stack Dev
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        id="hero-scroll-down"
        className="hero__scroll-hint"
        onClick={(e) => scrollToSection(e, 'about')}
        aria-label="Scroll down to About Me section"
      >
        <span className="hero__scroll-text">Scroll</span>
        <span className="hero__scroll-icon">
          <ArrowDown size={15} />
        </span>
      </a>
    </section>
  )
}
