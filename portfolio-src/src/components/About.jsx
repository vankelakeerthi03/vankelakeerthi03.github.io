import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, ChevronDown, Code2, Sparkles } from 'lucide-react'
import { ABOUT_TABS, ASSETS, PROFILE, VERIFIED_STATS } from '../data/portfolioData'
import './About.css'

function AnimatedCounter({ value, suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(() => {
    if (typeof window === 'undefined') return value
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return reduced || !('IntersectionObserver' in window) ? value : 0
  })
  const ref = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            const duration = 1150
            const start = performance.now()
            const startFrom = value > 100 ? value - 30 : 0

            const tick = (now) => {
              const progress = Math.min((now - start) / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setDisplayValue(Math.round(startFrom + (value - startFrom) * eased))
              if (progress < 1) {
                window.requestAnimationFrame(tick)
              }
            }
            window.requestAnimationFrame(tick)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  )
}

export function About() {
  const [activeTab, setActiveTab] = useState(ABOUT_TABS[0].id)
  const [isExpanded, setIsExpanded] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const currentTab = ABOUT_TABS.find((tab) => tab.id === activeTab) || ABOUT_TABS[0]

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - y) * 10,
      ry: (x - 0.5) * 10,
    })
  }

  const handleCardLeave = () => {
    setTilt({ rx: 0, ry: 0 })
  }

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Introduction</span>
          <h2 className="section-title">
            ABOUT <span className="gradient-text">ME</span>
          </h2>
          <p className="section-subtitle">
            Turning ideas into clean, reliable web applications with a focused full stack toolkit.
          </p>
        </div>

        <div className="about__grid">
          {/* Interactive 3D Tilting Profile Card */}
          <div className="reveal reveal-left">
            <div
              className="about__profile-wrap"
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div className="about__profile-card">
                <div className="about__avatar-ring">
                  {ASSETS.avatarUrl ? (
                    <img
                      src={ASSETS.avatarUrl}
                      alt="Keerthi Vankela"
                      className="about__avatar-img"
                    />
                  ) : (
                    <div className="about__avatar-monogram" aria-hidden="true">
                      <span className="gradient-text">KV</span>
                    </div>
                  )}
                </div>

                <h3 className="about__profile-name">{PROFILE.name}</h3>
                <p className="about__profile-role">{PROFILE.title}</p>

                <div className="about__profile-meta">
                  <div className="about__meta-row">
                    <span className="about__meta-label">Education</span>
                    <span className="about__meta-value">B.Tech — CSE</span>
                  </div>
                  <div className="about__meta-row">
                    <span className="about__meta-label">Graduation</span>
                    <span className="about__meta-value">2026</span>
                  </div>
                  <div className="about__meta-row">
                    <span className="about__meta-label">Core Focus</span>
                    <span className="about__meta-value">Django · DRF · React</span>
                  </div>
                </div>

                <div className="about__profile-footer">
                  <Code2 size={15} aria-hidden="true" />
                  <span>Full Stack Web Development</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Narrative & Expandable Exploration Panel */}
          <div className="about__content reveal reveal-right" style={{ '--reveal-delay': '120ms' }}>
            <div className="about__bio glass-panel">
              <div className="about__bio-header">
                <Sparkles size={18} className="about__spark-icon" aria-hidden="true" />
                <span>Developer Snapshot</span>
              </div>

              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="about__paragraph">
                  {paragraph}
                </p>
              ))}

              {/* Expandable Interactive Section */}
              <button
                type="button"
                id="about-expand-btn"
                className="about__expand-toggle"
                onClick={() => setIsExpanded((prev) => !prev)}
                aria-expanded={isExpanded}
                aria-controls="about-expand-panel"
              >
                <span>{isExpanded ? 'Show Less' : 'Explore More About My Focus'}</span>
                <ChevronDown
                  size={18}
                  className={`about__chevron ${isExpanded ? 'about__chevron--open' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <div
                id="about-expand-panel"
                className={`about__expand-panel ${isExpanded ? 'about__expand-panel--open' : ''}`}
              >
                <div className="about__expand-inner">
                  <div className="about__tabs" role="tablist" aria-label="About details">
                    {ABOUT_TABS.map((tab) => {
                      const active = tab.id === activeTab
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          id={`about-tab-${tab.id}`}
                          aria-selected={active}
                          aria-controls={`about-tabpanel-${tab.id}`}
                          className={`about__tab ${active ? 'about__tab--active' : ''}`}
                          onClick={() => setActiveTab(tab.id)}
                        >
                          {tab.label}
                        </button>
                      )
                    })}
                  </div>

                  <div
                    role="tabpanel"
                    id={`about-tabpanel-${currentTab.id}`}
                    aria-labelledby={`about-tab-${currentTab.id}`}
                    className="about__tabpanel"
                    key={currentTab.id}
                  >
                    <h4 className="about__tab-title">{currentTab.title}</h4>
                    <p className="about__tab-desc">{currentTab.description}</p>
                    <ul className="about__tab-list">
                      {currentTab.highlights.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={16} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Stats Row */}
            <div className="about__stats">
              {VERIFIED_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="about__stat-card"
                  style={{ '--reveal-delay': `${idx * 70}ms` }}
                >
                  <span className="about__stat-value gradient-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
