import { BrainCircuit, Code2, GraduationCap, Layers } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

const HIGHLIGHT_ICONS = {
  'ai-ml': BrainCircuit,
  'intelligent-systems': Layers,
  'software-dev': Code2,
};

export function About() {
  const { heading, paragraphs, education, highlights } = PORTFOLIO.about;

  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">About</div>
          <h2 className="section-title">{heading}</h2>
          <p className="section-lead">
            Bridging AI/ML curiosity with disciplined Computer Science fundamentals.
          </p>
        </div>

        <div className="about__grid">
          <div className="about__bio reveal">
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <article className="edu-card reveal reveal-delay-1" aria-label="Education">
            <div className="edu-card__header">
              <div className="edu-card__icon" aria-hidden="true">
                <GraduationCap size={20} />
              </div>
              <span className="tag tag--accent">Education</span>
            </div>

            <h3 className="edu-card__degree">{education.degree}</h3>
            <p className="edu-card__school">
              {education.institution} · {education.location}
            </p>

            <div className="edu-card__meta">
              <div>
                <div className="edu-card__meta-label">Expected Graduation</div>
                <div className="edu-card__meta-value">{education.period}</div>
              </div>
              <div>
                <div className="edu-card__meta-label">Current CGPA</div>
                <div className="edu-card__meta-value">{education.cgpa}</div>
              </div>
              <div>
                <div className="edu-card__meta-label">Primary Focus</div>
                <div className="edu-card__meta-value">AI/ML &amp; Agentic AI</div>
              </div>
              <div>
                <div className="edu-card__meta-label">Base Location</div>
                <div className="edu-card__meta-value">{PORTFOLIO.profile.location}</div>
              </div>
            </div>
          </article>
        </div>

        <div className="highlights-grid">
          {highlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[item.id] || BrainCircuit;
            return (
              <article
                key={item.id}
                className={`surface-card highlight-card reveal reveal-delay-${idx + 1}`}
              >
                <div className="highlight-card__icon" aria-hidden="true">
                  <Icon size={20} />
                </div>
                <h3 className="highlight-card__title">{item.title}</h3>
                <p className="highlight-card__desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
