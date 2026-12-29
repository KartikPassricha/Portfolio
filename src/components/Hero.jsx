import { useEffect, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { NeuralCanvas } from './NeuralCanvas';

function useTypewriter(roles, reducedMotion) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(roles[0] || '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setText(roles[0] || '');
      return undefined;
    }

    const current = roles[roleIndex] || '';
    let timeout;

    if (!deleting && text === current) {
      timeout = window.setTimeout(() => setDeleting(true), 1750);
    } else if (deleting && text === '') {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextLen = deleting ? text.length - 1 : text.length + 1;
      timeout = window.setTimeout(
        () => setText(current.slice(0, nextLen)),
        deleting ? 34 : 62
      );
    }

    return () => window.clearTimeout(timeout);
  }, [text, deleting, roleIndex, roles, reducedMotion]);

  return text;
}

export function Hero({ theme, reducedMotion, onDownloadResume, onSocialClick }) {
  const activeRole = useTypewriter(PORTFOLIO.profile.roles, reducedMotion);

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{PORTFOLIO.profile.availability}</span>
          </div>

          <h1 className="hero__title">{PORTFOLIO.profile.headline}</h1>

          <div className="hero__role-line" aria-live="polite">
            <span className="hero__role-prefix" aria-hidden="true">
              &gt;
            </span>
            <span className="hero__role-text">{activeRole}</span>
            {!reducedMotion && <span className="hero__caret" aria-hidden="true" />}
          </div>

          <p className="hero__description">{PORTFOLIO.profile.heroSummary}</p>

          <div className="hero__ctas">
            <a href="#projects" className="btn btn--primary">
              Explore My Work
              <ArrowRight size={16} />
            </a>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onDownloadResume}
            >
              <Download size={16} />
              Download Resume
            </button>
          </div>

          <div className="hero__socials" aria-label="Social links">
            <button
              type="button"
              className="hero__social-link"
              onClick={() => onSocialClick('github')}
            >
              <Github size={15} />
              GitHub
            </button>
            <button
              type="button"
              className="hero__social-link"
              onClick={() => onSocialClick('linkedin')}
            >
              <Linkedin size={15} />
              LinkedIn
            </button>
            <a
              href={`mailto:${PORTFOLIO.profile.email}`}
              className="hero__social-link"
            >
              <Mail size={15} />
              Email
            </a>
          </div>

          <div className="hero__stats" aria-label="Verified highlights">
            {PORTFOLIO.heroStats.map((stat) => (
              <div key={stat.label}>
                <div className="hero__stat-value">{stat.value}</div>
                <div className="hero__stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <NeuralCanvas theme={theme} reducedMotion={reducedMotion} />
      </div>
    </section>
  );
}
