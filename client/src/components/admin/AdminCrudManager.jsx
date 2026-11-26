import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Loader2,
  Plus,
  Star,
  Trash2,
  X,
} from 'lucide-react';

const toDisplayValue = (field, raw) => {
  if (field.type === 'array') {
    return Array.isArray(raw) ? raw.join(', ') : '';
  }
  if (field.type === 'lines') {
    return Array.isArray(raw) ? raw.join('\n') : '';
  }
  if (field.type === 'screenshots') {
    return Array.isArray(raw)
      ? raw.map((s) => `${s.url}${s.caption ? ` | ${s.caption}` : ''}`).join('\n')
      : '';
  }
  if (field.type === 'boolean') {
    return Boolean(raw);
  }
  return raw ?? field.defaultValue ?? '';
};

const toPayloadValue = (field, val) => {
  if (field.type === 'array') {
    return String(val || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (field.type === 'lines') {
    return String(val || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (field.type === 'screenshots') {
    return String(val || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [url, ...rest] = line.split('|');
        return { url: url.trim(), caption: rest.join('|').trim() };
      });
  }
  if (field.type === 'number') {
    return Number(val) || 0;
  }
  if (field.type === 'boolean') {
    return Boolean(val);
  }
  return val;
};

export const AdminCrudManager = ({
  title,
  subtitle,
  resourceApi,
  fields,
  renderSubtitle,
  onMutate,
}) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formState, setFormState] = useState({});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await resourceApi.list();
      setItems(data || []);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to load items.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, [title]);

  const openCreateModal = () => {
    const initial = {};
    fields.forEach((f) => {
      initial[f.name] = f.type === 'boolean' ? Boolean(f.defaultValue) : f.defaultValue ?? '';
    });
    setEditingItem(null);
    setFormState(initial);
    setModalOpen(true);
    setFeedback({ type: '', text: '' });
  };

  const openEditModal = (item) => {
    const initial = {};
    fields.forEach((f) => {
      initial[f.name] = toDisplayValue(f, item[f.name]);
    });
    setEditingItem(item);
    setFormState(initial);
    setModalOpen(true);
    setFeedback({ type: '', text: '' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', text: '' });

    const payload = {};
    fields.forEach((f) => {
      payload[f.name] = toPayloadValue(f, formState[f.name]);
    });

    try {
      if (editingItem) {
        await resourceApi.update(editingItem._id, payload);
        setFeedback({ type: 'success', text: `${title} item updated.` });
      } else {
        await resourceApi.create(payload);
        setFeedback({ type: 'success', text: `${title} item created.` });
      }
      setModalOpen(false);
      await loadItems();
      if (onMutate) onMutate();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Save failed. Check required fields.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title || item.name || item.role || item.institution}"?`)) {
      return;
    }
    try {
      await resourceApi.remove(item._id);
      setFeedback({ type: 'success', text: 'Item deleted.' });
      await loadItems();
      if (onMutate) onMutate();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to delete item.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">{title}</h2>
          <p className="text-sm text-ink-secondary">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-medium shadow-glow shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add New
        </button>
      </div>

      {feedback.text && !modalOpen && (
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm ${
            feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/40 text-rose-400'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {feedback.text}
        </div>
      )}

      {loading ? (
        <div className="bento-card rounded-2xl p-8 text-center text-sm text-ink-secondary">
          Loading {title.toLowerCase()}...
        </div>
      ) : items.length === 0 ? (
        <div className="bento-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm text-ink-secondary">No entries yet.</p>
          <button
            type="button"
            onClick={openCreateModal}
            className="text-sm font-medium text-accent-purple hover:underline"
          >
            Create your first entry
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="bento-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display font-semibold text-base text-ink truncate">
                    {item.title || item.name || item.role || item.degree}
                  </span>
                  {item.featured && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-accent-purple/15 border border-accent-purple/40 font-mono text-[10px] text-accent-purple">
                      <Star className="w-3 h-3 fill-current" />
                      Featured
                    </span>
                  )}
                  {(item.category || item.type || item.status) && (
                    <span className="px-2 py-0.5 rounded-md bg-canvas-secondary border border-line font-mono text-[11px] text-ink-secondary">
                      {item.category || item.type || item.status}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-ink-secondary truncate">
                  {renderSubtitle ? renderSubtitle(item) : item.shortDescription || item.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEditModal(item)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-canvas-secondary text-xs font-medium text-ink hover:border-accent-purple/60 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-xs font-medium text-rose-400 hover:bg-rose-500/20 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Form */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl border border-line bg-canvas-card shadow-card overflow-hidden my-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-line">
              <h3 className="font-display text-lg font-bold text-ink">
                {editingItem ? `Edit ${title}` : `New ${title}`}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-lg border border-line flex items-center justify-center text-ink-secondary hover:text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {feedback.text && (
                <div className="p-3 rounded-xl border border-rose-500/40 bg-rose-500/10 text-xs text-rose-400">
                  {feedback.text}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fields.map((field) => {
                  const fullWidth =
                    field.fullWidth ||
                    field.type === 'textarea' ||
                    field.type === 'lines' ||
                    field.type === 'screenshots';

                  if (field.type === 'boolean') {
                    return (
                      <label
                        key={field.name}
                        className="sm:col-span-2 flex items-center gap-2.5 text-sm text-ink cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(formState[field.name])}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, [field.name]: e.target.checked }))
                          }
                          className="w-4 h-4 accent-accent-purple rounded"
                        />
                        {field.label}
                      </label>
                    );
                  }

                  return (
                    <div key={field.name} className={fullWidth ? 'sm:col-span-2' : ''}>
                      <label className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
                        {field.label}
                        {field.required && <span className="text-rose-400"> *</span>}
                      </label>

                      {field.type === 'select' ? (
                        <select
                          value={formState[field.name] ?? ''}
                          required={field.required}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, [field.name]: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink focus:outline-none focus:border-accent-purple"
                        >
                          {field.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : field.type === 'textarea' ||
                        field.type === 'lines' ||
                        field.type === 'screenshots' ? (
                        <textarea
                          rows={field.rows || 3}
                          required={field.required}
                          placeholder={field.placeholder || ''}
                          value={formState[field.name] ?? ''}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, [field.name]: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink focus:outline-none focus:border-accent-purple"
                        />
                      ) : (
                        <input
                          type={field.type === 'number' ? 'number' : 'text'}
                          required={field.required}
                          placeholder={field.placeholder || ''}
                          value={formState[field.name] ?? ''}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, [field.name]: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-canvas-secondary border border-line text-sm text-ink focus:outline-none focus:border-accent-purple"
                        />
                      )}
                      {field.help && (
                        <p className="mt-1 text-[11px] text-ink-muted">{field.help}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-line text-sm text-ink-secondary hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-medium"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingItem ? 'Save Changes' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
