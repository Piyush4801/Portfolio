import { useTheme } from '../../context/ThemeContext';
import { useBackground } from '../../context/BackgroundContext';

const MILESTONES = [
  { id: 'intro', label: '01 · Introduction', cx: 140, cy: 170, threshold: 0.05 },
  { id: 'journey', label: '02 · C / C++ → MERN', cx: 360, cy: 290, threshold: 0.25 },
  { id: 'education', label: '03 · B.E. CS (Data Science)', cx: 640, cy: 210, threshold: 0.45 },
  { id: 'activities', label: '04 · Active Building', cx: 900, cy: 360, threshold: 0.65 },
  { id: 'interests', label: '05 · AI & Open Source', cx: 1120, cy: 520, threshold: 0.82 },
];

export const AboutJourney = () => {
  const { isDark } = useTheme();
  const { aboutProgress, performance } = useBackground();

  const progress = Math.max(0.15, Math.min(1, aboutProgress));
  const pathLength = 1350;
  const strokeDashoffset = pathLength * (1 - progress);

  const baseStroke = isDark ? 'rgba(139, 92, 246, 0.14)' : 'rgba(99, 102, 241, 0.16)';
  const activeStroke = isDark ? 'url(#journeyGradDark)' : 'url(#journeyGradLight)';

  return (
    <div className="absolute inset-0">
      {/* Soft top-left & bottom-right growth aura */}
      <div
        className={`absolute top-12 left-[6%] w-[360px] h-[360px] rounded-full blur-[130px] ${
          isDark ? 'bg-accent-purple/12' : 'bg-purple-300/20'
        }`}
      />
      <div
        className={`absolute bottom-12 right-[6%] w-[400px] h-[360px] rounded-full blur-[140px] ${
          isDark ? 'bg-emerald-500/10' : 'bg-teal-300/20'
        }`}
      />

      {/* Flowing Journey Path */}
      <svg
        viewBox="0 0 1280 720"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-90"
        fill="none"
      >
        <defs>
          <linearGradient id="journeyGradDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="50%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id="journeyGradLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#4F46E5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Base path */}
        <path
          d="M 40 120 C 180 120, 220 310, 360 290 C 500 270, 520 180, 640 210 C 780 245, 790 380, 900 360 C 1020 338, 1040 500, 1220 560"
          stroke={baseStroke}
          strokeWidth="2"
          strokeDasharray="6 6"
        />

        {/* Scroll-linked animated active path */}
        <path
          d="M 40 120 C 180 120, 220 310, 360 290 C 500 270, 520 180, 640 210 C 780 245, 790 380, 900 360 C 1020 338, 1040 500, 1220 560"
          stroke={activeStroke}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={pathLength}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: 'stroke-dashoffset 220ms ease-out' }}
        />

        {/* Connected Milestone Nodes */}
        {MILESTONES.map((node) => {
          const isActive = progress >= node.threshold;
          return (
            <g key={node.id} transform={`translate(${node.cx} ${node.cy})`}>
              {isActive && performance.shouldAnimate && (
                <circle
                  r="18"
                  fill={isDark ? '#8B5CF6' : '#6366F1'}
                  fillOpacity="0.14"
                  className="animate-ping"
                  style={{ animationDuration: '3.2s' }}
                />
              )}
              <circle
                r="8"
                fill={isDark ? '#18181B' : '#FFFFFF'}
                stroke={
                  isActive
                    ? isDark
                      ? '#22D3EE'
                      : '#4F46E5'
                    : isDark
                    ? '#27272A'
                    : '#D4D4D8'
                }
                strokeWidth="2"
              />
              <circle
                r="3"
                fill={
                  isActive
                    ? isDark
                      ? '#10B981'
                      : '#059669'
                    : isDark
                    ? '#52525B'
                    : '#A1A1AA'
                }
              />
              <text
                x="14"
                y="4"
                fill={
                  isActive
                    ? isDark
                      ? 'rgba(250, 250, 250, 0.45)'
                      : 'rgba(24, 24, 27, 0.45)'
                    : isDark
                    ? 'rgba(161, 161, 170, 0.2)'
                    : 'rgba(82, 82, 91, 0.22)'
                }
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
              >
                {node.label}
              </text>
            </g>
          );
        })}

        {/* Floating Subtle Journey Glyphs (away from central text) */}
        <g opacity={isDark ? '0.24' : '0.28'} stroke={isDark ? '#A78BFA' : '#6366F1'} strokeWidth="1.5">
          {/* Graduation cap */}
          <g transform="translate(85 520)">
            <path d="M2 10l12-6 12 6-12 6-12-6z" />
            <path d="M6 12v6c0 2.5 3.6 4.5 8 4.5s8-2 8-4.5v-6" />
          </g>
          {/* Code brackets */}
          <g transform="translate(1135 120)">
            <path d="M10 4L3 12l7 8M18 4l7 8-7 8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Growth spark */}
          <g transform="translate(1060 620)">
            <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" strokeLinecap="round" opacity="0.7" />
          </g>
        </g>
      </svg>
    </div>
  );
};
