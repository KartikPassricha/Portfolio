import { useEffect, useRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';

export function ProjectModal({ project, onClose, onRepoUnavailable }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const prevFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal__header">
          <div className="modal__header-content">
            <div className="modal__tags">
              <span className="tag tag--accent">{project.category}</span>
              <span className="tag">{project.period}</span>
              <span className="tag tag--success">{project.status}</span>
            </div>
            <h2 id="project-modal-title" className="modal__title">
              {project.title}
            </h2>
            <p className="modal__subtitle">{project.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn modal__close"
            aria-label="Close project details"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal__visual">
          <ProjectVisual type={project.visualType} />
        </div>

        <div className="modal__section">
          <h3 className="modal__section-title">Overview</h3>
          <p className="project-card__desc">{project.shortDescription}</p>
        </div>

        {project.architectureSteps?.length > 0 && (
          <div className="modal__section">
            <h3 className="modal__section-title">System Flow</h3>
            <div className="modal__pipeline">
              {project.architectureSteps.map((step, i) => (
                <div key={step.label} className="modal__step">
                  <div className="modal__step-index">0{i + 1}</div>
                  <div className="modal__step-label">{step.label}</div>
                  <div className="modal__step-detail">{step.detail}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="modal__section">
          <h3 className="modal__section-title">Key Engineering Highlights</h3>
          <ul className="modal__list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal__section">
          <h3 className="modal__section-title">Technology Stack</h3>
          <div className="project-card__tags">
            {project.techStack.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="modal__footer">
          <div className="modal__actions">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <Github size={15} />
                View Source
              </a>
            ) : (
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => onRepoUnavailable(project.title)}
              >
                <Github size={15} />
                GitHub Link Pending
              </button>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <ExternalLink size={15} />
                Live Demo
              </a>
            )}
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
