import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Globe, Mail, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { GithubIcon } from './TechIcons'
import './Contact.css'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback for restricted clipboard contexts
      const textArea = document.createElement('textarea')
      textArea.value = PROFILE.email
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.select()
      try {
        document.execCommand('copy')
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2200)
      } finally {
        document.body.removeChild(textArea)
      }
    }
  }

  const contactLinks = [
    {
      id: 'github',
      label: 'GitHub',
      value: `@${PROFILE.githubHandle}`,
      href: PROFILE.githubUrl,
      external: true,
      icon: GithubIcon,
      accent: '#A855F7',
      actionText: 'View Profile',
    },
    {
      id: 'email',
      label: 'Email',
      value: PROFILE.email,
      href: PROFILE.emailHref,
      external: false,
      icon: Mail,
      accent: '#EC4899',
      actionText: 'Send Message',
      copyable: true,
    },
    {
      id: 'portfolio',
      label: 'Portfolio',
      value: PROFILE.portfolioDisplay,
      href: PROFILE.portfolioUrl,
      external: true,
      icon: Globe,
      accent: '#9D4EDD',
      actionText: 'Visit Site',
    },
  ]

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact__wrapper reveal">
          <div className="section-header contact__header">
            <span className="section-eyebrow">Get In Touch</span>
            <h2 className="section-title">
              LET&apos;S <span className="gradient-text">CONNECT</span>
            </h2>
            <p className="section-subtitle">
              Interested in connecting, collaborating and exploring opportunities in software
              development.
            </p>
          </div>

          <div className="contact__grid">
            {contactLinks.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  className="contact-card reveal"
                  style={{ '--contact-accent': item.accent, '--reveal-delay': `${idx * 90}ms` }}
                >
                  <a
                    id={`contact-link-${item.id}`}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="contact-card__link"
                    aria-label={`${item.label}: ${item.value}`}
                  >
                    <div className="contact-card__top">
                      <span className="contact-card__icon" aria-hidden="true">
                        <Icon size={22} />
                      </span>
                      <ArrowUpRight size={18} className="contact-card__arrow" aria-hidden="true" />
                    </div>

                    <div className="contact-card__body">
                      <span className="contact-card__label">{item.label}</span>
                      <span className="contact-card__value">{item.value}</span>
                    </div>
                  </a>

                  <div className="contact-card__footer">
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="contact-card__action"
                    >
                      {item.actionText}
                    </a>

                    {item.copyable && (
                      <button
                        type="button"
                        id="copy-email-btn"
                        className={`contact-card__copy ${copied ? 'contact-card__copy--done' : ''}`}
                        onClick={handleCopyEmail}
                        aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="contact__cta reveal" style={{ '--reveal-delay': '220ms' }}>
            <a id="contact-primary-email-btn" href={PROFILE.emailHref} className="btn btn-primary contact__email-btn">
              <Send size={18} />
              <span>Email Keerthi</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
