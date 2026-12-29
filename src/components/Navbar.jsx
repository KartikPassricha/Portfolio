import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onDownloadResume,
  onSocialClick,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleNavClick = () => setDrawerOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#home" className="brand" aria-label="Kartik Passricha — Home">
            <span className="brand__mark" aria-hidden="true">
              {PORTFOLIO.profile.monogram}
            </span>
            <span className="brand__name">{PORTFOLIO.profile.name}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {PORTFOLIO.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-links__link ${activeSection === link.id ? 'is-active' : ''}`}
                aria-current={activeSection === link.id ? 'location' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn nav-actions__social"
              aria-label="GitHub profile"
              onClick={() => onSocialClick('github')}
            >
              <Github size={17} />
            </button>
            <button
              type="button"
              className="icon-btn nav-actions__social"
              aria-label="LinkedIn profile"
              onClick={() => onSocialClick('linkedin')}
            >
              <Linkedin size={17} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--sm nav-actions__resume"
              onClick={onDownloadResume}
            >
              <Download size={14} />
              Resume
            </button>
            <button
              type="button"
              className="icon-btn nav-mobile-toggle"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${drawerOpen ? 'is-open' : ''}`}
        aria-hidden={!drawerOpen}
      >
        <div
          className="mobile-drawer__backdrop"
          onClick={() => setDrawerOpen(false)}
        />
        <aside className="mobile-drawer__panel" aria-label="Mobile navigation">
          <div className="mobile-drawer__header">
            <span className="brand">
              <span className="brand__mark">{PORTFOLIO.profile.monogram}</span>
              <span className="brand__name">{PORTFOLIO.profile.name}</span>
            </span>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <nav className="mobile-drawer__links" aria-label="Mobile sections">
            {PORTFOLIO.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={handleNavClick}
                className={`mobile-drawer__link ${activeSection === link.id ? 'is-active' : ''}`}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={15} />
              </a>
            ))}
          </nav>

          <div className="mobile-drawer__footer">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setDrawerOpen(false);
                onDownloadResume();
              }}
            >
              <Download size={16} />
              Download Resume
            </button>
            <div className="mobile-drawer__socials">
              <button
                type="button"
                className="icon-btn"
                aria-label="GitHub profile"
                onClick={() => {
                  setDrawerOpen(false);
                  onSocialClick('github');
                }}
              >
                <Github size={17} />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label="LinkedIn profile"
                onClick={() => {
                  setDrawerOpen(false);
                  onSocialClick('linkedin');
                }}
              >
                <Linkedin size={17} />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                onClick={onToggleTheme}
              >
                {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
