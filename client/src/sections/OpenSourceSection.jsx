import { useMemo, useState } from 'react';
import {
  ExternalLink,
  GitMerge,
  GitPullRequest,
  GitPullRequestClosed,
  Sparkles,
  Star,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useBackground } from '../context/BackgroundContext';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

const PR_STATUS_STYLES = {
  Merged: {
    badge: 'bg-accent-purple/15 text-accent-purple border-accent-purple/40',
    icon: GitMerge,
  },
  Open: {
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
    icon: GitPullRequest,
  },
  Closed: {
    badge: 'bg-rose-500/15 text-rose-400 border-rose-500/40',
    icon: GitPullRequestClosed,
  },
  Draft: {
    badge: 'bg-zinc-500/15 text-ink-secondary border-line',
    icon: GitPullRequest,
  },
};

const STATUS_FILTERS = ['All', 'Merged', 'Open', 'Draft', 'Closed'];

export const OpenSourceSection = () => {
  const { contributions, settings } = usePortfolio();
  const { setHoveredContributionStatus } = useBackground();
  const [statusFilter, setStatusFilter] = useState('All');

  if (settings?.features?.showOpenSource === false) {
    return null;
  }

  const curated = contributions?.curated || [];
  const github = contributions?.github || {};

  const combinedItems = useMemo(() => {
    const livePrs = Array.isArray(github.pullRequests) ? github.pullRequests : [];
    const merged = [...curated, ...livePrs];
    if (statusFilter === 'All') return merged;
    return merged.filter((item) => item.status === statusFilter);
  }, [curated, github.pullRequests, statusFilter]);

  return (
    <section id="open-source" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="04 // Open Source"
        title="Contributions & community engineering."
        subtitle="Pull requests, curated repository highlights, and backend-cached GitHub profile telemetry."
      />

      {/* Status Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                statusFilter === status
                  ? 'border-accent-purple/70 bg-accent-purple/10 text-ink'
                  : 'border-line bg-canvas-secondary/60 text-ink-secondary hover:text-ink'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-ink-muted">
          Showing {combinedItems.length} {combinedItems.length === 1 ? 'contribution' : 'contributions'}
        </span>
      </div>

      {/* Contribution Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {combinedItems.map((item, idx) => {
          const statusMeta = PR_STATUS_STYLES[item.status] || PR_STATUS_STYLES.Draft;
          const StatusIcon = statusMeta.icon;

          return (
            <div
              key={item._id || idx}
              onMouseEnter={() => setHoveredContributionStatus(item.status || null)}
              onMouseLeave={() => setHoveredContributionStatus(null)}
              className="h-full"
            >
              <Reveal
                delay={idx * 0.04}
                className="bento-card rounded-2xl p-5 flex flex-col justify-between gap-4 h-full"
              >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium ${statusMeta.badge}`}
                  >
                    <StatusIcon className="w-3.5 h-3.5" />
                    {item.status}
                  </span>
                  {item.language && (
                    <span className="px-2.5 py-0.5 rounded-md bg-canvas-secondary border border-line font-mono text-[11px] text-ink-secondary">
                      {item.language}
                    </span>
                  )}
                </div>

                <div>
                  <div className="font-mono text-xs text-ink-muted">
                    {item.repoOwner}/{item.repoName}
                    {item.prNumber ? ` #${item.prNumber}` : ''}
                  </div>
                  <h4 className="mt-1 font-display font-semibold text-base text-ink leading-snug">
                    {item.title}
                  </h4>
                </div>

                <p className="text-sm text-ink-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-line flex items-center justify-between text-xs">
                <div className="flex items-center gap-3 font-mono text-ink-muted">
                  {typeof item.stars === 'number' && item.stars > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400" />
                      {item.stars}
                    </span>
                  )}
                  {(item.additions > 0 || item.deletions > 0) && (
                    <span>
                      <span className="text-emerald-400">+{item.additions}</span>{' '}
                      <span className="text-rose-400">-{item.deletions}</span>
                    </span>
                  )}
                  {item.source === 'manual' && (
                    <span className="inline-flex items-center gap-1 text-[11px]">
                      <Sparkles className="w-3 h-3 text-accent-purple" />
                      Curated
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary hover:text-ink transition-colors"
                    >
                      Repo
                    </a>
                  )}
                  {item.prUrl && (
                    <a
                      href={item.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent-purple hover:underline underline-offset-4"
                    >
                      PR
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
            </div>
          );
        })}
      </div>

      {/* Live Repositories Strip (if GitHub sync returned repos) */}
      {Array.isArray(github.repositories) && github.repositories.length > 0 && (
        <div className="mt-10 space-y-4">
          <h3 className="font-display text-lg font-semibold text-ink">
            Recent Public Repositories
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {github.repositories.map((repo) => (
              <a
                key={repo.id}
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-card rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-accent-purple/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-ink truncate">
                      {repo.name}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                  </div>
                  <p className="mt-1.5 text-xs text-ink-secondary line-clamp-2">
                    {repo.description || 'Public GitHub repository.'}
                  </p>
                </div>
                <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
                  <span>{repo.language || 'Code'}</span>
                  <span>★ {repo.stars} · Forks {repo.forks}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
