import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Server, Star } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useBackground } from '../context/BackgroundContext';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

const CATEGORIES = ['All', 'Full Stack', 'Frontend', 'Backend', 'AI/ML', 'Open Source'];

export const ProjectsSection = () => {
  const { projects } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="03 // Featured Projects"
        title="Selected engineering work & case studies."
        subtitle="Each project includes architectural notes, problem statements, and implementation details stored in MongoDB."
      />

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
                active
                  ? 'border-accent-purple/70 bg-accent-purple/10 text-ink'
                  : 'border-line bg-canvas-secondary/60 text-ink-secondary hover:text-ink'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Asymmetric Bento Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bento-card rounded-2xl p-10 text-center text-ink-secondary">
          No projects found in the &ldquo;{activeCategory}&rdquo; category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {filteredProjects.map((project, index) => {
            const spanClass =
              filteredProjects.length === 3
                ? 'lg:col-span-2'
                : index < 2
                ? 'lg:col-span-3'
                : filteredProjects.length - 2 === 3
                ? 'lg:col-span-2'
                : 'lg:col-span-3';

            const allImages = [
              project.thumbnailUrl,
              ...(project.screenshots || []).map((s) => s.url),
            ].filter((url, idx, arr) => Boolean(url) && arr.indexOf(url) === idx);

            return (
              <ProjectCard
                key={project._id}
                project={project}
                index={index}
                spanClass={spanClass}
                images={allImages}
              />
            );
          })}
        </div>
      )}
    </section>
  );
};

const mapProjectToLabCategory = (project) => {
  const cat = (project?.category || '').toLowerCase();
  if (cat.includes('ai') || cat.includes('ml')) return 'ai';
  if (cat.includes('full')) return 'fullstack';
  if (cat.includes('front')) return 'frontend';
  if (cat.includes('back')) return 'backend';
  return 'neutral';
};

const ProjectCard = ({ project, index, spanClass, images }) => {
  const { setHoveredProjectCategory } = useBackground();
  const [imgIdx, setImgIdx] = useState(0);
  const currentImg = images[imgIdx] || '/images/projects/project-pulse.svg';

  return (
    <Reveal delay={index * 0.04} className={spanClass}>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        onMouseEnter={() => setHoveredProjectCategory(mapProjectToLabCategory(project))}
        onMouseLeave={() => setHoveredProjectCategory(null)}
        className="bento-card rounded-2xl overflow-hidden h-full flex flex-col group"
      >
        {/* Preview Image */}
        <div className="relative aspect-[16/9] overflow-hidden bg-canvas-secondary border-b border-line">
          <Link to={`/projects/${project.slug}`} className="block w-full h-full">
            <img
              src={currentImg}
              alt={`${project.title} preview`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>
          <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
            <span className="px-2.5 py-1 rounded-lg glass-surface border border-line font-mono text-[11px] text-ink">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-purple/20 border border-accent-purple/40 font-mono text-[11px] text-accent-purple">
                <Star className="w-3 h-3 fill-current" />
                Featured
              </span>
            )}
          </div>
          {images.length > 1 && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full glass-surface border border-line">
              {images.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  aria-label={`View screenshot ${idx + 1} for ${project.title}`}
                  onClick={() => setImgIdx(idx)}
                  className={`h-2 rounded-full transition-all ${
                    imgIdx === idx
                      ? 'w-5 bg-accent-purple'
                      : 'w-2 bg-ink-muted hover:bg-ink-secondary'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6 flex-1 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <Link to={`/projects/${project.slug}`}>
                <h3 className="font-display text-xl font-bold text-ink group-hover:text-accent-purple transition-colors">
                  {project.title}
                </h3>
              </Link>
              {project.year && (
                <span className="font-mono text-xs text-ink-muted shrink-0">
                  {project.year}
                </span>
              )}
            </div>

            <p className="text-sm text-ink-secondary leading-relaxed">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {(project.techStack || []).slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-canvas-secondary border border-line font-mono text-[11px] text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-canvas-secondary text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  Code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-accent-purple/40 bg-accent-purple/10 text-xs font-medium text-ink hover:border-accent-purple transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-accent-purple" />
                  Live
                </a>
              )}
              {project.apiUrl && (
                <a
                  href={project.apiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} backend API`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-canvas-secondary text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
                >
                  <Server className="w-3.5 h-3.5 text-emerald-400" />
                  API
                </a>
              )}
            </div>

            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-accent-purple hover:underline underline-offset-4"
            >
              Project Details
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
};
