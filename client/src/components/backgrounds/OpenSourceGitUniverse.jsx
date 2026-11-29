import { GitBranch, GitCommit, GitMerge, GitPullRequest, FolderGit2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useBackground } from '../../context/BackgroundContext';

const STATUS_COLORS = {
  open: '#10B981',
  merged: '#8B5CF6',
  closed: '#EF4444',
  draft: '#71717A',
};

const HEATMAP_PATTERN = [
  1, 0, 2, 1, 3, 2, 0, 1, 2, 4, 3, 1,
  0, 2, 3, 1, 0, 2, 3, 4, 1, 2, 0, 1,
  1, 3, 2, 0, 2, 4, 2, 1, 3, 2, 1, 0,
  0, 1, 4, 2, 1, 3, 0, 2, 2, 3, 4, 2,
];

export const OpenSourceGitUniverse = ({ isActive }) => {
  const { isDark } = useTheme();
  const { performance, hoveredContributionStatus } = useBackground();
  const shouldAnimate = isActive && performance.shouldAnimate;

  const statusKey = hoveredContributionStatus ? String(hoveredContributionStatus).toLowerCase() : null;
  const activeStatusColor = statusKey ? STATUS_COLORS[statusKey] || '#8B5CF6' : null;

  const mainStroke = isDark ? '#3B82F6' : '#2563EB';
  const branchStroke = activeStatusColor || (isDark ? '#8B5CF6' : '#6D28D9');
  const successGreen = isDark ? '#10B981' : '#059669';

  const heatmapBg = (level) => {
    if (level === 0) return isDark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.04)';
    if (level === 1) return isDark ? 'rgba(16,185,129,0.14)' : 'rgba(5,150,105,0.12)';
    if (level === 2) return isDark ? 'rgba(16,185,129,0.28)' : 'rgba(5,150,105,0.22)';
    if (level === 3) return isDark ? 'rgba(139,92,246,0.30)' : 'rgba(109,40,217,0.22)';
    return isDark ? 'rgba(16,185,129,0.45)' : 'rgba(5,150,105,0.36)';
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Ambient Git Glow */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: activeStatusColor
            ? `radial-gradient(circle at 82% 35%, ${activeStatusColor}22, transparent 48%), radial-gradient(circle at 18% 70%, rgba(59,130,246,0.12), transparent 50%)`
            : isDark
              ? 'radial-gradient(circle at 80% 35%, rgba(16,185,129,0.10), transparent 45%), radial-gradient(circle at 20% 70%, rgba(139,92,246,0.11), transparent 48%)'
              : 'radial-gradient(circle at 80% 35%, rgba(5,150,105,0.07), transparent 45%), radial-gradient(circle at 20% 70%, rgba(109,40,217,0.07), transparent 48%)',
        }}
      />

      {/* Decorative Ambient Contribution Matrix (clearly decorative) */}
      <div className="hidden md:grid grid-cols-12 gap-1.5 absolute top-24 left-8 opacity-45">
        {HEATMAP_PATTERN.map((level, idx) => (
          <div
            key={idx}
            className="w-2.5 h-2.5 rounded-[3px] transition-colors duration-500"
            style={{ backgroundColor: heatmapBg(level) }}
          />
        ))}
      </div>

      {/* Sequenced Git Branch & Merge Graph */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <filter id="gitGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Main Branch Line */}
        <line
          x1="120"
          y1="740"
          x2="1320"
          y2="160"
          stroke={mainStroke}
          strokeWidth="2"
          strokeOpacity={isDark ? 0.32 : 0.25}
        />

        {/* Feature Branch & Merge Path */}
        <motion.path
          d="M 360 624 C 480 560, 520 380, 680 340 C 840 300, 930 345, 1080 276"
          fill="none"
          stroke={branchStroke}
          strokeWidth={activeStatusColor ? '3' : '2.2'}
          strokeOpacity={activeStatusColor ? 0.85 : 0.55}
          filter="url(#gitGlow)"
          initial={shouldAnimate ? { pathLength: 0.15, opacity: 0.4 } : false}
          animate={
            shouldAnimate
              ? { pathLength: [0.15, 1, 1], opacity: [0.4, 0.9, 0.55] }
              : { pathLength: 1, opacity: 0.55 }
          }
          transition={
            shouldAnimate
              ? { duration: 7, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.3 }
          }
        />

        {/* Green Success Pulse Traveling After Merge */}
        {shouldAnimate && (
          <motion.circle
            r="5.5"
            fill={activeStatusColor || successGreen}
            filter="url(#gitGlow)"
            animate={{
              cx: [360, 680, 1080, 1320],
              cy: [624, 340, 276, 160],
              opacity: [0, 0.95, 0.95, 0],
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* Commit Nodes along Main & Feature Branch */}
        {[
          { cx: 220, cy: 692, color: mainStroke },
          { cx: 360, cy: 624, color: mainStroke },
          { cx: 530, cy: 425, color: branchStroke },
          { cx: 680, cy: 340, color: branchStroke },
          { cx: 880, cy: 325, color: branchStroke },
          { cx: 1080, cy: 276, color: activeStatusColor || successGreen },
          { cx: 1240, cy: 198, color: mainStroke },
        ].map((node, i) => (
          <g key={i}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={activeStatusColor && i >= 2 && i <= 5 ? 9 : 6.5}
              fill={isDark ? '#09090B' : '#FFFFFF'}
              stroke={node.color}
              strokeWidth="2.4"
              filter="url(#gitGlow)"
            />
            <circle cx={node.cx} cy={node.cy} r="2.5" fill={node.color} />
          </g>
        ))}
      </svg>

      {/* Floating Git Collaboration Icons */}
      <div
        className={`hidden sm:flex items-center gap-1.5 absolute top-[24%] right-[11%] px-2.5 py-1.5 rounded-full border backdrop-blur-sm transition-all duration-300 ${
          isDark ? 'bg-[#0D0D14]/70 border-white/10 text-zinc-300' : 'bg-white/75 border-zinc-200 text-zinc-700'
        }`}
        style={{
          borderColor: activeStatusColor || undefined,
          boxShadow: activeStatusColor ? `0 0 22px ${activeStatusColor}55` : undefined,
          animation: shouldAnimate ? 'floatSlow 8s ease-in-out infinite' : 'none',
        }}
      >
        <GitPullRequest className="w-4 h-4" style={{ color: activeStatusColor || '#10B981' }} />
        {statusKey && (
          <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: activeStatusColor }}>
            {statusKey}
          </span>
        )}
      </div>

      <div
        className={`hidden md:flex items-center justify-center absolute bottom-[22%] right-[18%] p-2 rounded-full border ${
          isDark ? 'bg-[#0D0D14]/70 border-white/10 text-violet-400' : 'bg-white/75 border-zinc-200 text-violet-600'
        }`}
        style={{ animation: shouldAnimate ? 'floatSlow 9.5s ease-in-out 1s infinite' : 'none' }}
      >
        <GitMerge className="w-4 h-4" />
      </div>

      <div
        className={`hidden md:flex items-center justify-center absolute bottom-[28%] left-[10%] p-2 rounded-full border ${
          isDark ? 'bg-[#0D0D14]/70 border-white/10 text-sky-400' : 'bg-white/75 border-zinc-200 text-sky-600'
        }`}
        style={{ animation: shouldAnimate ? 'floatSlow 10.5s ease-in-out 0.6s infinite' : 'none' }}
      >
        <GitBranch className="w-4 h-4" />
      </div>

      <div
        className={`hidden lg:flex items-center justify-center absolute top-[46%] left-[7%] p-2 rounded-full border opacity-60 ${
          isDark ? 'bg-[#0D0D14]/70 border-white/10 text-emerald-400' : 'bg-white/75 border-zinc-200 text-emerald-600'
        }`}
        style={{ animation: shouldAnimate ? 'floatSlow 11.5s ease-in-out 1.4s infinite' : 'none' }}
      >
        <FolderGit2 className="w-4 h-4" />
      </div>

      <div
        className={`hidden lg:flex items-center justify-center absolute top-[18%] left-[44%] p-1.5 rounded-full border opacity-50 ${
          isDark ? 'bg-[#0D0D14]/70 border-white/10 text-indigo-400' : 'bg-white/75 border-zinc-200 text-indigo-600'
        }`}
        style={{ animation: shouldAnimate ? 'floatSlow 9s ease-in-out 2s infinite' : 'none' }}
      >
        <GitCommit className="w-3.5 h-3.5" />
      </div>
    </div>
  );
};
