import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { DeveloperConsoleVisual } from '../components/DeveloperConsoleVisual';

const STATUS_DOT = {
  available: 'bg-emerald-400',
  open_to_opportunities: 'bg-sky-400',
  busy: 'bg-amber-400',
  unavailable: 'bg-zinc-500',
};

export const HeroSection = () => {
  const { profile, settings, projects, skills } = usePortfolio();
  const prefersReduced = useReducedMotion();

  const roles = profile?.roles?.length
    ? profile.roles
    : ['Full Stack Developer', 'Software Engineer', 'Open Source Contributor', 'Problem Solver'];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (roles.length <= 1) return undefined;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [roles.length]);

  const social = settings?.socialLinks || {};
  const email = social.email || profile?.email || 'hello@example.com';
  const statusDot = STATUS_DOT[profile?.availabilityStatus] || STATUS_DOT.available;

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Editorial Intro */}
        <div className="lg:col-span-7 min-w-0 space-y-6">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-line bg-canvas-card/80 text-xs font-medium text-ink">
              <span className={`w-2 h-2 rounded-full ${statusDot} animate-pulse`} />
              {profile?.availabilityText || 'Available for engineering opportunities'}
            </span>
            {profile?.location && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted">
                <MapPin className="w-3.5 h-3.5 text-accent-purple" />
                {profile.location}
              </span>
            )}
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="space-y-3"
          >
            <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-accent-purple">
              Hi, I&apos;m {profile?.fullName || 'Piyush Sarode'}
            </p>
            <h1 className="font-display text-[2.1rem] sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-ink leading-[1.1]">
              {profile?.headline || 'I build digital experiences that make a difference.'}
            </h1>
          </motion.div>

          {/* Animated Roles */}
          <div className="min-h-[2.25rem] flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted shrink-0">
              Role //
            </span>
            <div className="relative h-9 overflow-hidden flex items-center flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="font-display text-lg sm:text-xl font-semibold bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl"
          >
            {profile?.intro ||
              'Full-stack software engineer crafting reliable backend architectures, responsive React interfaces, and open-source developer tools.'}
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-medium shadow-glow hover:opacity-95 transition-opacity"
            >
              View My Work
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={profile?.resumeUrl || '/Piyush_Sarode_Resume.pdf'}
              download="Piyush_Sarode_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-line bg-canvas-card hover:border-accent-purple/60 text-sm font-medium text-ink transition-colors"
            >
              <Download className="w-4 h-4 text-accent-purple" />
              Download Resume
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              {social.github && (
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="w-10 h-10 rounded-xl border border-line bg-canvas-card flex items-center justify-center text-ink-secondary hover:text-ink hover:border-accent-purple/60 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {social.linkedin && (
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-10 h-10 rounded-xl border border-line bg-canvas-card flex items-center justify-center text-ink-secondary hover:text-ink hover:border-accent-purple/60 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              <a
                href={`mailto:${email}`}
                aria-label="Email Developer"
                className="w-10 h-10 rounded-xl border border-line bg-canvas-card flex items-center justify-center text-ink-secondary hover:text-ink hover:border-accent-purple/60 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Profile Card + Interactive Developer Visual */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="lg:col-span-5 min-w-0 space-y-4"
        >
          {/* Compact Profile Identity Strip */}
          <div className="bento-card rounded-2xl p-4 flex items-center gap-4">
            <img
              src={profile?.avatarUrl || '/images/piyush-sarode.jpg'}
              alt={`${profile?.fullName || 'Piyush Sarode'} profile`}
              className="w-16 h-16 rounded-2xl object-cover object-top border border-line bg-canvas-secondary shrink-0"
            />
            <div className="min-w-0">
              <div className="font-display font-semibold text-ink truncate">
                {profile?.fullName || 'Piyush Sarode'}
              </div>
              <div className="text-xs text-ink-secondary truncate">
                {profile?.tagline || 'Computer Science Student · Full Stack Developer'}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                <span className="px-2 py-0.5 rounded-md bg-canvas-secondary border border-line">
                  MERN Stack
                </span>
                <span className="px-2 py-0.5 rounded-md bg-canvas-secondary border border-line">
                  Open Source
                </span>
                <span className="px-2 py-0.5 rounded-md bg-canvas-secondary border border-line">
                  AI Projects
                </span>
              </div>
            </div>
          </div>

          <DeveloperConsoleVisual
            profile={profile}
            projectCount={projects.length}
            skillCount={skills.length}
          />
        </motion.div>
      </div>

      {/* Scroll-down Indicator */}
      <div className="mt-14 flex justify-center">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="inline-flex flex-col items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-ink transition-colors group"
        >
          <span>scroll</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-7 h-7 rounded-full border border-line flex items-center justify-center group-hover:border-accent-purple/60"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </a>
      </div>
    </section>
  );
};
