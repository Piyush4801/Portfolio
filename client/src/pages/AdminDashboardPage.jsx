import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Cpu,
  ExternalLink,
  FolderGit2,
  GitPullRequest,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Moon,
  Settings as SettingsIcon,
  Sun,
  User,
  X,
} from 'lucide-react';
import { adminApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { usePortfolio } from '../context/PortfolioContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { AdminCrudManager } from '../components/admin/AdminCrudManager';
import { AdminProfileEditor } from '../components/admin/AdminProfileEditor';
import { AdminMessagesPanel } from '../components/admin/AdminMessagesPanel';
import { AdminSettingsPanel } from '../components/admin/AdminSettingsPanel';

const NAV_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'contributions', label: 'Open Source', icon: GitPullRequest },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'profile', label: 'Profile & Resume', icon: User },
  { id: 'messages', label: 'Inbox', icon: Mail },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

const PROJECT_FIELDS = [
  { name: 'title', label: 'Project Title', required: true },
  { name: 'slug', label: 'URL Slug', required: true, placeholder: 'my-project-slug' },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    required: true,
    defaultValue: 'Full Stack',
    options: ['Full Stack', 'Frontend', 'Backend', 'AI/ML', 'Open Source'],
  },
  {
    name: 'status',
    label: 'Status',
    type: 'select',
    defaultValue: 'Completed',
    options: ['Completed', 'In Progress', 'Archived'],
  },
  { name: 'year', label: 'Year', defaultValue: '2026' },
  { name: 'order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'featured', label: 'Mark as Featured Project', type: 'boolean', defaultValue: false },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 2, required: true },
  { name: 'overview', label: 'Full Overview', type: 'textarea', rows: 3, required: true },
  { name: 'problemStatement', label: 'Problem Statement', type: 'textarea', rows: 2 },
  { name: 'solution', label: 'Solution', type: 'textarea', rows: 2 },
  { name: 'architecture', label: 'Technical Architecture', type: 'textarea', rows: 2 },
  { name: 'techStack', label: 'Tech Stack (comma-separated)', type: 'array', fullWidth: true },
  { name: 'keyFeatures', label: 'Key Features (one per line)', type: 'lines', rows: 3 },
  { name: 'challenges', label: 'Challenges (one per line)', type: 'lines', rows: 2 },
  { name: 'results', label: 'Results (one per line)', type: 'lines', rows: 2 },
  { name: 'thumbnailUrl', label: 'Thumbnail Image URL', defaultValue: '/images/projects/project-pulse.svg' },
  { name: 'githubUrl', label: 'GitHub Repository URL' },
  { name: 'liveUrl', label: 'Live Demo URL' },
  { name: 'apiUrl', label: 'Backend API URL (optional)', fullWidth: true },
  {
    name: 'screenshots',
    label: 'Screenshots (one per line: url | caption)',
    type: 'screenshots',
    rows: 2,
  },
];

const SKILL_FIELDS = [
  { name: 'name', label: 'Technology Name', required: true },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    required: true,
    defaultValue: 'Frontend',
    options: ['Frontend', 'Backend', 'Database', 'Programming Languages', 'Developer Tools'],
  },
  {
    name: 'iconKey',
    label: 'Icon Key',
    defaultValue: 'code',
    help: 'Options: html, css, javascript, react, tailwind, nodejs, express, api, mongodb, sql, c, cpp, python, java, git, github, vscode, postman, docker',
  },
  { name: 'order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'description', label: 'Short Note', fullWidth: true },
];

const EXPERIENCE_FIELDS = [
  {
    name: 'type',
    label: 'Entry Type',
    type: 'select',
    required: true,
    defaultValue: 'Work',
    options: ['Work', 'Internship', 'Hackathon', 'Achievement'],
  },
  { name: 'organization', label: 'Organization / Event', required: true },
  { name: 'role', label: 'Role / Title', required: true },
  { name: 'periodLabel', label: 'Date Period', required: true, placeholder: '2025 — Present' },
  { name: 'location', label: 'Location', defaultValue: 'Remote' },
  { name: 'order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'description', label: 'Description', type: 'textarea', rows: 3, required: true },
  { name: 'highlights', label: 'Highlights (one per line)', type: 'lines', rows: 3 },
  { name: 'technologies', label: 'Technologies (comma-separated)', type: 'array', fullWidth: true },
  { name: 'link', label: 'External Link (optional)', fullWidth: true },
];

const EDUCATION_FIELDS = [
  { name: 'institution', label: 'Institution', required: true },
  { name: 'degree', label: 'Degree', required: true },
  { name: 'fieldOfStudy', label: 'Field of Study' },
  { name: 'periodLabel', label: 'Date Period', required: true, placeholder: '2021 — 2025' },
  { name: 'location', label: 'Location' },
  { name: 'grade', label: 'Grade / GPA' },
  { name: 'order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'description', label: 'Description', type: 'textarea', rows: 2 },
  { name: 'coursework', label: 'Key Coursework (comma-separated)', type: 'array', fullWidth: true },
  { name: 'achievements', label: 'Achievements (one per line)', type: 'lines', rows: 2 },
];

const CONTRIBUTION_FIELDS = [
  { name: 'title', label: 'PR / Contribution Title', required: true, fullWidth: true },
  { name: 'repoOwner', label: 'Repository Owner', required: true },
  { name: 'repoName', label: 'Repository Name', required: true },
  { name: 'repoUrl', label: 'Repository URL', required: true },
  { name: 'prUrl', label: 'Pull Request URL' },
  { name: 'prNumber', label: 'PR Number', type: 'number' },
  {
    name: 'status',
    label: 'PR Status',
    type: 'select',
    required: true,
    defaultValue: 'Merged',
    options: ['Open', 'Merged', 'Closed', 'Draft'],
  },
  { name: 'language', label: 'Language', defaultValue: 'JavaScript' },
  { name: 'stars', label: 'Repo Stars', type: 'number', defaultValue: 0 },
  { name: 'additions', label: 'Lines Added (+)', type: 'number', defaultValue: 0 },
  { name: 'deletions', label: 'Lines Deleted (-)', type: 'number', defaultValue: 0 },
  { name: 'order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'description', label: 'Contribution Description', type: 'textarea', rows: 3, required: true },
];

const CERTIFICATION_FIELDS = [
  { name: 'title', label: 'Certification Title', required: true },
  { name: 'issuer', label: 'Issuing Organization', required: true },
  { name: 'issueDate', label: 'Issue Date', required: true, placeholder: '2025' },
  { name: 'credentialId', label: 'Credential ID' },
  { name: 'credentialUrl', label: 'Verification URL', fullWidth: true },
  { name: 'order', label: 'Sort Order', type: 'number', defaultValue: 0 },
  { name: 'description', label: 'Description', type: 'textarea', rows: 2 },
  { name: 'skills', label: 'Related Skills (comma-separated)', type: 'array', fullWidth: true },
];

export const AdminDashboardPage = () => {
  const { admin, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { refreshPortfolio } = usePortfolio();

  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useDocumentMeta({
    title: 'Admin Dashboard — Portfolio CMS',
    description: 'Manage projects, skills, experience, contributions, profile, and inbox.',
  });

  const loadOverview = async () => {
    try {
      const data = await adminApi.getOverview();
      setOverview(data);
    } catch {
      // handled gracefully
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleDataChanged = () => {
    loadOverview();
    refreshPortfolio();
  };

  const counts = overview?.counts || {};

  return (
    <div className="min-h-screen bg-canvas text-ink flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 border-r border-line bg-canvas-secondary flex flex-col justify-between transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white font-display font-bold text-xs">
                {overview?.profile?.initials || 'AM'}
              </span>
              <span className="font-display font-bold text-sm text-ink">Portfolio CMS</span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-ink-secondary"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="space-y-1">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-accent-purple/15 text-ink border border-accent-purple/40'
                      : 'text-ink-secondary hover:text-ink hover:bg-canvas-card'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-accent-purple" />
                    {tab.label}
                  </span>
                  {tab.id === 'messages' && counts.unreadMessages > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-accent-purple text-white font-mono text-[10px]">
                      {counts.unreadMessages}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-line space-y-3">
          <div className="px-2">
            <div className="text-xs font-medium text-ink truncate">{admin?.name}</div>
            <div className="text-[11px] font-mono text-ink-muted truncate">{admin?.email}</div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-line bg-canvas-card text-xs font-medium text-ink-secondary hover:text-rose-400 hover:border-rose-500/40 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 border-b border-line glass-surface px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden w-9 h-9 rounded-xl border border-line bg-canvas-card flex items-center justify-center"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              /admin/{activeTab}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-line bg-canvas-card text-xs font-medium text-ink hover:border-accent-purple/60 transition-colors"
            >
              View Live Site
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-xl border border-line bg-canvas-card flex items-center justify-center text-ink-secondary hover:text-ink"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-8 max-w-6xl w-full mx-auto">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  Dashboard Overview
                </h1>
                <p className="text-sm text-ink-secondary mt-1">
                  Manage all dynamic content across your MERN developer portfolio.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  ['Projects', counts.projects ?? 0, `${counts.featuredProjects ?? 0} featured`, 'projects'],
                  ['Skills', counts.skills ?? 0, 'Across 5 categories', 'skills'],
                  ['Open Source', counts.contributions ?? 0, 'Curated entries', 'contributions'],
                  ['Unread Messages', counts.unreadMessages ?? 0, `${counts.totalMessages ?? 0} total`, 'messages'],
                ].map(([label, val, sub, targetTab]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveTab(targetTab)}
                    className="bento-card rounded-2xl p-5 text-left hover:border-accent-purple/50"
                  >
                    <div className="font-mono text-xs text-ink-muted uppercase">{label}</div>
                    <div className="font-display text-3xl font-bold text-ink mt-2">{val}</div>
                    <div className="text-xs text-ink-secondary mt-1">{sub}</div>
                  </button>
                ))}
              </div>

              <div className="bento-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold text-ink">
                    Recent Contact Messages
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('messages')}
                    className="text-xs font-medium text-accent-purple hover:underline"
                  >
                    Open Inbox
                  </button>
                </div>
                {!overview?.recentMessages?.length ? (
                  <p className="text-sm text-ink-secondary">No contact messages yet.</p>
                ) : (
                  <div className="space-y-2.5">
                    {overview.recentMessages.map((msg) => (
                      <div
                        key={msg._id}
                        className="p-3.5 rounded-xl bg-canvas-secondary border border-line flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-ink truncate">
                            {msg.subject}
                          </div>
                          <div className="text-xs text-ink-secondary truncate">
                            {msg.name} · {msg.email}
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-md border border-line font-mono text-[10px] uppercase text-ink-muted shrink-0">
                          {msg.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <AdminCrudManager
              title="Projects"
              subtitle="Create, edit, feature, and manage full project case studies."
              resourceApi={adminApi.projects}
              fields={PROJECT_FIELDS}
              renderSubtitle={(item) => `${item.category} · ${item.slug}`}
              onMutate={handleDataChanged}
            />
          )}

          {activeTab === 'skills' && (
            <AdminCrudManager
              title="Technical Skills"
              subtitle="Organize technologies shown in the skills dashboard."
              resourceApi={adminApi.skills}
              fields={SKILL_FIELDS}
              renderSubtitle={(item) => `${item.category} · icon: ${item.iconKey}`}
              onMutate={handleDataChanged}
            />
          )}

          {activeTab === 'experience' && (
            <AdminCrudManager
              title="Experience & Hackathons"
              subtitle="Manage work experience, internships, hackathons, and achievements."
              resourceApi={adminApi.experience}
              fields={EXPERIENCE_FIELDS}
              renderSubtitle={(item) => `${item.organization} · ${item.periodLabel}`}
              onMutate={handleDataChanged}
            />
          )}

          {activeTab === 'education' && (
            <AdminCrudManager
              title="Education"
              subtitle="Manage academic degrees, coursework, and honors."
              resourceApi={adminApi.education}
              fields={EDUCATION_FIELDS}
              renderSubtitle={(item) => `${item.institution} · ${item.periodLabel}`}
              onMutate={handleDataChanged}
            />
          )}

          {activeTab === 'contributions' && (
            <AdminCrudManager
              title="Open Source Contributions"
              subtitle="Manage manually curated pull requests and repositories."
              resourceApi={adminApi.contributions}
              fields={CONTRIBUTION_FIELDS}
              renderSubtitle={(item) =>
                `${item.repoOwner}/${item.repoName} · ${item.language || 'Code'}`
              }
              onMutate={handleDataChanged}
            />
          )}

          {activeTab === 'certifications' && (
            <AdminCrudManager
              title="Certifications"
              subtitle="Manage technical certifications and credential links."
              resourceApi={adminApi.certifications}
              fields={CERTIFICATION_FIELDS}
              renderSubtitle={(item) => `${item.issuer} · ${item.issueDate}`}
              onMutate={handleDataChanged}
            />
          )}

          {activeTab === 'profile' && (
            <AdminProfileEditor
              initialProfile={overview?.profile}
              onSaved={handleDataChanged}
            />
          )}

          {activeTab === 'messages' && <AdminMessagesPanel onMutate={handleDataChanged} />}

          {activeTab === 'settings' && (
            <AdminSettingsPanel
              initialSettings={overview?.settings}
              onSaved={handleDataChanged}
            />
          )}
        </main>
      </div>
    </div>
  );
};
export default AdminDashboardPage;
