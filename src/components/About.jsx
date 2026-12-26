import { motion } from 'framer-motion';
import { Compass, GraduationCap, Layers, Rocket, Target } from 'lucide-react';
import { ABOUT } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const iconMap = {
  graduation: GraduationCap,
  layers: Layers,
  rocket: Rocket,
  target: Target,
};

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
        >
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">
            Crafting Reliable <span className="gradient-text">Full-Stack Experiences</span>
          </h2>
          <p className="section-subtitle">
            My background, engineering mindset, and journey into modern software development.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <SpotlightCard className="about-story">
              <h3>{ABOUT.heading}</h3>
              {ABOUT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}

              <div className="about-highlight-row">
                {ABOUT.cards.map((card, i) => {
                  const Icon = iconMap[card.icon] || Layers;
                  return (
                    <motion.div
                      key={card.title}
                      className="about-mini-card"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      custom={i * 0.7}
                      variants={reveal}
                    >
                      <div className="about-mini-icon">
                        <Icon size={17} />
                      </div>
                      <h4>{card.title}</h4>
                      <p>{card.text}</p>
                    </motion.div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={1}
            variants={reveal}
          >
            <SpotlightCard className="journey-card">
              <h3>
                <Compass size={20} color="#f472b6" />
                My Development Journey
              </h3>

              <div className="journey-list">
                {ABOUT.journey.map((item, i) => (
                  <motion.div
                    key={item.phase}
                    className="journey-step"
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: i * 0.07 }}
                  >
                    <span className="journey-node" aria-hidden="true" />
                    <div className="journey-step-tag">{item.phase}</div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
