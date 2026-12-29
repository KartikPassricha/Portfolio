import { Award, Briefcase, ExternalLink } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">Journey &amp; Credentials</div>
          <h2 className="section-title">Experience &amp; Continuous Learning</h2>
          <p className="section-lead">
            Independent AI/ML engineering, community outreach, foundational coursework, and
            verified industry &amp; NPTEL certifications.
          </p>
        </div>

        <div className="experience__layout">
          <div>
            <h3 className="sub-heading reveal">
              <Briefcase size={18} aria-hidden="true" />
              <span>Learning &amp; Engineering Journey</span>
            </h3>

            <div className="timeline">
              {PORTFOLIO.experienceTimeline.map((item, idx) => (
                <article
                  key={item.id}
                  className={`surface-card timeline-item reveal reveal-delay-${(idx % 3) + 1}`}
                >
                  <div className="timeline-item__top">
                    <span className="tag tag--accent">{item.type}</span>
                    <span className="timeline-item__period">
                      {item.period} · {item.location}
                    </span>
                  </div>
                  <h4 className="timeline-item__title">{item.title}</h4>
                  <div className="timeline-item__org">{item.organization}</div>
                  <p className="timeline-item__desc">{item.description}</p>
                  <div className="project-card__tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="experience__certs">
            <h3 className="sub-heading reveal">
              <Award size={18} aria-hidden="true" />
              <span>Certifications (Oracle &amp; NPTEL)</span>
            </h3>

            <div className="certs-stack">
              {PORTFOLIO.certifications.map((cert, idx) => (
                <article
                  key={cert.id}
                  className={`surface-card cert-card reveal reveal-delay-${(idx % 3) + 1}`}
                >
                  <div className="cert-card__top">
                    <span
                      className={`tag ${
                        cert.issuer === 'Oracle' ? 'tag--violet' : 'tag--accent'
                      }`}
                    >
                      {cert.category}
                    </span>
                    <span className="tag tag--success">{cert.badge}</span>
                  </div>

                  <h4 className="cert-card__title">{cert.title}</h4>

                  <div className="cert-card__footer">
                    <span>
                      {cert.institution} · {cert.year}
                    </span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-card__verify"
                      >
                        Verify
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
              <div className="certs-note reveal">
                Additional NPTEL or cloud credentials can be appended inside{' '}
                <code>src/data/portfolioData.js</code>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
