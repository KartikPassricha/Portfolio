import { ArrowUpRight, ExternalLink, Github, Plus } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

export function Projects({ onSelectProject, onRepoUnavailable }) {
  const featured = PORTFOLIO.projects.find((p) => p.featured);
  const secondary = PORTFOLIO.projects.filter((p) => !p.featured);

  const renderRepoButton = (project, sizeClass = 'btn--sm') =>
    project.githubUrl ? (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn--ghost ${sizeClass}`}
      >
        <Github size={14} />
        GitHub
      </a>
    ) : (
      <button
        type="button"
        className={`btn btn--ghost ${sizeClass}`}
        onClick={() => onRepoUnavailable(project.title)}
      >
        <Github size={14} />
        GitHub
      </button>
    );

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">Featured Work</div>
          <h2 className="section-title">Selected Projects</h2>
          <p className="section-lead">
            End-to-end systems combining Agentic AI, retrieval pipelines, machine learning, and
            full-stack software engineering.
          </p>
        </div>

        {featured && (
          <div className="projects-featured reveal">
            <article className="surface-card project-card project-card--featured">
              <div className="project-card__visual">
                <ProjectVisual type={featured.visualType} />
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span className="tag tag--accent">{featured.category}</span>
                  <span className="project-card__period">{featured.period}</span>
                </div>

                <div>
                  <h3 className="project-card__title">{featured.title}</h3>
                  <p className="project-card__subtitle">{featured.subtitle}</p>
                </div>

                <p className="project-card__desc">{featured.shortDescription}</p>

                <ul className="project-card__highlights">
                  {featured.highlights.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="project-card__tags">
                  {featured.techStack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => onSelectProject(featured)}
                  >
                    View Details
                    <ArrowUpRight size={15} />
                  </button>
                  {renderRepoButton(featured)}
                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--sm"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        )}

        <div className="projects-grid">
          {secondary.map((project, idx) => (
            <article
              key={project.id}
              className={`surface-card project-card reveal reveal-delay-${idx + 1}`}
            >
              <div className="project-card__visual">
                <ProjectVisual type={project.visualType} />
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span className="tag tag--violet">{project.category}</span>
                  <span className="project-card__period">{project.period}</span>
                </div>

                <div>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__subtitle">{project.subtitle}</p>
                </div>

                <p className="project-card__desc">{project.shortDescription}</p>

                <div className="project-card__tags">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => onSelectProject(project)}
                  >
                    View Details
                    <ArrowUpRight size={14} />
                  </button>
                  {renderRepoButton(project)}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost btn--sm"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}

          {PORTFOLIO.showFutureProjectSlot && (
            <div className="project-slot reveal">
              <div className="project-slot__left">
                <div className="project-slot__icon" aria-hidden="true">
                  <Plus size={18} />
                </div>
                <div>
                  <h3 className="project-slot__title">Ready for Upcoming Projects</h3>
                  <p className="project-slot__desc">
                    This grid scales automatically — append new project objects inside{' '}
                    <code>src/data/portfolioData.js</code>.
                  </p>
                </div>
              </div>
              <span className="tag">Extensible Slot</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
