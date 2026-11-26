import { motion, useReducedMotion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageLoadingSkeleton } from '../components/SkeletonLoader';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { OpenSourceSection } from '../sections/OpenSourceSection';
import { ContactSection } from '../sections/ContactSection';

export const HomePage = () => {
  const { settings, profile, loading, error, refreshPortfolio } = usePortfolio();
  const prefersReduced = useReducedMotion();

  useDocumentMeta({
    title: settings?.siteTitle || 'Portfolio',
    description:
      settings?.siteDescription ||
      'Personal developer portfolio showcasing full-stack architecture, open-source contributions, and engineering case studies.',
  });

  if (loading) {
    return <PageLoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 pt-24">
        <div className="bento-card rounded-2xl p-8 max-w-md text-center space-y-4">
          <h1 className="font-display text-xl font-bold text-ink">
            Unable to connect to portfolio API
          </h1>
          <p className="text-sm text-ink-secondary">{error}</p>
          <button
            type="button"
            onClick={refreshPortfolio}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-medium"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <OpenSourceSection />
      <ContactSection />
    </motion.div>
  );
};
export default HomePage;
