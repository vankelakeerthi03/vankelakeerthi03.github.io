import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Sparkles, X } from 'lucide-react';
import { ProjectPreview } from './ProjectPreviews';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            {project.featured && (
              <span className="project-featured-badge">
                <Sparkles size={12} /> Featured Project
              </span>
            )}

            <h3 id="project-modal-title" className="project-title" style={{ paddingRight: 44 }}>
              {project.title}
            </h3>
            <p className="project-subtitle">{project.subtitle}</p>
            <p className="project-desc">{project.description}</p>

            <div className="modal-preview-wrap">
              <div style={{ maxWidth: 420, margin: '0 auto' }}>
                <ProjectPreview type={project.previewType} url={project.displayUrl} />
              </div>
              <p
                style={{
                  textAlign: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  marginTop: 12,
                }}
              >
                Interactive UI preview — open the Live Demo for the full deployed application.
              </p>
            </div>

            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                marginBottom: 8,
              }}
            >
              Key Features
            </h4>
            <ul className="modal-features-grid">
              {project.highlights.map((feat) => (
                <li key={feat}>
                  <CheckCircle2 size={15} color="#34d399" style={{ flexShrink: 0 }} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                marginBottom: 10,
              }}
            >
              Technologies Used
            </h4>
            <div className="tag-row" style={{ marginBottom: 24 }}>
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
                  View Source on GitHub
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
