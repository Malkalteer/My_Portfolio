import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import Loading from '../components/Loading.jsx';

export default function Overview() {
  const { t, tr, fmtDate } = useI18n();
  const { data, loading } = useFetch('/stats');
  if (loading || !data) return <Loading />;
  const { counts, views } = data;
  const cards = [
    { k: 'projects', v: counts.projects, to: '/admin/projects', icon: '▤' },
    { k: 'posts', v: counts.posts, to: '/admin/posts', icon: '✎' },
    { k: 'snippets', v: counts.snippets, to: '/admin/snippets', icon: '</>' },
    { k: 'messages', v: counts.messages, to: '/admin/messages', icon: '✉', sub: `${counts.unread} ${t('admin.unread')}` },
    { k: 'views', v: views.total, icon: '◎' },
  ];
  return (
    <div>
      <h1 className="admin-h1">{t('admin.overview')}</h1>
      <div className="stat-grid">
        {cards.map((c) => {
          const body = (
            <>
              <span className="stat-ic">{c.icon}</span>
              <span className="stat-v" dir="ltr">{c.v.toLocaleString()}</span>
              <span className="stat-k">{t(`admin.${c.k}`)}</span>
              {c.sub && <span className="stat-sub">{c.sub}</span>}
            </>
          );
          return c.to ? <Link key={c.k} to={c.to} className="stat">{body}</Link> : <div key={c.k} className="stat">{body}</div>;
        })}
      </div>
      <div className="two-col">
        <section className="panel">
          <h2>{t('admin.recentMessages')}</h2>
          {data.recentMessages.length ? data.recentMessages.map((m) => (
            <Link to="/admin/messages" key={m._id} className={`row-item ${m.read ? '' : 'unread'}`}>
              <b>{m.name}</b> <span className="muted">— {m.subject || m.body.slice(0, 50)}</span>
              <small className="muted">{fmtDate(m.createdAt)}</small>
            </Link>
          )) : <p className="muted">{t('admin.noItems')}</p>}
        </section>
        <section className="panel">
          <h2>{t('admin.topProjects')}</h2>
          {data.topProjects.length ? data.topProjects.map((p) => (
            <div key={p._id} className="row-item">
              <span>{tr(p.title)}</span><small className="muted" dir="ltr">{p.views} 👁</small>
            </div>
          )) : <p className="muted">{t('admin.noItems')}</p>}
        </section>
      </div>
    </div>
  );
}
