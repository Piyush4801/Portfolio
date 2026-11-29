import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { useBackground } from '../context/BackgroundContext';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { TechIcon } from '../components/TechIcon';

const CATEGORIES = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Programming Languages',
  'Developer Tools',
];

export const SkillsSection = () => {
  const { skills } = usePortfolio();
  const { setHoveredSkill, setHoveredSkillCategory } = useBackground();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const groupedSkills = useMemo(() => {
    const categoriesToShow =
      selectedCategory === 'All'
        ? CATEGORIES.filter((c) => c !== 'All')
        : [selectedCategory];

    return categoriesToShow
      .map((category) => ({
        category,
        items: skills.filter((s) => s.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [skills, selectedCategory]);

  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="02 // Technical Skills"
        title="Tools, languages, and systems I build with."
        subtitle="An organized overview of my core engineering stack across frontend, backend, data, and developer workflows."
      />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              onMouseEnter={() => setHoveredSkillCategory(category)}
              onMouseLeave={() => setHoveredSkillCategory(null)}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
                active
                  ? 'border-accent-purple/70 text-ink bg-canvas-card shadow-card'
                  : 'border-line bg-canvas-secondary/60 text-ink-secondary hover:text-ink hover:border-line'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skills-filter-glow"
                  className="absolute inset-0 rounded-xl bg-accent-purple/10 -z-10"
                />
              )}
              {category}
            </button>
          );
        })}
      </div>

      {/* Categorized Bento Grid */}
      <div className="space-y-8">
        {groupedSkills.map((group) => (
          <Reveal key={group.category} className="space-y-4">
            <div
              onMouseEnter={() => setHoveredSkillCategory(group.category)}
              onMouseLeave={() => setHoveredSkillCategory(null)}
              className="flex items-center justify-between border-b border-line pb-2.5"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {group.category}
              </h3>
              <span className="font-mono text-xs text-ink-muted">
                {group.items.length} {group.items.length === 1 ? 'technology' : 'technologies'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
              {group.items.map((skill) => (
                <motion.div
                  key={skill._id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="bento-card rounded-2xl p-4 flex flex-col gap-3 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-canvas-secondary border border-line flex items-center justify-center group-hover:border-accent-purple/50 transition-colors">
                      <TechIcon iconKey={skill.iconKey} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {skill.category.split(' ')[0]}
                    </span>
                  </div>
                  <div>
                    <div className="font-display font-semibold text-sm text-ink">
                      {skill.name}
                    </div>
                    {skill.description && (
                      <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
                        {skill.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
