import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Save } from 'lucide-react';
import { adminApi } from '../../services/api';

export const AdminProfileEditor = ({ initialProfile, onSaved }) => {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  useEffect(() => {
    if (initialProfile) {
      setForm({
        ...initialProfile,
        rolesText: (initialProfile.roles || []).join(', '),
        interestsText: (initialProfile.about?.interests || []).join(', '),
        activitiesText: (initialProfile.about?.currentActivities || []).join('\n'),
      });
    }
  }, [initialProfile]);

  if (!form) {
    return <div className="text-sm text-ink-secondary">Loading profile editor...</div>;
  }

  const updateStat = (key, field, value) => {
    setForm((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        [key]: {
          ...prev.stats?.[key],
          [field]: value,
        },
      },
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', text: '' });

    try {
      const payload = {
        fullName: form.fullName,
        initials: form.initials,
        tagline: form.tagline,
        headline: form.headline,
        intro: form.intro,
        roles: form.rolesText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        availabilityStatus: form.availabilityStatus,
        availabilityText: form.availabilityText,
        location: form.location,
        email: form.email,
        avatarUrl: form.avatarUrl,
        resumeUrl: form.resumeUrl,
        isPlaceholderNotice: Boolean(form.isPlaceholderNotice),
        about: {
          summary: form.about?.summary || '',
          journey: form.about?.journey || '',
          educationSummary: form.about?.educationSummary || '',
          careerObjectives: form.about?.careerObjectives || '',
          interests: form.interestsText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          currentActivities: form.activitiesText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        },
        stats: form.stats,
      };

      const updated = await adminApi.updateProfile(payload);
      setStatus({ type: 'success', text: 'Profile and resume settings saved.' });
      if (onSaved) onSaved(updated);
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update profile.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">Profile &amp; Resume</h2>
          <p className="text-sm text-ink-secondary">
            Manage personal identity, availability indicator, resume link, and About Me copy.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-medium shadow-glow"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Profile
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
        <div>
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            required
            value={form.fullName || ''}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Monogram Initials
          </label>
          <input
            type="text"
            required
            maxLength={6}
            value={form.initials || ''}
            onChange={(e) => setForm({ ...form, initials: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Hero Headline
          </label>
          <input
            type="text"
            required
            value={form.headline || ''}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Hero Introduction
          </label>
          <textarea
            rows={3}
            required
            value={form.intro || ''}
            onChange={(e) => setForm({ ...form, intro: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Availability Status
          </label>
          <select
            value={form.availabilityStatus || 'available'}
            onChange={(e) => setForm({ ...form, availabilityStatus: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          >
            <option value="available">Available</option>
            <option value="open_to_opportunities">Open to Opportunities</option>
            <option value="busy">Busy</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Availability Label
          </label>
          <input
            type="text"
            value={form.availabilityText || ''}
            onChange={(e) => setForm({ ...form, availabilityText: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Primary Email
          </label>
          <input
            type="email"
            required
            value={form.email || ''}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Location
          </label>
          <input
            type="text"
            value={form.location || ''}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Profile Avatar URL
          </label>
          <input
            type="text"
            value={form.avatarUrl || ''}
            onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Resume URL
          </label>
          <input
            type="text"
            value={form.resumeUrl || ''}
            onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
            Animated Roles (comma-separated)
          </label>
          <input
            type="text"
            value={form.rolesText || ''}
            onChange={(e) => setForm({ ...form, rolesText: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
          />
        </div>
      </div>

      {/* About Section Editor */}
      <div className="bento-card rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-lg font-semibold text-ink">About Me Editorial Content</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
              Personal Summary
            </label>
            <textarea
              rows={3}
              value={form.about?.summary || ''}
              onChange={(e) =>
                setForm({ ...form, about: { ...form.about, summary: e.target.value } })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
              Development Journey
            </label>
            <textarea
              rows={3}
              value={form.about?.journey || ''}
              onChange={(e) =>
                setForm({ ...form, about: { ...form.about, journey: e.target.value } })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
              Education Summary
            </label>
            <textarea
              rows={3}
              value={form.about?.educationSummary || ''}
              onChange={(e) =>
                setForm({ ...form, about: { ...form.about, educationSummary: e.target.value } })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
              Career Objectives
            </label>
            <textarea
              rows={2}
              value={form.about?.careerObjectives || ''}
              onChange={(e) =>
                setForm({ ...form, about: { ...form.about, careerObjectives: e.target.value } })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
              Interests (comma-separated)
            </label>
            <input
              type="text"
              value={form.interestsText || ''}
              onChange={(e) => setForm({ ...form, interestsText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-ink-secondary mb-1.5">
              Current Activities (one per line)
            </label>
            <textarea
              rows={3}
              value={form.activitiesText || ''}
              onChange={(e) => setForm({ ...form, activitiesText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink"
            />
          </div>
        </div>
      </div>

      {/* Bento Stats Editor */}
      <div className="bento-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-ink">About Bento Statistics</h3>
          <label className="flex items-center gap-2 text-xs text-ink-secondary cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(form.isPlaceholderNotice)}
              onChange={(e) => setForm({ ...form, isPlaceholderNotice: e.target.checked })}
              className="accent-accent-purple"
            />
            Show placeholder notice banner
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            ['projectsCompleted', 'Projects Completed'],
            ['openSourceContributions', 'Open Source Contributions'],
            ['technologiesLearned', 'Technologies Learned'],
            ['hackathonsParticipated', 'Hackathons Participated'],
          ].map(([key, heading]) => {
            const stat = form.stats?.[key] || {};
            return (
              <div key={key} className="p-4 rounded-xl bg-canvas-secondary border border-line space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent-purple">{heading}</span>
                  <label className="flex items-center gap-1.5 text-[11px] text-ink-muted cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(stat.isPlaceholder)}
                      onChange={(e) => updateStat(key, 'isPlaceholder', e.target.checked)}
                    />
                    Editable Badge
                  </label>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    min="0"
                    value={stat.value ?? 0}
                    onChange={(e) => updateStat(key, 'value', Number(e.target.value))}
                    placeholder="Value"
                    className="px-3 py-2 rounded-lg bg-canvas-card border border-line text-sm text-ink"
                  />
                  <input
                    type="text"
                    value={stat.suffix || ''}
                    onChange={(e) => updateStat(key, 'suffix', e.target.value)}
                    placeholder="Suffix (+)"
                    className="px-3 py-2 rounded-lg bg-canvas-card border border-line text-sm text-ink"
                  />
                  <input
                    type="text"
                    value={stat.label || ''}
                    onChange={(e) => updateStat(key, 'label', e.target.value)}
                    placeholder="Label"
                    className="col-span-3 px-3 py-2 rounded-lg bg-canvas-card border border-line text-sm text-ink"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </form>
  );
};
