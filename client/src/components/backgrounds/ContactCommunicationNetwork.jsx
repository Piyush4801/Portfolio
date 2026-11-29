import { Mail, MessageSquare, Radio, Send, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useBackground } from '../../context/BackgroundContext';

const SOCIAL_NODES = [
  { key: 'email', label: 'MAIL', x: 18, y: 28, color: '#22D3EE' },
  { key: 'github', label: 'GH', x: 82, y: 26, color: '#8B5CF6' },
  { key: 'linkedin', label: 'IN', x: 84, y: 72, color: '#3B82F6' },
  { key: 'twitter', label: 'X', x: 16, y: 74, color: '#6366F1' },
];

export const ContactCommunicationNetwork = ({ isActive }) => {
  const { isDark } = useTheme();
  const { performance, contactInteraction } = useBackground();
  const shouldAnimate = isActive && performance.shouldAnimate;

  const { isFocused, hoveredSocial, successPulseId } = contactInteraction;
  const cyan = isDark ? '#22D3EE' : '#0284C7';
  const purple = isDark ? '#8B5CF6' : '#6D28D9';
  const emerald = isDark ? '#10B981' : '#059669';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Ambient Spotlight Behind Contact Form (brightens gently on focus) */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: isFocused
            ? isDark
              ? 'radial-gradient(circle at 60% 52%, rgba(34,211,238,0.18), transparent 46%), radial-gradient(circle at 38% 48%, rgba(139,92,246,0.20), transparent 52%)'
              : 'radial-gradient(circle at 60% 52%, rgba(2,132,199,0.12), transparent 46%), radial-gradient(circle at 38% 48%, rgba(109,40,217,0.13), transparent 52%)'
            : isDark
              ? 'radial-gradient(circle at 52% 52%, rgba(34,211,238,0.10), transparent 48%), radial-gradient(circle at 42% 48%, rgba(139,92,246,0.12), transparent 54%)'
              : 'radial-gradient(circle at 52% 52%, rgba(2,132,199,0.06), transparent 48%), radial-gradient(circle at 42% 48%, rgba(109,40,217,0.07), transparent 54%)',
        }}
      />

      {/* Concentric Signal Rings & Connected Network */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        {[14, 24, 34, 44].map((radius, idx) => (
          <circle
            key={radius}
            cx="50"
            cy="52"
            r={radius}
            fill="none"
            stroke={idx % 2 === 0 ? cyan : purple}
            strokeWidth={isFocused ? '0.18' : '0.12'}
            strokeOpacity={isFocused ? 0.32 - idx * 0.05 : 0.2 - idx * 0.03}
            strokeDasharray={idx % 2 === 1 ? '1.2 1.2' : undefined}
            className="transition-all duration-500"
          />
        ))}

        {/* Expanding Signal Wave */}
        {shouldAnimate && (
          <motion.circle
            cx="50"
            cy="52"
            fill="none"
            stroke={cyan}
            strokeWidth="0.2"
            initial={{ r: 8, strokeOpacity: 0.45 }}
            animate={{ r: 46, strokeOpacity: 0 }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeOut' }}
          />
        )}

        {/* Success Submission Outward Signal Ripple */}
        {successPulseId > 0 && (
          <motion.circle
            key={successPulseId}
            cx="50"
            cy="52"
            fill="none"
            stroke={emerald}
            strokeWidth="0.45"
            initial={{ r: 6, strokeOpacity: 0.9 }}
            animate={{ r: 58, strokeOpacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
        )}

        {/* Network Connections to Social Nodes */}
        {SOCIAL_NODES.map((node) => {
          const isNodeActive = hoveredSocial === node.key;
          return (
            <line
              key={node.key}
              x1="50"
              y1="52"
              x2={node.x}
              y2={node.y}
              stroke={isNodeActive ? node.color : purple}
              strokeWidth={isNodeActive ? '0.28' : '0.12'}
              strokeOpacity={isNodeActive ? 0.7 : 0.18}
              strokeDasharray="0.9 0.9"
              className="transition-all duration-300"
            />
          );
        })}
      </svg>

      {/* Social Network Nodes */}
      {SOCIAL_NODES.map((node) => {
        const isNodeActive = hoveredSocial === node.key;
        return (
          <div
            key={node.key}
            className={`hidden sm:flex items-center justify-center absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border backdrop-blur-sm transition-all duration-300 ${
              isDark ? 'bg-[#0D0D14]/75 border-white/10' : 'bg-white/75 border-zinc-200 shadow-sm'
            } ${isNodeActive ? 'scale-125 opacity-95' : 'opacity-45'}`}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              borderColor: isNodeActive ? node.color : undefined,
              boxShadow: isNodeActive ? `0 0 26px ${node.color}66` : undefined,
            }}
          >
            <span className="font-mono text-[10px] font-semibold" style={{ color: node.color }}>
              {node.label}
            </span>
          </div>
        );
      })}

      {/* Floating Communication Symbols */}
      <div
        className={`hidden md:flex p-2 rounded-full border absolute top-[18%] left-[42%] opacity-45 ${
          isDark ? 'bg-[#0D0D14]/70 border-white/10 text-cyan-400' : 'bg-white/75 border-zinc-200 text-sky-600'
        }`}
        style={{ animation: shouldAnimate ? 'floatSlow 8.5s ease-in-out infinite' : 'none' }}
      >
        <Radio className="w-4 h-4" />
      </div>
      <div
        className={`hidden md:flex p-2 rounded-full border absolute bottom-[18%] right-[38%] opacity-45 ${
          isDark ? 'bg-[#0D0D14]/70 border-white/10 text-violet-400' : 'bg-white/75 border-zinc-200 text-violet-600'
        }`}
        style={{ animation: shouldAnimate ? 'floatSlow 9.5s ease-in-out 1s infinite' : 'none' }}
      >
        <Send className="w-4 h-4" />
      </div>
      <div
        className={`hidden lg:flex p-2 rounded-full border absolute top-[50%] left-[8%] opacity-35 ${
          isDark ? 'bg-[#0D0D14]/70 border-white/10 text-indigo-400' : 'bg-white/75 border-zinc-200 text-indigo-600'
        }`}
        style={{ animation: shouldAnimate ? 'floatSlow 10.5s ease-in-out 0.5s infinite' : 'none' }}
      >
        <Mail className="w-4 h-4" />
      </div>
      <div
        className={`hidden lg:flex p-2 rounded-full border absolute top-[48%] right-[8%] opacity-35 ${
          isDark ? 'bg-[#0D0D14]/70 border-white/10 text-cyan-400' : 'bg-white/75 border-zinc-200 text-sky-600'
        }`}
        style={{ animation: shouldAnimate ? 'floatSlow 11s ease-in-out 1.4s infinite' : 'none' }}
      >
        <MessageSquare className="w-4 h-4" />
      </div>
      <div
        className={`hidden lg:flex p-1.5 rounded-full border absolute bottom-[16%] left-[32%] opacity-35 ${
          isDark ? 'bg-[#0D0D14]/70 border-white/10 text-violet-400' : 'bg-white/75 border-zinc-200 text-violet-600'
        }`}
        style={{ animation: shouldAnimate ? 'floatSlow 9s ease-in-out 1.8s infinite' : 'none' }}
      >
        <Share2 className="w-3.5 h-3.5" />
      </div>
    </div>
  );
};
