import { useMemo } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useTheme } from '../../context/ThemeContext';
import { useBackground } from '../../context/BackgroundContext';
import { TechIcon } from '../TechIcon';

const CLUSTER_ANCHORS = {
  Frontend: { cx: 20, cy: 26, color: '#22D3EE', lightColor: '#0284C7' },
  Backend: { cx: 80, cy: 28, color: '#8B5CF6', lightColor: '#6D28D9' },
  Database: { cx: 78, cy: 74, color: '#10B981', lightColor: '#059669' },
  'Programming Languages': { cx: 22, cy: 74, color: '#6366F1', lightColor: '#4F46E5' },
  'Developer Tools': { cx: 50, cy: 18, color: '#3B82F6', lightColor: '#2563EB' },
};

const DEFAULT_ANCHOR = { cx: 50, cy: 50, color: '#8B5CF6', lightColor: '#6D28D9' };

export const SkillsConstellation = ({ isActive }) => {
  const { skills } = usePortfolio();
  const { isDark } = useTheme();
  const { performance, hoveredSkill, hoveredSkillCategory } = useBackground();
  const shouldAnimate = isActive && performance.shouldAnimate;

  const { nodes, edges } = useMemo(() => {
    if (!skills || skills.length === 0) return { nodes: [], edges: [] };

    const byCategory = skills.reduce((acc, skill) => {
      const cat = skill.category || 'Other';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill);
      return acc;
    }, {});

    const computedNodes = [];
    const computedEdges = [];

    Object.entries(byCategory).forEach(([category, items]) => {
      const anchor = CLUSTER_ANCHORS[category] || DEFAULT_ANCHOR;
      const count = items.length;
      const radiusX = count > 4 ? 12 : 9.5;
      const radiusY = count > 4 ? 13 : 10.5;

      const clusterNodes = items.map((skill, idx) => {
        const angle = (idx / Math.max(count, 1)) * Math.PI * 2 - Math.PI / 2;
        const ringOffset = idx % 2 === 0 ? 1 : 0.72;
        const x = Math.max(7, Math.min(93, anchor.cx + Math.cos(angle) * radiusX * ringOffset));
        const y = Math.max(10, Math.min(90, anchor.cy + Math.sin(angle) * radiusY * ringOffset));

        return {
          id: skill._id || `${category}-${skill.name}`,
          name: skill.name,
          icon: skill.iconKey || skill.icon || skill.name,
          category,
          x,
          y,
          color: isDark ? anchor.color : anchor.lightColor,
          floatDelay: `${(idx % 6) * 0.65}s`,
          floatDuration: `${7 + (idx % 4) * 1.4}s`,
        };
      });

      clusterNodes.forEach((node, idx) => {
        const next = clusterNodes[(idx + 1) % clusterNodes.length];
        if (next && next.id !== node.id) {
          computedEdges.push({
            id: `${node.id}->${next.id}`,
            x1: node.x,
            y1: node.y,
            x2: next.x,
            y2: next.y,
            category,
            nodeA: node.name,
            nodeB: next.name,
            color: node.color,
          });
        }
      });

      computedNodes.push(...clusterNodes);
    });

    // Subtle cross-cluster bridge connections between the first node of each cluster
    const clusterHeads = Object.keys(byCategory)
      .map((cat) => computedNodes.find((n) => n.category === cat))
      .filter(Boolean);

    for (let i = 0; i < clusterHeads.length; i++) {
      const a = clusterHeads[i];
      const b = clusterHeads[(i + 1) % clusterHeads.length];
      if (a && b && a.id !== b.id) {
        computedEdges.push({
          id: `bridge-${a.id}-${b.id}`,
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
          category: 'bridge',
          catA: a.category,
          catB: b.category,
          nodeA: a.name,
          nodeB: b.name,
          color: isDark ? '#6366F1' : '#4F46E5',
          isBridge: true,
        });
      }
    }

    return { nodes: computedNodes, edges: computedEdges };
  }, [skills, isDark]);

  const hasHover = Boolean(hoveredSkill || (hoveredSkillCategory && hoveredSkillCategory !== 'All'));

  const isNodeHighlighted = (node) => {
    if (hoveredSkill) {
      return node.name === hoveredSkill || node.id === hoveredSkill;
    }
    if (hoveredSkillCategory && hoveredSkillCategory !== 'All') {
      return node.category === hoveredSkillCategory;
    }
    return false;
  };

  const isEdgeHighlighted = (edge) => {
    if (hoveredSkill) {
      return edge.nodeA === hoveredSkill || edge.nodeB === hoveredSkill;
    }
    if (hoveredSkillCategory && hoveredSkillCategory !== 'All') {
      return (
        edge.category === hoveredSkillCategory ||
        edge.catA === hoveredSkillCategory ||
        edge.catB === hoveredSkillCategory
      );
    }
    return false;
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Ambient constellation radial glow */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 25% 30%, rgba(34,211,238,0.09), transparent 45%), radial-gradient(circle at 78% 70%, rgba(139,92,246,0.11), transparent 48%)'
            : 'radial-gradient(circle at 25% 30%, rgba(2,132,199,0.07), transparent 45%), radial-gradient(circle at 78% 70%, rgba(109,40,217,0.08), transparent 48%)',
        }}
      />

      {/* Constellation SVG edges */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        {edges.map((edge) => {
          const highlighted = isEdgeHighlighted(edge);
          const opacity = hasHover
            ? highlighted
              ? isDark ? 0.65 : 0.55
              : 0.06
            : edge.isBridge
              ? isDark ? 0.14 : 0.12
              : isDark ? 0.24 : 0.2;

          return (
            <line
              key={edge.id}
              x1={edge.x1}
              y1={edge.y1}
              x2={edge.x2}
              y2={edge.y2}
              stroke={edge.color}
              strokeWidth={highlighted ? 0.26 : edge.isBridge ? 0.1 : 0.15}
              strokeDasharray={edge.isBridge ? '0.8 0.8' : undefined}
              strokeOpacity={opacity}
              className="transition-all duration-300"
            />
          );
        })}
      </svg>

      {/* Constellation Technology Nodes */}
      {nodes.map((node) => {
        const highlighted = isNodeHighlighted(node);
        const opacityClass = hasHover
          ? highlighted
            ? 'opacity-95 scale-110'
            : 'opacity-20 scale-95'
          : 'opacity-55';

        return (
          <div
            key={node.id}
            className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${opacityClass}`}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
            }}
          >
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border backdrop-blur-sm transition-all duration-300 ${
                isDark
                  ? 'bg-[#0D0D14]/75 border-white/10'
                  : 'bg-white/75 border-zinc-200/90 shadow-sm'
              }`}
              style={{
                boxShadow: highlighted ? `0 0 24px ${node.color}55` : undefined,
                borderColor: highlighted ? node.color : undefined,
                animation: shouldAnimate
                  ? `floatSlow ${node.floatDuration} ease-in-out ${node.floatDelay} infinite`
                  : 'none',
              }}
            >
              <TechIcon iconKey={node.icon} className="w-4 h-4 shrink-0" />
              <span
                className={`hidden sm:inline text-[10px] font-mono tracking-tight ${
                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                {node.name}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
