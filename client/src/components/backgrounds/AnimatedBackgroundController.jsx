import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useBackground } from '../../context/BackgroundContext';
import { useTheme } from '../../context/ThemeContext';
import { SceneTransition } from './SceneTransition';
import { HomeUniverse } from './HomeUniverse';
import { AboutJourney } from './AboutJourney';
import { SkillsConstellation } from './SkillsConstellation';
import { ProjectsEngineeringLab } from './ProjectsEngineeringLab';
import { OpenSourceGitUniverse } from './OpenSourceGitUniverse';
import { ContactCommunicationNetwork } from './ContactCommunicationNetwork';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'open-source', 'contact'];

export const AnimatedBackgroundController = () => {
  const { pathname, hash } = useLocation();
  const { activeSection, setActiveSection, setAboutProgress, performance } = useBackground();
  const { isDark } = useTheme();
  const activeRef = useRef(activeSection);
  activeRef.current = activeSection;

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('home');
      return undefined;
    }

    const getElements = () =>
      SECTION_IDS.map((id) => ({ id, el: document.getElementById(id) })).filter((item) => item.el);

    const ratiosRef = new Map();

    const pickActiveSection = () => {
      const elements = getElements();
      if (elements.length === 0) return;

      if (window.scrollY < 100) {
        if (activeRef.current !== 'home') setActiveSection('home');
        return;
      }

      const viewportCenter = window.innerHeight * 0.45;
      let bestId = activeRef.current;
      let bestScore = -Infinity;

      elements.forEach(({ id, el }) => {
        const rect = el.getBoundingClientRect();
        const visibleTop = Math.max(0, rect.top);
        const visibleBottom = Math.min(window.innerHeight, rect.bottom);
        const visiblePx = Math.max(0, visibleBottom - visibleTop);
        const viewportRatio = visiblePx / Math.max(window.innerHeight, 1);

        const elCenter = rect.top + rect.height / 2;
        const distPenalty = Math.abs(elCenter - viewportCenter) / Math.max(window.innerHeight, 1);
        const ioRatio = ratiosRef.get(id) ?? 0;

        const score = viewportRatio * 1.4 + ioRatio * 0.6 - distPenalty * 0.35;
        // Hysteresis: slight bonus for currently active section to prevent rapid flicker
        const adjustedScore = id === activeRef.current ? score + 0.12 : score;

        if (adjustedScore > bestScore && visiblePx > 40) {
          bestScore = adjustedScore;
          bestId = id;
        }
      });

      if (bestId && bestId !== activeRef.current) {
        setActiveSection(bestId);
      }

      // Compute About section scroll progress (0..1)
      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        const total = rect.height + window.innerHeight * 0.6;
        const passed = window.innerHeight * 0.75 - rect.top;
        const progress = Math.max(0, Math.min(1, passed / Math.max(total, 1)));
        setAboutProgress(progress);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratiosRef.set(entry.target.id, entry.intersectionRatio);
        });
        pickActiveSection();
      },
      {
        threshold: [0, 0.15, 0.3, 0.5, 0.75, 1],
        rootMargin: '-10% 0px -15% 0px',
      }
    );

    const observeAll = () => {
      const elements = getElements();
      elements.forEach(({ el }) => observer.observe(el));
      pickActiveSection();
    };

    observeAll();

    // Re-check if sections mount asynchronously after portfolio data loads
    const mutationObserver = new MutationObserver(() => {
      observeAll();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    let rafId = null;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        pickActiveSection();
      });
    };

    const onHashChange = () => {
      const targetId = window.location.hash.replace('#', '');
      if (SECTION_IDS.includes(targetId)) {
        setActiveSection(targetId);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    window.addEventListener('hashchange', onHashChange);

    if (hash) {
      const initialId = hash.replace('#', '');
      if (SECTION_IDS.includes(initialId)) {
        setActiveSection(initialId);
      }
    }

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('hashchange', onHashChange);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname, hash, setActiveSection, setAboutProgress]);

  const isHomePage = pathname === '/';

  const renderActiveScene = () => {
    switch (activeSection) {
      case 'about':
        return <AboutJourney isActive />;
      case 'skills':
        return <SkillsConstellation isActive />;
      case 'projects':
        return <ProjectsEngineeringLab isActive />;
      case 'open-source':
        return <OpenSourceGitUniverse isActive />;
      case 'contact':
        return <ContactCommunicationNetwork isActive />;
      case 'home':
      default:
        return <HomeUniverse isActive />;
    }
  };

  return (
    <div
      aria-hidden="true"
      data-active-section={activeSection}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle base grid texture preserved across all sections */}
      <div className="absolute inset-0 bg-grid-pattern opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_85%)]" />

      {isHomePage && (
        <SceneTransition
          sceneKey={activeSection}
          reducedMotion={performance.prefersReducedMotion}
        >
          {renderActiveScene()}
        </SceneTransition>
      )}

      {/* Readability Scrim */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 50%, rgba(9,9,11,0.12) 0%, rgba(9,9,11,0.34) 100%)'
            : 'radial-gradient(circle at 50% 50%, rgba(250,250,251,0.14) 0%, rgba(250,250,251,0.32) 100%)',
        }}
      />
    </div>
  );
};
