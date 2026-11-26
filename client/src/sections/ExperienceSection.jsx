import { useMemo, useState } from 'react';
import { Award, Briefcase, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

const TABS = ['All', 'Work & Internships', 'Education', 'Hackathons & Honors', 'Certifications'];

export const ExperienceSection = () => {
  const { experience, education, certifications } = usePortfolio();
  const [activeTab, setActiveTab] = useState('All');

  const timelineItems = useMemo(() => {
    const expItems = (experience || []).map((item) => ({
      id: item._id,
      kind: item.type,
      categoryGroup:
        item.type === 'Hackathon' || item.type === 'Achievement'
          ? 'Hackathons & Honors'
          : 'Work & Internships',
      title: item.role,
      organization: item.organization,
      period: item.periodLabel,
      location: item.location,
      description: item.description,
      bullets: item.highlights || [],
      tags: item.technologies || [],
      link: item.link,
      icon: item.type === 'Hackathon' || item.type === 'Achievement' ? Trophy : Briefcase,
    }));

    const eduItems = (education || []).map((item) => ({
      id: item._id,
      kind: 'Education',
      categoryGroup: 'Education',
      title: `${item.degree}${item.fieldOfStudy ? ` — ${item.fieldOfStudy}` : ''}`,
      organization: item.institution,
      period: item.periodLabel,
      location: item.location || item.grade,
      description: item.description,
      bullets: item.achievements || [],
      tags: item.coursework || [],
      link: '',
      icon: GraduationCap,
    }));

    const certItems = (certifications || []).map((item) => ({
      id: item._id,
      kind: 'Certification',
      categoryGroup: 'Certifications',
      title: item.title,
      organization: item.issuer,
      period: item.issueDate,
      location: item.credentialId ? `ID: ${item.credentialId}` : '',
      description: item.description,
      bullets: [],
      tags: item.skills || [],
      link: item.credentialUrl,
      icon: Award,
    }));

    const all = [...expItems, ...eduItems, ...certItems];
    if (activeTab === 'All') return all;
    return all.filter((entry) => entry.categoryGroup === activeTab);
  }, [experience, education, certifications, activeTab]);

  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="05 // Experience & Education"
        title="Timeline of roles, learning, and milestones."
        subtitle="Every experience, degree, hackathon, and certification entry is editable from the admin dashboard."
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
              activeTab === tab
                ? 'border-accent-purple/70 bg-accent-purple/10 text-ink'
                : 'border-line bg-canvas-secondary/60 text-ink-secondary hover:text-ink'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-line">
        {timelineItems.map((entry, idx) => {
          const Icon = entry.icon;
          return (
            <Reveal key={entry.id || idx} delay={idx * 0.04} className="relative">
              {/* Timeline Node */}
              <span className="absolute -left-6 sm:-left-8 top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-canvas-card border border-line flex items-center justify-center shadow-card">
                <Icon className="w-3.5 h-3.5 text-accent-purple" />
              </span>

              <div className="bento-card rounded-2xl p-5 sm:p-6 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-accent-purple/10 border border-accent-purple/30 font-mono text-[11px] text-accent-purple">
                        {entry.kind}
                      </span>
                      <span className="font-mono text-xs text-ink-muted">
                        {entry.period}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-ink">
                      {entry.title}
                    </h3>
                    <p className="text-sm font-medium text-ink-secondary">
                      {entry.organization}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </p>
                  </div>

                  {entry.link && (
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-purple hover:underline shrink-0"
                    >
                      Verify Credential
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {entry.description && (
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {entry.description}
                  </p>
                )}

                {entry.bullets.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-ink-secondary">
                    {entry.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="mt-2 w-1 h-1 rounded-full bg-accent-blue shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {entry.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-canvas-secondary border border-line font-mono text-[11px] text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};
