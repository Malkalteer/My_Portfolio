import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { api } from '../lib/api.js';
import Loading from '../components/Loading.jsx';

export default function Messages() {
  const { t, fmtDate } = useI18n();
  const { data, loading, reload } = useFetch('/messages');
  const [open, setOpen] = useState(null);

  const mark = async (m, read) => { await api.patch(`/messages/${m._id}`, { read }); reload(); };
  const remove = async (m) => { if (window.confirm(t('admin.confirmDelete'))) { await api.del(`/messages/${m._id}`); reload(); } };
  const expand = (m) => { setOpen(open === m._id ? null : m._id); if (!m.read) mark(m, true); };

  if (loading) return <Loading />;
  const items = data?.items || [];
  return (
    <div>
      <h1 className="admin-h1">{t('admin.messages')} <span className="count">({items.length})</span></h1>
      {!items.length && <p className="empty">// {t('admin.noItems')}</p>}
      <div className="messages">
        {items.map((m) => (
          <div key={m._id} className={`panel msg ${m.read ? '' : 'unread'}`}>
            <button className="msg-head" onClick={() => expand(m)}>
              {!m.read && <i className="dot" />}
              <b>{m.name}</b>
              <span className="muted" dir="ltr">&lt;{m.email}&gt;</span>
              <span className="msg-subj">{m.subject}</span>
              <small className="muted">{fmtDate(m.createdAt)}</small>
            </button>
            {open === m._id && (
              <div className="msg-body">
                {(m.projectType || m.budget) && (
                  <div className="msg-meta">
                    {m.projectType && <span className="pill ok">{m.projectType}</span>}
                    {m.budget && <span className="pill">💰 {m.budget}</span>}
                  </div>
                )}
                <p dir="auto">{m.body}</p>
                <div className="msg-actions">
                  <a className="btn btn-primary" href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject || ''}`)}`}>↩ {t('admin.reply')}</a>
                  <button className="btn" onClick={() => mark(m, !m.read)}>{m.read ? t('admin.markUnread') : t('admin.markRead')}</button>
                  <button className="btn btn-danger" onClick={() => remove(m)}>{t('admin.delete')}</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
