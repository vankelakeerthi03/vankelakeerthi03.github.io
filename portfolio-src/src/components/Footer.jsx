import { ArrowUp, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { GithubIcon } from './TechIcons'
import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    window.history.replaceState(null, '', '#home')
  }

  return (
    <footer className="footer">
      {/* Animated neon divider line */}
      <div className="footer__divider" aria-hidden="true" />

      <div className="container footer__inner">
        <div className="footer__credit">
          <p className="footer__brand">
            Designed &amp; Developed by <span className="gradient-text">{PROFILE.name}</span>
          </p>
          <p className="footer__copy">
            &copy; {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
          </p>
        </div>

        <div className="footer__actions">
          <a
            id="footer-github-link"
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__icon-link"
            aria-label="Keerthi Vankela GitHub"
            title="GitHub"
          >
            <GithubIcon size={18} />
          </a>

          <a
            id="footer-email-link"
            href={PROFILE.emailHref}
            className="footer__icon-link"
            aria-label="Email Keerthi Vankela"
            title="Email"
          >
            <Mail size={18} />
          </a>

          <button
            type="button"
            id="back-to-top-btn"
            className="footer__top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
