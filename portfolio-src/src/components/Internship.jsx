import { Briefcase, Layers } from 'lucide-react'
import { INTERNSHIP } from '../data/portfolioData'
import './Internship.css'

export function Internship() {
  return (
    <section id="internship" className="section internship">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">
            INTERNSHIP <span className="gradient-text">EXPERIENCE</span>
          </h2>
          <p className="section-subtitle">
            Hands-on internship experience focused on full stack web development.
          </p>
        </div>

        <div className="timeline reveal" style={{ '--reveal-delay': '100ms' }}>
          <div className="timeline__rail" aria-hidden="true" />

          <article className="timeline__item">
            <div className="timeline__node" aria-hidden="true">
              <span className="timeline__node-pulse" />
              <Briefcase size={19} />
            </div>

            <div className="exp-card">
              <span className="exp-card__border" aria-hidden="true" />
              <div className="exp-card__inner">
                <div className="exp-card__top">
                  <div className="exp-card__company-group">
                    <span className="exp-card__tag">
                      <Layers size={13} aria-hidden="true" />
                      {INTERNSHIP.domain}
                    </span>
                    <h3 className="exp-card__role">{INTERNSHIP.role}</h3>
                    <p className="exp-card__company">{INTERNSHIP.company}</p>
                  </div>

                  <div className="exp-card__badge" aria-label="Internship domain">
                    <span>Internship</span>
                  </div>
                </div>

                <p className="exp-card__summary">{INTERNSHIP.summary}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
