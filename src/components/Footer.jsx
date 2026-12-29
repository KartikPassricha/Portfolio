import { Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

export function Footer({ onSocialClick }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <a href="#home" className="brand">
              <span className="brand__mark" aria-hidden="true">
                {PORTFOLIO.profile.monogram}
              </span>
              <span className="brand__name">{PORTFOLIO.profile.name}</span>
            </a>
            <p className="footer__tagline">{PORTFOLIO.profile.tagline}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {PORTFOLIO.navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="footer__link">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {year} {PORTFOLIO.profile.name}. Built with React &amp; Vite.
          </span>
          <div className="footer__socials">
            <button
              type="button"
              className="icon-btn"
              aria-label="GitHub profile"
              onClick={() => onSocialClick('github')}
            >
              <Github size={16} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="LinkedIn profile"
              onClick={() => onSocialClick('linkedin')}
            >
              <Linkedin size={16} />
            </button>
            <a
              href={`mailto:${PORTFOLIO.profile.email}`}
              className="icon-btn"
              aria-label="Email Kartik Passricha"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
