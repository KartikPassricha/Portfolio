import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useActiveSection } from './hooks/useActiveSection';
import { useScrollReveal } from './hooks/useScrollReveal';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { CustomCursor } from './components/CustomCursor';
import { Toast } from './components/Toast';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const sectionIds = useMemo(
    () => PORTFOLIO.navLinks.map((link) => link.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);
  useScrollReveal();

  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [scrollRatio, setScrollRatio] = useState(0);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(''), 4200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollRatio(max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const handleSocialClick = useCallback(
    (platform) => {
      const url = PORTFOLIO.socials[platform];
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
        return;
      }
      const label = platform === 'github' ? 'GitHub' : 'LinkedIn';
      showToast(
        `${label} URL is not configured yet — add it in src/data/portfolioData.js.`
      );
    },
    [showToast]
  );

  const handleRepoUnavailable = useCallback(
    (title) => {
      showToast(
        `Add the GitHub repository URL for ${title} in src/data/portfolioData.js.`
      );
    },
    [showToast]
  );

  const handleDownloadResume = useCallback(async () => {
    const { url, fileName, expectedLocation } = PORTFOLIO.resume;
    try {
      const res = await fetch(url, { method: 'HEAD' });
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (!res.ok || contentType.includes('text/html')) {
        showToast(
          `Resume PDF not found yet — place ${fileName} at ${expectedLocation}.`
        );
        return;
      }
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = fileName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      showToast(`Downloading ${fileName}...`);
    } catch {
      showToast(
        `Resume PDF could not be checked — place ${fileName} at ${expectedLocation}.`
      );
    }
  }, [showToast]);

  const handleCopyText = useCallback(
    async (text, successMsg) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
      } catch {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        helper.remove();
        showToast(successMsg);
      }
    },
    [showToast]
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollRatio})` }}
        aria-hidden="true"
      />

      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb ambient-orb--primary" />
        <div className="ambient-orb ambient-orb--secondary" />
      </div>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onDownloadResume={handleDownloadResume}
        onSocialClick={handleSocialClick}
      />

      <main id="main-content">
        <Hero
          theme={theme}
          reducedMotion={reducedMotion}
          onDownloadResume={handleDownloadResume}
          onSocialClick={handleSocialClick}
        />
        <About />
        <Skills />
        <Projects
          onSelectProject={setSelectedProject}
          onRepoUnavailable={handleRepoUnavailable}
        />
        <Experience />
        <Achievements />
        <Contact onCopyText={handleCopyText} onSocialClick={handleSocialClick} />
      </main>

      <Footer onSocialClick={handleSocialClick} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRepoUnavailable={handleRepoUnavailable}
      />

      <BackToTop />
      <CustomCursor reducedMotion={reducedMotion} />
      <Toast message={toastMessage} />
    </>
  );
}
