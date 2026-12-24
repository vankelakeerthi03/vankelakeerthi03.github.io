import { SKILL_CATEGORIES } from '../data/portfolioData'
import { TechIcon } from './TechIcons'
import './Skills.css'

function SkillCard({ skill, index }) {
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height
    e.currentTarget.style.setProperty('--mx', `${x}px`)
    e.currentTarget.style.setProperty('--my', `${y}px`)
    e.currentTarget.style.setProperty('--rx', `${(0.5 - py) * 9}deg`)
    e.currentTarget.style.setProperty('--ry', `${(px - 0.5) * 9}deg`)
  }

  const handlePointerLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <article
      className={`skill-card skill-card--${skill.hoverVariant} reveal`}
      style={{
        '--skill-accent': skill.accent,
        '--skill-secondary': skill.secondary,
        '--reveal-delay': `${index * 80}ms`,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      tabIndex={0}
      aria-label={`${skill.name} — ${skill.tag}`}
    >
      {/* Animated rotating conic-gradient border layer */}
      <span className="skill-card__border" aria-hidden="true" />

      <div className="skill-card__surface">
        {/* Cursor-following spotlight inside the glass card */}
        <span className="skill-card__spotlight" aria-hidden="true" />

        {/* Moving diagonal light reflection sweep */}
        <span className="skill-card__sheen" aria-hidden="true" />

        <div className="skill-card__top">
          <div className="skill-card__icon-wrap">
            <span className="skill-card__icon-aura" aria-hidden="true" />
            <TechIcon id={skill.id} size={38} className="skill-card__icon" />
          </div>

          <span className={`skill-card__badge ${skill.level ? 'skill-card__badge--level' : ''}`}>
            {skill.level ? skill.level : skill.tag}
          </span>
        </div>

        <div className="skill-card__body">
          <h4 className="skill-card__name">{skill.name}</h4>
          <p className="skill-card__note">{skill.note}</p>
        </div>

        <div className="skill-card__bar" aria-hidden="true">
          <span className="skill-card__bar-fill" />
        </div>
      </div>
    </article>
  )
}

export function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Technical Arsenal</span>
          <h2 className="section-title">
            MY <span className="gradient-text">SKILLS</span>
          </h2>
          <p className="section-subtitle">
            Core languages, frontend tools, and backend frameworks I use to build web applications.
          </p>
        </div>

        <div className="skills__categories">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.id} className="skills__category">
              <div className="skills__category-head reveal">
                <span className="skills__category-num">{category.eyebrow}</span>
                <h3 className="skills__category-title">{category.label}</h3>
                <span className="skills__category-line" aria-hidden="true" />
              </div>

              <div
                className={`skills__grid ${
                  category.skills.length === 2 ? 'skills__grid--two' : 'skills__grid--three'
                }`}
              >
                {category.skills.map((skill, idx) => (
                  <SkillCard key={skill.id} skill={skill} index={idx} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
