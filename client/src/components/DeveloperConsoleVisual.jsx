import { Terminal } from 'lucide-react';

export const DeveloperConsoleVisual = ({ profile }) => {
  return (
    <div className="relative rounded-2xl border border-line bg-canvas-card/90 shadow-card overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-purple/60 to-transparent" />

      {/* Window Chrome */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-line bg-canvas-secondary/70">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600/70" />
        </div>
        <span className="font-mono text-[11px] text-ink-muted">
          workspace://{profile?.initials?.toLowerCase() || 'ps'}-portfolio
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          ready
        </span>
      </div>

      {/* Active File Header */}
      <div className="flex items-center px-3 pt-2 border-b border-line bg-canvas-secondary/40">
        <div className="relative flex items-center gap-1.5 px-2.5 py-2 text-xs font-mono text-ink">
          <Terminal className="w-3.5 h-3.5 text-accent-purple shrink-0" />
          stack.js
          <span className="absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-accent-purple to-accent-blue" />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-[13px] leading-relaxed">
        <pre className="text-ink-secondary overflow-x-auto whitespace-pre-wrap break-words sm:whitespace-pre">
          <code>
            <span className="text-accent-purple">export const</span>{' '}
            <span className="text-ink">developer</span> = {'{\n'}
            {'  '}name: <span className="text-emerald-400">"{profile?.fullName || 'Piyush Sarode'}"</span>,{'\n'}
            {'  '}role: <span className="text-emerald-400">"Full Stack Developer"</span>,{'\n'}
            {'  '}education: <span className="text-emerald-400">"BE Computer Science (Data Science)"</span>,{'\n'}
            {'  '}focus: [<span className="text-sky-400">"React"</span>,{' '}
            <span className="text-sky-400">"Node.js"</span>,{' '}
            <span className="text-sky-400">"MongoDB"</span>,{' '}
            <span className="text-sky-400">"JavaScript"</span>],{'\n'}
            {'  '}languages: [<span className="text-amber-300">"C++"</span>,{' '}
            <span className="text-amber-300">"JavaScript"</span>,{' '}
            <span className="text-amber-300">"Python"</span>],{'\n'}
            {'  '}systems: [<span className="text-sky-400">"REST APIs"</span>,{' '}
            <span className="text-sky-400">"Git"</span>,{' '}
            <span className="text-sky-400">"GitHub"</span>],{'\n'}
            {'  '}interests: [<span className="text-accent-purple">"Open Source"</span>,{' '}
            <span className="text-accent-purple">"AI"</span>,{' '}
            <span className="text-accent-purple">"Web Development"</span>],{'\n'}
            {'  '}projects: [<span className="text-emerald-400">"CivicEye AI"</span>,{' '}
            <span className="text-emerald-400">"MERN Applications"</span>]{'\n}'}
          </code>
        </pre>
      </div>
    </div>
  );
};
