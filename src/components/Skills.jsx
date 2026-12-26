import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Cpu, Database, Layers, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { TechIcon } from './TechIcons';

const categoryIcons = {
  code: Code2,
  server: Server,
  layout: Layout,
  database: Database,
  cpu: Cpu,
  layers: Layers,
  wrench: Wrench,
};

const filterTabs = [{ id: 'all', label: 'All Skills' }].concat(
  SKILL_CATEGORIES.map((c) => ({
    id: c.id,
    label: c.title.replace('Programming ', '').replace(' Concepts', ''),
  }))
);

export function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">
            Tools &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Technologies and concepts I actively use across full-stack projects, REST APIs, and
            internship work.
          </p>
        </motion.div>

        <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab ${isActive ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillFilterActive"
                    className="filter-tab-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <motion.div layout className="skills-categories">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = categoryIcons[category.icon] || Code2;
              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                >
                  <SpotlightCard className="skill-category-card">
                    <div className="skill-category-head">
                      <div className="skill-category-title-wrap">
                        <span className="skill-cat-icon">
                          <Icon size={18} />
                        </span>
                        <h3>{category.title}</h3>
                      </div>
                      <span className="skill-cat-count">{category.skills.length}</span>
                    </div>

                    <div className="skill-list">
                      {category.skills.map((skill) => (
                        <div key={skill.name} className="skill-chip">
                          <div className="skill-chip-top">
                            <span className="skill-icon-box">
                              <TechIcon iconKey={skill.iconKey} size={17} />
                            </span>
                            <span className="skill-name">{skill.name}</span>
                          </div>
                          <div className="skill-meta-bar">
                            <span
                              className="skill-indicator-dots"
                              aria-label={`${skill.tag} experience level`}
                            >
                              {[1, 2, 3].map((dot) => (
                                <span
                                  key={dot}
                                  className={`skill-dot ${dot <= skill.level ? 'filled' : ''}`}
                                />
                              ))}
                            </span>
                            <span className="skill-tier-label">{skill.tag}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <p className="skills-legend">
          Indicators reflect practical usage depth (Core / Hands-on / Project / Daily) — no
          arbitrary percentages.
        </p>
      </div>
    </section>
  );
}
