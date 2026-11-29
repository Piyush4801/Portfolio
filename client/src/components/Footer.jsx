import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { useBackground } from '../context/BackgroundContext';

const QUICK_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Open Source', href: '/#open-source' },
  { label: 'Contact', href: '/#contact' },
];

export const Footer = () => {
  const { profile, settings } = usePortfolio();
  const { setHoveredSocial } = useBackground();
  const year = new Date().getFullYear();

  const social = settings?.socialLinks || {};
  const email = social.email || profile?.email || 'hello@example.com';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line bg-canvas-secondary/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white font-display font-bold text-xs">
                {profile?.initials || 'PS'}
              </span>
              <span className="font-display font-semibold text-ink">
                {profile?.fullName || 'Piyush Sarode'}
              </span>
            </div>
            <p className="text-sm text-ink-secondary max-w-md">
              {settings?.footerNote || 'Engineered with precision using the MERN stack.'}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-ink-secondary hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/admin"
              className="text-sm text-ink-muted hover:text-accent-purple transition-colors"
            >
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            {social.github && (
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                onMouseEnter={() => setHoveredSocial('github')}
                onMouseLeave={() => setHoveredSocial(null)}
                className="w-9 h-9 rounded-xl border border-line bg-canvas-card flex items-center justify-center text-ink-secondary hover:text-ink hover:border-accent-purple/60 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {social.linkedin && (
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                onMouseEnter={() => setHoveredSocial('linkedin')}
                onMouseLeave={() => setHoveredSocial(null)}
                className="w-9 h-9 rounded-xl border border-line bg-canvas-card flex items-center justify-center text-ink-secondary hover:text-ink hover:border-accent-purple/60 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            <a
              href={`mailto:${email}`}
              aria-label="Email"
              onMouseEnter={() => setHoveredSocial('email')}
              onMouseLeave={() => setHoveredSocial(null)}
              className="w-9 h-9 rounded-xl border border-line bg-canvas-card flex items-center justify-center text-ink-secondary hover:text-ink hover:border-accent-purple/60 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl border border-line bg-canvas-card text-xs font-medium text-ink-secondary hover:text-ink hover:border-accent-purple/60 transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
          <p>
            &copy; {year} {profile?.fullName || 'Piyush Sarode'}. All rights reserved.
          </p>
          <p className="font-mono">Built with React · Express · MongoDB · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
};
