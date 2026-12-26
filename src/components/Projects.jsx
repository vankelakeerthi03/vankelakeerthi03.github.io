import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Eye, Github, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { ProjectPreview } from './ProjectPreviews';
import { SpotlightCard } from './SpotlightCard';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const featured = PROJECTS.find((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">
            Projects I&apos;ve <span className="gradient-text">Built &amp; Deployed</span>
          </h2>
          <p className="section-subtitle">
            Real, deployed web applications with interactive previews — try the mini role toggle,
            favourites filter, and playable 2048 board right here.
          </p>
        </motion.div>

        <div className="projects-stack">
          {/* Featured Project: MedEase */}
          {featured && (
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard className="project-featured">
                <div className="project-body">
                  <div>
                    <span className="project-featured-badge">
                      <Sparkles size={12} /> Featured Full-Stack Project
                    </span>
                    <h3 className="project-title">{featured.title}</h3>
                    <p className="project-subtitle">{featured.subtitle}</p>
                    <p className="project-desc">{featured.description}</p>

                    <ul className="project-feature-list">
                      {featured.highlights.map((h) => (
                        <li key={h}>
                          <CheckCircle2 size={14} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="tag-row" style={{ marginBottom: 18 }}>
                      {featured.tech.map((t) => (
                        <span key={t} className="tech-tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <a
                        href={featured.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        View Live Demo
                        <ExternalLink size={14} />
                      </a>
                      {featured.githubUrl && (
                        <a
                          href={featured.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <Github size={15} />
                          GitHub
                        </a>
                      )}
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setSelectedProject(featured)}
                      >
                        <Eye size={14} />
                        Details
                      </button>
                    </div>
                  </div>
                </div>

                <div className="project-preview-pane">
                  <ProjectPreview type={featured.previewType} url={featured.displayUrl} />
                </div>
              </SpotlightCard>
            </motion.article>
          )}

          {/* Secondary Projects */}
          <div className="projects-grid">
            {others.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard className="project-card">
                  <div className="project-preview-pane">
                    <ProjectPreview type={project.previewType} url={project.displayUrl} />
                  </div>

                  <div className="project-body">
                    <div>
                      <h3 className="project-title" style={{ fontSize: '1.3rem' }}>
                        {project.title}
                      </h3>
                      <p className="project-subtitle">{project.subtitle}</p>
                      <p className="project-desc">{project.description}</p>
                    </div>

                    <div>
                      <div className="tag-row" style={{ marginBottom: 16 }}>
                        {project.tech.map((t) => (
                          <span key={t} className="tech-tag">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="project-actions">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          View Live Demo
                          <ExternalLink size={14} />
                        </a>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                          >
                            <Github size={15} />
                            GitHub
                          </a>
                        )}
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setSelectedProject(project)}
                        >
                          <Eye size={14} />
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
