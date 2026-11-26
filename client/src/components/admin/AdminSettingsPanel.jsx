import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Save } from 'lucide-react';
import { adminApi } from '../../services/api';

export const AdminSettingsPanel = ({ initialSettings, onSaved }) => {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  useEffect(() => {
    if (initialSettings) {
      setForm(initialSettings);
    }
  }, [initialSettings]);

  if (!form) {
    return <div className="text-sm text-ink-secondary">Loading settings...</div>;
  }

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', text: '' });
    try {
      const updated = await adminApi.updateSettings({
        siteTitle: form.siteTitle,
        siteDescription: form.siteDescription,
        siteUrl: form.siteUrl,
        githubUsername: form.githubUsername,
        socialLinks: form.socialLinks,
        features: form.features,
        footerNote: form.footerNote,
      });
      setStatus({ type: 'success', text: 'Site & social settings updated.' });
      if (onSaved) onSaved(updated);
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update settings.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">
            Site &amp; Social Settings
          </h2>
          <p className="text-sm text-ink-secondary">
            Configure SEO metadata, GitHub live sync username, social links, and feature flags.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-medium shadow-glow"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Settings
        </button>
      </div>

      {status.text && (
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm ${
            status.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/40 text-rose-400'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {status.text}
        </div>
      )}

      <div className="bento-card rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Site Title (SEO)
          </label>
          <input
            type="text"
            value={form.siteTitle || ''}
            onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Site Meta Description
          </label>
          <textarea
            rows={2}
            value={form.siteDescription || ''}
            onChange={(e) => setForm({ ...form, siteDescription: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            GitHub Username (Live Sync)
          </label>
          <input
            type="text"
            placeholder="octocat"
            value={form.githubUsername || ''}
            onChange={(e) => setForm({ ...form, githubUsername: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Footer Note
          </label>
          <input
            type="text"
            value={form.footerNote || ''}
            onChange={(e) => setForm({ ...form, footerNote: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>
      </div>

      <div className="bento-card rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-lg font-semibold text-ink">Social Media Links</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            ['github', 'GitHub URL'],
            ['linkedin', 'LinkedIn URL'],
            ['x', 'X / Twitter URL'],
            ['website', 'Personal Website URL'],
            ['email', 'Contact Email'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
                {label}
              </label>
              <input
                type="text"
                value={form.socialLinks?.[key] || ''}
                onChange={(e) =>
                  setForm({
                    ...form,
                    socialLinks: { ...form.socialLinks, [key]: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bento-card rounded-2xl p-6 space-y-3">
        <h3 className="font-display text-lg font-semibold text-ink">Feature Toggles</h3>
        {[
          ['showOpenSource', 'Display Open Source Contributions section'],
          ['showGitHubLiveSync', 'Enable backend GitHub API live sync'],
          ['allowContactForm', 'Enable public Contact Form submissions'],
          ['showPlaceholderBanner', 'Show editable placeholder reminder banner on About section'],
        ].map(([key, label]) => (
          <label key={key} className="flex items-center gap-2.5 text-sm text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={form.features?.[key] !== false}
              onChange={(e) =>
                setForm({
                  ...form,
                  features: { ...form.features, [key]: e.target.checked },
                })
              }
              className="w-4 h-4 accent-accent-purple"
            />
            {label}
          </label>
        ))}
      </div>
    </form>
  );
};
