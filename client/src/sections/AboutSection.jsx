import { Compass, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export const AboutSection = () => {
  const { profile, settings } = usePortfolio();
  const about = profile?.about || {};

  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="01 // About Me"
        title="Engineering with clarity, craft, and purpose."
        subtitle="A concise look into my background, engineering mindset, and current focus areas."
      />

      {profile?.isPlaceholderNotice && settings?.features?.showPlaceholderBanner !== false && (
        <Reveal className="mb-8">
          <div className="rounded-xl border border-accent-purple/30 bg-accent-purple/5 px-4 py-3 text-xs sm:text-sm text-ink-secondary flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-ink font-medium">Editable Placeholder Content:</strong>{' '}
              Personal bio, stats, and sample entries can be customized anytime from the{' '}
              <a href="/admin" className="text-accent-purple underline underline-offset-4">
                /admin dashboard
              </a>
              .
            </span>
          </div>
        </Reveal>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Editorial Bio & Journey */}
        <Reveal className="lg:col-span-8 bento-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <img
              src={profile?.avatarUrl || '/images/piyush-sarode.jpg'}
              alt={`${profile?.fullName || 'Piyush Sarode'} portrait`}
              loading="lazy"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover object-top border border-line bg-canvas-secondary shrink-0"
            />
            <div className="space-y-3">
              <h3 className="font-display text-xl font-semibold text-ink">
                Personal Introduction
              </h3>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {about.summary ||
                  'Full-stack software engineer focused on building fast, reliable, and user-centric web systems.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-line">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-purple">
                <Compass className="w-3.5 h-3.5" />
                Development Journey
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {about.journey ||
                  'Started by automating workflows in C and Python before specializing in full-stack JavaScript architectures.'}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-purple">
                <GraduationCap className="w-3.5 h-3.5" />
                Education &amp; Objectives
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed whitespace-pre-line">
                {about.educationSummary}
              </p>
              {about.careerObjectives && (
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {about.careerObjectives}
                </p>
              )}
            </div>
          </div>
        </Reveal>

        {/* Interests & Current Activities */}
        <Reveal delay={0.08} className="lg:col-span-4 bento-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-purple">
              <Sparkles className="w-3.5 h-3.5" />
              Current Activities
            </div>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              {(about.currentActivities || []).map((activity, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-purple shrink-0" />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 pt-4 border-t border-line">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-ink-muted">
              <Layers className="w-3.5 h-3.5 text-accent-blue" />
              Professional Interests
            </div>
            <div className="flex flex-wrap gap-2">
              {(about.interests || []).map((interest) => (
                <span
                  key={interest}
                  className="px-2.5 py-1 rounded-lg border border-line bg-canvas-secondary text-xs font-medium text-ink-secondary"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
