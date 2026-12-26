import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Briefcase, Calendar, ExternalLink } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export function Experience() {
  const wrapRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start 0.8', 'end 0.55'],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0.2, 1]);

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Internship Experience</span>
          <h2 className="section-title">
            Hands-On <span className="gradient-text">Industry Learning</span>
          </h2>
          <p className="section-subtitle">
            Practical frontend and full-stack development experience translating concepts into
            working interfaces.
          </p>
        </motion.div>

        <div ref={wrapRef} className="timeline-wrap">
          <div className="timeline-spine-bg" aria-hidden="true" />
          <motion.div
            className="timeline-spine-fill"
            style={{ scaleY: spineScale }}
            aria-hidden="true"
          />

          <div className="timeline-items">
            {EXPERIENCE.map((item) => (
              <motion.article
                key={item.id}
                className="timeline-item"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="timeline-marker" aria-hidden="true">
                  <span className="timeline-marker-core" />
                </div>

                <SpotlightCard className="timeline-card">
                  <div className="timeline-head">
                    <div>
                      <h3 className="timeline-role">{item.role}</h3>
                      <p className="timeline-org">
                        <Briefcase size={15} aria-hidden="true" />
                        {item.company}
                      </p>
                    </div>
                    <div className="timeline-badges">
                      <span className="pill-date">
                        <Calendar size={13} aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="pill-score">{item.type}</span>
                    </div>
                  </div>

                  <ul className="timeline-bullets">
                    {item.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                    }}
                  >
                    <div className="tag-row">
                      {item.tech.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {item.certificateUrl && (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <Award size={15} />
                        View Certificate
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
