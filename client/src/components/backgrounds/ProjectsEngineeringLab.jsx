import { useTheme } from '../../context/ThemeContext';
import { useBackground } from '../../context/BackgroundContext';

export const ProjectsEngineeringLab = ({ isActive }) => {
  const { isDark } = useTheme();
  const { performance, hoveredProjectCategory } = useBackground();
  const shouldAnimate = isActive && performance.shouldAnimate;

  const cat = hoveredProjectCategory;
  const isFrontend = cat === 'frontend' || cat === 'fullstack';
  const isBackend = cat === 'backend' || cat === 'fullstack';
  const isAI = cat === 'ai';
  const hasSpecific = Boolean(cat && cat !== 'neutral');

  const gridStroke = isDark ? 'rgba(139, 92, 246, 0.08)' : 'rgba(79, 70, 229, 0.08)';
  const cyan = isDark ? '#22D3EE' : '#0284C7';
  const purple = isDark ? '#8B5CF6' : '#6D28D9';
  const indigo = isDark ? '#6366F1' : '#4F46E5';
  const emerald = isDark ? '#10B981' : '#059669';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Blueprint Grid */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `linear-gradient(to right, ${gridStroke} 1px, transparent 1px), linear-gradient(to bottom, ${gridStroke} 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Ambient Lab Glow */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: isAI
            ? 'radial-gradient(circle at 75% 35%, rgba(139,92,246,0.18), transparent 50%)'
            : isBackend
              ? 'radial-gradient(circle at 78% 60%, rgba(16,185,129,0.14), transparent 50%)'
              : isFrontend
                ? 'radial-gradient(circle at 22% 35%, rgba(34,211,238,0.15), transparent 50%)'
                : isDark
                  ? 'radial-gradient(circle at 50% 45%, rgba(99,102,241,0.10), transparent 60%)'
                  : 'radial-gradient(circle at 50% 45%, rgba(79,70,229,0.06), transparent 60%)',
        }}
      />

      {/* Main Engineering Lab SVG Canvas */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        {/* Left: Wireframe Browser Window (illuminated on frontend / fullstack) */}
        <g
          transform="translate(55, 135)"
          opacity={hasSpecific ? (isFrontend ? 0.85 : 0.22) : 0.48}
          className="transition-opacity duration-500"
          style={{
            animation: shouldAnimate ? 'floatSlow 9s ease-in-out infinite' : 'none',
          }}
        >
          <rect
            x="0"
            y="0"
            width="280"
            height="185"
            rx="12"
            fill={isDark ? 'rgba(13,13,20,0.55)' : 'rgba(255,255,255,0.55)'}
            stroke={isFrontend ? cyan : indigo}
            strokeWidth={isFrontend ? '1.6' : '1'}
          />
          <line x1="0" y1="28" x2="280" y2="28" stroke={isFrontend ? cyan : indigo} strokeOpacity="0.45" />
          <circle cx="16" cy="14" r="3" fill={cyan} fillOpacity="0.6" />
          <circle cx="28" cy="14" r="3" fill={purple} fillOpacity="0.6" />
          <circle cx="40" cy="14" r="3" fill={emerald} fillOpacity="0.6" />
          {/* Wireframe UI layout */}
          <rect x="16" y="44" width="70" height="122" rx="6" stroke={cyan} strokeOpacity="0.35" fill="none" />
          <rect x="98" y="44" width="164" height="52" rx="6" stroke={cyan} strokeOpacity="0.45" fill="none" />
          <rect x="98" y="108" width="76" height="58" rx="6" stroke={purple} strokeOpacity="0.35" fill="none" />
          <rect x="186" y="108" width="76" height="58" rx="6" stroke={cyan} strokeOpacity="0.35" fill="none" />
        </g>

        {/* Right Top: Neural Network Diagram (illuminated on AI) */}
        <g
          transform="translate(1070, 120)"
          opacity={hasSpecific ? (isAI ? 0.9 : 0.22) : 0.45}
          className="transition-opacity duration-500"
          style={{
            animation: shouldAnimate ? 'floatSlow 10.5s ease-in-out 1.2s infinite' : 'none',
          }}
        >
          {/* Connections */}
          {[40, 100, 160].map((y1, i) =>
            [30, 80, 130, 175].map((y2, j) => (
              <line
                key={`n1-${i}-${j}`}
                x1="35"
                y1={y1}
                x2="155"
                y2={y2}
                stroke={isAI ? purple : indigo}
                strokeWidth={isAI ? '1.2' : '0.7'}
                strokeOpacity={isAI ? 0.55 : 0.25}
              />
            ))
          )}
          {[30, 80, 130, 175].map((y1, i) =>
            [65, 135].map((y2, j) => (
              <line
                key={`n2-${i}-${j}`}
                x1="155"
                y1={y1}
                x2="275"
                y2={y2}
                stroke={isAI ? cyan : purple}
                strokeWidth={isAI ? '1.2' : '0.7'}
                strokeOpacity={isAI ? 0.6 : 0.25}
              />
            ))
          )}
          {/* Nodes */}
          {[40, 100, 160].map((y, i) => (
            <circle key={`l1-${i}`} cx="35" cy={y} r="7" fill={isDark ? '#09090B' : '#FFFFFF'} stroke={cyan} strokeWidth="1.5" />
          ))}
          {[30, 80, 130, 175].map((y, i) => (
            <circle key={`l2-${i}`} cx="155" cy={y} r="7" fill={isDark ? '#09090B' : '#FFFFFF'} stroke={purple} strokeWidth="1.5" />
          ))}
          {[65, 135].map((y, i) => (
            <circle key={`l3-${i}`} cx="275" cy={y} r="8" fill={isDark ? '#09090B' : '#FFFFFF'} stroke={emerald} strokeWidth="1.6" />
          ))}
        </g>

        {/* Right Bottom: Server / API / Database Architecture (illuminated on backend / fullstack) */}
        <g
          transform="translate(1055, 565)"
          opacity={hasSpecific ? (isBackend ? 0.9 : 0.22) : 0.48}
          className="transition-opacity duration-500"
          style={{
            animation: shouldAnimate ? 'floatSlow 8.5s ease-in-out 0.6s infinite' : 'none',
          }}
        >
          {/* Architecture Boxes */}
          <rect x="0" y="35" width="90" height="54" rx="8" fill="none" stroke={cyan} strokeWidth="1.3" />
          <text x="45" y="66" textAnchor="middle" fill={cyan} fontSize="10" fontFamily="monospace">
            CLIENT
          </text>

          <line x1="90" y1="62" x2="132" y2="62" stroke={emerald} strokeWidth="1.4" strokeDasharray="4 4" />

          <rect x="132" y="25" width="102" height="74" rx="8" fill="none" stroke={emerald} strokeWidth="1.5" />
          <text x="183" y="58" textAnchor="middle" fill={emerald} fontSize="10" fontFamily="monospace">
            API / SVC
          </text>
          <text x="183" y="75" textAnchor="middle" fill={emerald} fontSize="8.5" fontFamily="monospace" opacity="0.75">
            REST · JWT
          </text>

          <line x1="234" y1="62" x2="270" y2="62" stroke={purple} strokeWidth="1.4" strokeDasharray="4 4" />

          {/* Database Cylinder */}
          <ellipse cx="308" cy="40" rx="34" ry="11" fill="none" stroke={purple} strokeWidth="1.4" />
          <path d="M274 40 v44 c0 6 15 11 34 11 s34 -5 34 -11 v-44" fill="none" stroke={purple} strokeWidth="1.4" />
          <text x="308" y="74" textAnchor="middle" fill={purple} fontSize="10" fontFamily="monospace">
            DB
          </text>
        </g>

        {/* Left Bottom: Isometric Geometric Cube Assembly */}
        <g
          transform="translate(115, 625)"
          opacity={hasSpecific ? 0.35 : 0.45}
          style={{
            animation: shouldAnimate ? 'floatSlow 11s ease-in-out 1.8s infinite' : 'none',
          }}
        >
          <polygon points="50,10 90,32 50,54 10,32" fill="none" stroke={purple} strokeWidth="1.2" />
          <polygon points="10,32 50,54 50,98 10,76" fill="none" stroke={indigo} strokeWidth="1.2" />
          <polygon points="90,32 50,54 50,98 90,76" fill="none" stroke={cyan} strokeWidth="1.2" />

          <polygon points="105,45 135,62 105,79 75,62" fill="none" stroke={emerald} strokeWidth="1" strokeOpacity="0.7" />
        </g>
      </svg>

      {/* Subtle Floating Code Fragments */}
      <div
        className={`hidden lg:block absolute top-[22%] right-[12%] font-mono text-[11px] opacity-30 ${
          isDark ? 'text-cyan-300' : 'text-indigo-700'
        }`}
        style={{
          animation: shouldAnimate ? 'floatSlow 10s ease-in-out infinite' : 'none',
        }}
      >
        {'POST /api/v1/predict -> 200 OK'}
      </div>
      <div
        className={`hidden lg:block absolute bottom-[18%] left-[8%] font-mono text-[11px] opacity-25 ${
          isDark ? 'text-violet-300' : 'text-violet-700'
        }`}
        style={{
          animation: shouldAnimate ? 'floatSlow 12s ease-in-out 1.5s infinite' : 'none',
        }}
      >
        {'const pipeline = compose(auth, cache, db);'}
      </div>
    </div>
  );
};
