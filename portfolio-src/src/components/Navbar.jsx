import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../data/portfolioData'
import './Navbar.css'

export function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = ''
      return
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const scrollToSection = (id) => {
    // Always unlock scroll first so mobile browsers never swallow the scroll
    document.body.style.overflow = ''

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      window.history.replaceState(null, '', '#home')
      return
    }

    const target = document.getElementById(id)
    if (target) {
      const navOffset = 76
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset)
      window.scrollTo({ top, behavior: 'smooth' })
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  const handleNavClick = (e, id, closeDrawer = false) => {
    e.preventDefault()
    if (closeDrawer) {
      setMobileOpen(false)
      document.body.style.overflow = ''
      window.requestAnimationFrame(() => scrollToSection(id))
    } else {
      scrollToSection(id)
    }
  }

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            id="nav-brand-home"
            className="navbar__brand"
            onClick={(e) => handleNavClick(e, 'home', mobileOpen)}
            aria-label="Keerthi Vankela — Go to Home section"
          >
            <span className="navbar__brand-mark" aria-hidden="true">
              {PROFILE.shortName}
            </span>
            <span className="navbar__brand-text">
              Keerthi<span className="navbar__brand-dot">.</span>
            </span>
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id, false)}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                  <span className="navbar__indicator" aria-hidden="true" />
                </a>
              )
            })}
          </nav>

          <button
            type="button"
            id="mobile-menu-toggle"
            className="navbar__menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Rendered outside <header> so backdrop-filter never traps position: fixed */}
      <div
        className={`mobile-nav__backdrop ${mobileOpen ? 'mobile-nav__backdrop--open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <nav
        id="mobile-nav-drawer"
        className={`mobile-nav__drawer ${mobileOpen ? 'mobile-nav__drawer--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-nav__list">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                href={`#${item.id}`}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={(e) => handleNavClick(e, item.id, true)}
                className={`mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`}
                style={{ transitionDelay: mobileOpen ? `${idx * 40}ms` : '0ms' }}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="mobile-nav__index">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            )
          })}
        </div>
      </nav>
    </>
  )
}
