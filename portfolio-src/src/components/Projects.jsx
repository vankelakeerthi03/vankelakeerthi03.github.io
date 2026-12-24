import { ArrowUpRight, ExternalLink, Pill, Sparkles } from 'lucide-react'
import { ASSETS, FEATURED_PROJECT } from '../data/portfolioData'
import { GithubIcon, TechIcon } from './TechIcons'
import './Projects.css'

export function Projects() {
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--pmx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--pmy', `${e.clientY - rect.top}px`)
  }

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Showcase</span>
          <h2 className="section-title">
            FEATURED <span className="gradient-text">PROJECT</span>
          </h2>
          <p className="section-subtitle">
            Full stack web application built with Django, Django REST Framework, React, and SQL.
          </p>
        </div>

        {/* Entire card is a single accessible link to GitHub (clicking anywhere opens repo) */}
        <a
          id="featured-medease-card"
          href={FEATURED_PROJECT.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card reveal"
          style={{ '--reveal-delay': '100ms' }}
          onPointerMove={handlePointerMove}
          aria-label={`Open ${FEATURED_PROJECT.name} repository on GitHub in a new tab`}
        >
          <span className="project-card__border" aria-hidden="true" />

          <div className="project-card__surface">
            <span className="project-card__spotlight" aria-hidden="true" />

            {/* Left / Top Preview Area */}
            <div className="project-card__preview">
              {ASSETS.medeaseScreenshotUrl ? (
                <img
                  src={ASSETS.medeaseScreenshotUrl}
                  alt="MedEase – Online Pharmacy Platform preview"
                  className="project-card__preview-img"
                />
              ) : (
                <div className="project-preview-art" aria-hidden="true">
                  <div className="preview-art__orb preview-art__orb--1" />
                  <div className="preview-art__orb preview-art__orb--2" />

                  <div className="preview-art__brand">
                    <div className="preview-art__icon">
                      <Pill size={28} />
                    </div>
                    <div className="preview-art__text">
                      <span className="preview-art__title gradient-text">MedEase</span>
                      <span className="preview-art__subtitle">Online Pharmacy Platform</span>
                    </div>
                  </div>

                  {/* Animated Full Stack Flow Visualization */}
                  <div className="preview-art__flow">
                    <div className="preview-flow__node">
                      <TechIcon id="react" size={24} />
                      <span>React</span>
                    </div>
                    <span className="preview-flow__connector">
                      <span className="preview-flow__pulse" />
                    </span>
                    <div className="preview-flow__node">
                      <TechIcon id="drf" size={24} />
                      <span>DRF API</span>
                    </div>
                    <span className="preview-flow__connector">
                      <span className="preview-flow__pulse preview-flow__pulse--delayed" />
                    </span>
                    <div className="preview-flow__node">
                      <TechIcon id="django" size={24} />
                      <span>Django</span>
                    </div>
                    <span className="preview-flow__connector">
                      <span className="preview-flow__pulse" />
                    </span>
                    <div className="preview-flow__node">
                      <TechIcon id="sql" size={24} />
                      <span>SQL</span>
                    </div>
                  </div>

                  <span className="preview-art__caption">
                    <Sparkles size={12} />
                    Architecture Overview · Open repo on GitHub
                  </span>
                </div>
              )}

              <span className="project-card__corner-badge" aria-hidden="true">
                <GithubIcon size={14} />
                <span>GitHub</span>
                <ExternalLink size={12} />
              </span>
            </div>

            {/* Right / Bottom Details Area */}
            <div className="project-card__content">
              <div className="project-card__eyebrow">
                <span className="project-card__dot" aria-hidden="true" />
                <span>Featured Full Stack Project</span>
              </div>

              <h3 className="project-card__title">{FEATURED_PROJECT.name}</h3>

              <p className="project-card__description">{FEATURED_PROJECT.description}</p>

              <div className="project-card__tech-list" aria-label="Technologies used">
                {FEATURED_PROJECT.technologies.map((tech) => (
                  <span key={tech.id} className="project-tech-chip">
                    <TechIcon id={tech.id} size={18} />
                    <span>{tech.name}</span>
                  </span>
                ))}
              </div>

              <div className="project-card__cta-row">
                <span className="btn btn-primary project-card__btn">
                  <span>View Project</span>
                  <ArrowUpRight size={18} />
                </span>
                <span className="project-card__repo-hint">
                  github.com/vankelakeerthi03/MedEase
                </span>
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>
  )
}
