import { PORTFOLIO } from '../data/portfolioData';

export function Achievements() {
  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">Verified Highlights</div>
          <h2 className="section-title">Achievements &amp; Milestones</h2>
          <p className="section-lead">
            Verified technical benchmarks, certifications, and competitive milestones — no
            inflated metrics.
          </p>
        </div>

        <div className="achievements-grid">
          {PORTFOLIO.achievements.map((item, idx) => (
            <article
              key={item.id}
              className={`surface-card achievement-card reveal reveal-delay-${(idx % 3) + 1}`}
            >
              <div className="achievement-card__top">
                <div className="achievement-card__metric">{item.metric}</div>
                <span className="tag">{item.category}</span>
              </div>
              <h3 className="achievement-card__title">{item.title}</h3>
              <p className="achievement-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
