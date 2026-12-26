import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Certifications</span>
          <h2 className="section-title">
            Verified <span className="gradient-text">Credentials</span>
          </h2>
          <p className="section-subtitle">
            Completed internship and learning programs supporting my technical foundation.
          </p>
        </motion.div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard className="cert-card" style={{ height: '100%' }}>
                <div>
                  <div className="cert-top" style={{ marginBottom: 20 }}>
                    <div className="cert-icon-wrap">
                      <Award size={26} />
                    </div>
                    <span className="cert-badge">
                      <ShieldCheck
                        size={12}
                        style={{ display: 'inline', marginRight: 5, verticalAlign: '-2px' }}
                      />
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-desc">{cert.description}</p>
                </div>

                <div>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    View Certificate
                    <ExternalLink size={14} />
                  </a>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
