import { Calendar, GraduationCap } from 'lucide-react'
import { EDUCATION } from '../data/portfolioData'
import './Education.css'

export function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">
            <span className="gradient-text">EDUCATION</span>
          </h2>
          <p className="section-subtitle">
            Academic foundation in computer science and software engineering fundamentals.
          </p>
        </div>

        <div className="edu-timeline reveal" style={{ '--reveal-delay': '100ms' }}>
          <div className="edu-timeline__rail" aria-hidden="true" />

          <article className="edu-card">
            <span className="edu-card__border" aria-hidden="true" />
            <div className="edu-card__inner">
              <div className="edu-card__icon" aria-hidden="true">
                <GraduationCap size={28} />
              </div>

              <div className="edu-card__details">
                <div className="edu-card__header">
                  <div>
                    <span className="edu-card__degree-short">{EDUCATION.shortDegree}</span>
                    <h3 className="edu-card__degree">{EDUCATION.degree}</h3>
                  </div>

                  <div className="edu-card__year">
                    <Calendar size={14} aria-hidden="true" />
                    <span>Class of {EDUCATION.graduationYear}</span>
                  </div>
                </div>

                <p className="edu-card__department">{EDUCATION.department}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
