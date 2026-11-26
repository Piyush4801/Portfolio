import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  Server,
  Target,
  TrendingUp,
} from 'lucide-react';
import { publicApi } from '../services/api';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageLoadingSkeleton } from '../components/SkeletonLoader';

export const ProjectDetailPage = () => {
  const { slug } = useParams();
  const prefersReduced = useReducedMotion();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'auto' });

    publicApi
      .getProjectBySlug(slug)
      .then((data) => {
        if (active) setProject(data);
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Project not found.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  useDocumentMeta({
    title: project ? `${project.title} — Case Study` : 'Project Case Study',
    description: project?.shortDescription || 'Detailed engineering case study.',
  });

  if (loading) {
    return <PageLoadingSkeleton />;
  }

  if (error || !project) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 pt-28">
        <div className="bento-card rounded-2xl p-8 max-w-md text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-ink">Project Not Found</h1>
          <p className="text-sm text-ink-secondary">{error}</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-28 sm:pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10"
    >
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-ink transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to all projects
      </Link>

      {/* Header */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-3 py-1 rounded-full border border-accent-purple/40 bg-accent-purple/10 font-mono text-xs text-accent-purple">
            {project.category}
          </span>
          {project.status && (
            <span className="px-3 py-1 rounded-full border border-line bg-canvas-card font-mono text-xs text-ink-secondary">
              {project.status}
            </span>
          )}
          {project.year && (
            <span className="font-mono text-xs text-ink-muted">{project.year}</span>
          )}
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-3xl">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-line bg-canvas-card hover:border-accent-purple/60 text-sm font-medium text-ink transition-colors"
            >
              <Github className="w-4 h-4" />
              View Source Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-medium shadow-glow"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
          {project.apiUrl && (
            <a
              href={project.apiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-line bg-canvas-card hover:border-emerald-500/50 text-sm font-medium text-ink transition-colors"
            >
              <Server className="w-4 h-4 text-emerald-400" />
              Backend API
            </a>
          )}
        </div>
      </header>

      {/* Hero Preview */}
      <div className="rounded-2xl overflow-hidden border border-line bg-canvas-card shadow-card">
        <img
          src={project.thumbnailUrl || '/images/projects/project-pulse.svg'}
          alt={`${project.title} cover preview`}
          className="w-full aspect-[16/9] object-cover"
        />
      </div>

      {/* Overview & Tech Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bento-card rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-purple">
            <Layers className="w-4 h-4" />
            Project Overview
          </div>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed whitespace-pre-line">
            {project.overview}
          </p>
        </div>

        <div className="lg:col-span-4 bento-card rounded-2xl p-6 space-y-4">
          <div className="font-mono text-xs uppercase tracking-wider text-accent-purple">
            Technology Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {(project.techStack || []).map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-canvas-secondary border border-line font-mono text-xs text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Problem & Solution */}
      {(project.problemStatement || project.solution) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.problemStatement && (
            <div className="bento-card rounded-2xl p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-rose-400">
                <Target className="w-4 h-4" />
                Problem Statement
              </div>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
          )}

          {project.solution && (
            <div className="bento-card rounded-2xl p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
                <Lightbulb className="w-4 h-4" />
                Engineering Solution
              </div>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {project.solution}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Technical Architecture */}
      {project.architecture && (
        <div className="bento-card rounded-2xl p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-blue">
            <Cpu className="w-4 h-4" />
            Technical Architecture
          </div>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed whitespace-pre-line">
            {project.architecture}
          </p>
        </div>
      )}

      {/* Key Features, Challenges & Results */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {project.keyFeatures?.length > 0 && (
          <div className="bento-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-purple">
              <CheckCircle2 className="w-4 h-4" />
              Key Features
            </div>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              {project.keyFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-purple shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.challenges?.length > 0 && (
          <div className="bento-card rounded-2xl p-6 space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-amber-400">
              Engineering Challenges
            </div>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              {project.challenges.map((ch, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.results?.length > 0 && (
          <div className="bento-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
              <TrendingUp className="w-4 h-4" />
              Outcomes &amp; Results
            </div>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              {project.results.map((res, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Screenshots */}
      {project.screenshots?.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-ink">Screenshots</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.screenshots.map((shot, idx) => (
              <figure
                key={idx}
                className="bento-card rounded-2xl overflow-hidden"
              >
                <img
                  src={shot.url}
                  alt={shot.caption || `${project.title} screenshot ${idx + 1}`}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover"
                />
                {shot.caption && (
                  <figcaption className="p-3.5 text-xs font-mono text-ink-secondary border-t border-line">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}
    </motion.article>
  );
};
export default ProjectDetailPage;
