import {
  Code,
  Cpu,
  Database,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

const CATEGORY_ICONS = {
  languages: Code,
  genai: Sparkles,
  ml: Cpu,
  dev: Layers,
  tools: Database,
};

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">Technical Stack</div>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-lead">
            Tools, frameworks, and core Computer Science foundations I work with — organized
            honestly without arbitrary proficiency bars.
          </p>
        </div>

        <div className="skills-grid">
          {PORTFOLIO.skillCategories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code;
            return (
              <article
                key={cat.id}
                className={`surface-card skill-card ${
                  cat.accent === 'secondary' ? 'skill-card--secondary' : ''
                } reveal reveal-delay-${(idx % 3) + 1}`}
              >
                <div className="skill-card__top">
                  <div className="skill-card__icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="skill-card__title">{cat.title}</h3>
                    <p className="skill-card__subtitle">{cat.subtitle}</p>
                  </div>
                </div>

                <ul className="skill-card__tags" aria-label={cat.title}>
                  {cat.items.map((skill) => (
                    <li key={skill} className="skill-pill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
