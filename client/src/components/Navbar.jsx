import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useBackground } from '../context/BackgroundContext';
import { usePortfolio } from '../context/PortfolioContext';
import { useActiveSection } from '../hooks/useActiveSection';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { animationsEnabled, toggleAnimations } = useBackground();
  const { profile } = usePortfolio();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomePage = location.pathname === '/';
  const activeSection = useActiveSection(
    NAV_ITEMS.map((item) => item.id),
    isHomePage
  );

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    if (!isHomePage) {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const initials = profile?.initials || 'PS';
  const resumeUrl = profile?.resumeUrl || '/Piyush_Sarode_Resume.pdf';

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none max-w-[100vw]">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto max-w-6xl mx-auto rounded-2xl border border-line glass-surface shadow-card px-3 sm:px-4 py-2.5 flex items-center justify-between gap-3"
      >
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => isHomePage && handleNavClick('home')}
          className="relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple rounded-xl"
        >
          <span
            aria-hidden="true"
            className="piyush-glow-ring pointer-events-none absolute -inset-1 rounded-xl blur-[10px] opacity-85 group-hover:opacity-100 transition-opacity"
          />
          <span className="relative inline-flex items-center justify-center px-4 py-1.5 rounded-xl bg-[#0D0D10] border border-white/10 font-display font-bold text-xs sm:text-sm tracking-[0.22em] uppercase text-white">
            PIYUSH
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = isHomePage && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-canvas-elevated border border-line -z-10"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium border border-line bg-canvas-secondary hover:border-accent-purple/60 text-ink transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-accent-purple" />
            Resume
          </a>

          <button
            type="button"
            onClick={toggleAnimations}
            aria-label={animationsEnabled ? 'Pause background animations' : 'Enable background animations'}
            title={animationsEnabled ? 'Background animations: On' : 'Background animations: Off'}
            aria-pressed={animationsEnabled}
            className={`w-9 h-9 rounded-xl border bg-canvas-secondary hover:border-accent-purple/60 flex items-center justify-center transition-colors ${
              animationsEnabled
                ? 'border-accent-purple/40 text-accent-purple'
                : 'border-line text-ink-muted hover:text-ink'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${animationsEnabled ? '' : 'opacity-45'}`} />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-xl border border-line bg-canvas-secondary hover:border-accent-purple/60 flex items-center justify-center text-ink-secondary hover:text-ink transition-colors"
          >
            <motion.span
              key={isDark ? 'dark' : 'light'}
              initial={{ rotate: -20, opacity: 0, scale: 0.85 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden w-9 h-9 rounded-xl border border-line bg-canvas-secondary flex items-center justify-center text-ink"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl border border-line glass-surface shadow-card p-3 space-y-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isHomePage && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-canvas-elevated text-ink border border-line'
                      : 'text-ink-secondary hover:text-ink hover:bg-canvas-secondary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-2 border-t border-line flex items-center justify-between gap-2">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-accent-purple to-accent-blue text-white"
              >
                <FileText className="w-4 h-4" />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
