import { Code2, Database, GitBranch, Globe, Server, Terminal } from 'lucide-react';

const ICON_MAP = {
  html: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path d="M4 3l1.6 16.2L12 21l6.4-1.8L20 3H4z" stroke="#F97316" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8 8h8l-.4 3.5H8.5l.3 3.2 3.2.9 3.2-.9.3-2" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  css: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path d="M4 3l1.6 16.2L12 21l6.4-1.8L20 3H4z" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8 8h8l-.5 4H9m6.2 0l-.4 3.6-2.8.9-2.8-.9-.2-1.5" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="#FACC15" strokeWidth="1.8" />
      <path d="M10.5 11v5.2c0 1.2-.7 1.8-1.7 1.8-.8 0-1.3-.4-1.6-1M14.2 16.4c.5.7 1.2 1.1 2.2 1.1 1.2 0 1.9-.6 1.9-1.5 0-1-.7-1.4-2-1.8-1.2-.4-1.8-.9-1.8-1.8 0-.9.8-1.5 1.8-1.5.9 0 1.5.3 1.9.9" stroke="#FACC15" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  react: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <circle cx="12" cy="12" r="2" fill="#38BDF8" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#38BDF8" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#38BDF8" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#38BDF8" strokeWidth="1.5" transform="rotate(120 12 12)" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path
        d="M6.5 10.5C7.4 7.7 9.4 6.5 12 6.5c3.2 0 3.9 2.4 5.5 2.8 1.1.3 2-.1 2.9-1.2-.9 2.8-2.9 4-5.5 4-3.2 0-3.9-2.4-5.5-2.8-1.1-.3-2 .1-2.9 1.2zm-3 6C4.4 13.7 6.4 12.5 9 12.5c3.2 0 3.9 2.4 5.5 2.8 1.1.3 2-.1 2.9-1.2-.9 2.8-2.9 4-5.5 4-3.2 0-3.9-2.4-5.5-2.8-1.1-.3-2 .1-2.9 1.2z"
        stroke="#22D3EE"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path d="M12 2.8L20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8z" stroke="#22C55E" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9.5 14.5V9.5l5 5V9.5" stroke="#22C55E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  express: <Server className="w-5 h-5 text-zinc-300" />,
  api: <Globe className="w-5 h-5 text-accent-purple" />,
  mongodb: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path d="M12 3c3.4 3.5 5 6.8 5 10 0 3.3-2 6-5 7.5-3-1.5-5-4.2-5-7.5 0-3.2 1.6-6.5 5-10z" stroke="#10B981" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M12 10v11" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  sql: <Database className="w-5 h-5 text-sky-400" />,
  c: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path d="M12 2.8L20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8z" stroke="#60A5FA" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M14.8 9.6A4 4 0 1 0 14.8 14.4" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  cpp: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path d="M12 2.8L20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8z" stroke="#818CF8" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M11.8 9.7a3.2 3.2 0 1 0 0 4.6M14 12h3m-1.5-1.5v3" stroke="#818CF8" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path d="M12 4c-3 0-3.5 1.3-3.5 2.8V9h6.2v1H7.2C5.4 10 4 11.4 4 13.8c0 2.3 1.2 3.7 3 3.7h1.5v-2.2c0-1.6 1.3-2.9 3-2.9h4.5c1.3 0 2.3-1 2.3-2.3V6.8C18.3 5.2 16.8 4 12 4z" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 20c3 0 3.5-1.3 3.5-2.8V15H9.3v-1h7.5c1.8 0 3.2-1.4 3.2-3.8" stroke="#FACC15" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  java: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path d="M7 13h9a3 3 0 0 1 0 6H9a4 4 0 0 1-2-7.5V13z" stroke="#F87171" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M10 4c1 1.5-1 2.5 0 4M13.5 3.5c1 1.5-1 2.5 0 4M6 21h11" stroke="#F87171" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  git: <GitBranch className="w-5 h-5 text-orange-400" />,
  github: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path
        d="M9 19c-4.3 1.4-4.3-2.3-6-2.8m12 5.3v-3.5a3 3 0 0 0-.9-2.4c3-.3 6.1-1.5 6.1-6.6a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.5s-1.1-.4-3.7 1.4a12.8 12.8 0 0 0-6.8 0C5.6 1.5 4.5 1.9 4.5 1.9a4.8 4.8 0 0 0-.1 3.5A5.2 5.2 0 0 0 3 9c0 5.1 3.1 6.3 6.1 6.6a3 3 0 0 0-.9 2.4v3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  vscode: <Terminal className="w-5 h-5 text-sky-400" />,
  postman: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="#FB923C" strokeWidth="1.7" />
      <path d="M9 15l6-6m0 0h-4m4 0v4" stroke="#FB923C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
      <path d="M3 13.5h15.5c1.5 0 2.5-.8 3-2-.7-.4-1.6-.4-2.3 0-.2-1-.9-1.8-1.7-2.2-.6.7-.9 1.6-.7 2.5H3v1.7z" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M6 10.5V8h2.5v2.5M9.5 10.5V8H12v2.5M13 10.5V8h2.5v2.5M9.5 7.5V5H12v2.5M4 13.5c.6 3.2 3.4 5.5 7.2 5.5 4.4 0 7.7-2.4 9-5.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export const TechIcon = ({ iconKey = 'code', className = '' }) => {
  const key = String(iconKey).toLowerCase().trim();
  const icon = ICON_MAP[key] || <Code2 className="w-5 h-5 text-accent-purple" />;
  return <span className={`inline-flex items-center justify-center ${className}`}>{icon}</span>;
};
