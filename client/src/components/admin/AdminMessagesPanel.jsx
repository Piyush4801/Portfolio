import { useEffect, useState } from 'react';
import { Archive, Check, Mail, MailOpen, Trash2 } from 'lucide-react';
import { adminApi } from '../../services/api';

export const AdminMessagesPanel = ({ onMutate }) => {
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadMessages = async () => {
    setLoading(true);
    try {
      const data = await adminApi.listMessages(filter);
      setMessages(data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, [filter]);

  const handleStatus = async (id, status) => {
    await adminApi.updateMessageStatus(id, status);
    await loadMessages();
    if (onMutate) onMutate();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact message permanently?')) return;
    await adminApi.deleteMessage(id);
    await loadMessages();
    if (onMutate) onMutate();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">Contact Inbox</h2>
          <p className="text-sm text-ink-secondary">
            Messages submitted via the portfolio contact form.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['all', 'unread', 'read', 'archived'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium capitalize border transition-colors ${
                filter === status
                  ? 'border-accent-purple/70 bg-accent-purple/10 text-ink'
                  : 'border-line bg-canvas-secondary text-ink-secondary hover:text-ink'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="bento-card rounded-2xl p-8 text-center text-sm text-ink-secondary">
          Loading inbox...
        </div>
      ) : messages.length === 0 ? (
        <div className="bento-card rounded-2xl p-10 text-center text-sm text-ink-secondary">
          No messages in &ldquo;{filter}&rdquo;.
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`bento-card rounded-2xl p-5 space-y-3 ${
                msg.status === 'unread' ? 'border-accent-purple/50' : ''
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-semibold text-base text-ink">
                      {msg.subject}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md font-mono text-[10px] uppercase border ${
                        msg.status === 'unread'
                          ? 'bg-accent-purple/15 border-accent-purple/40 text-accent-purple'
                          : 'bg-canvas-secondary border-line text-ink-muted'
                      }`}
                    >
                      {msg.status}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-ink-secondary">
                    From: {msg.name} ({msg.email}) ·{' '}
                    {new Date(msg.createdAt).toLocaleString()}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {msg.status !== 'read' && (
                    <button
                      type="button"
                      onClick={() => handleStatus(msg._id, 'read')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-line bg-canvas-secondary text-xs text-ink hover:border-accent-purple/50"
                    >
                      <MailOpen className="w-3.5 h-3.5" />
                      Mark Read
                    </button>
                  )}
                  {msg.status === 'read' && (
                    <button
                      type="button"
                      onClick={() => handleStatus(msg._id, 'unread')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-line bg-canvas-secondary text-xs text-ink-secondary hover:text-ink"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Unread
                    </button>
                  )}
                  {msg.status !== 'archived' && (
                    <button
                      type="button"
                      onClick={() => handleStatus(msg._id, 'archived')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-line bg-canvas-secondary text-xs text-ink-secondary hover:text-ink"
                    >
                      <Archive className="w-3.5 h-3.5" />
                      Archive
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(msg._id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-xs text-rose-400 hover:bg-rose-500/20"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>

              <p className="text-sm text-ink-secondary whitespace-pre-line leading-relaxed pt-2 border-t border-line">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
