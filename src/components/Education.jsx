import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export function Education() {
  const wrapRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start 0.8', 'end 0.5'],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">
            Academic <span className="gradient-text">Timeline</span>
          </h2>
          <p className="section-subtitle">
            Consistent academic foundation in Computer Science, Mathematics, and Sciences.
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
            {EDUCATION.map((edu, idx) => (
              <motion.article
                key={edu.id}
                className="timeline-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="timeline-marker" aria-hidden="true">
                  <span className="timeline-marker-core" />
                </div>

                <SpotlightCard className="timeline-card">
                  <div className="timeline-head">
                    <div>
                      <h3 className="timeline-role">{edu.degree}</h3>
                      <p className="timeline-org">
                        <GraduationCap size={16} aria-hidden="true" />
                        {edu.institution}
                      </p>
                    </div>
                    <div className="timeline-badges">
                      <span className="pill-date">
                        <Calendar size={13} aria-hidden="true" />
                        {edu.period}
                      </span>
                      <span className="pill-score">
                        <Sparkles size={12} aria-hidden="true" />
                        {edu.score}
                      </span>
                    </div>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                    {edu.detail}
                  </p>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
