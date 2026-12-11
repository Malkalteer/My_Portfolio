import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { api } from '../lib/api.js';
import { RESOURCES } from './resources.js';
import Loading from '../components/Loading.jsx';
import NotFound from '../pages/NotFound.jsx';

export default function ResourceList() {
  const { resource } = useParams();
  const cfg = RESOURCES[resource];
  const { t, tr, fmtDate } = useI18n();
  const { data, loading, reload } = useFetch(cfg ? `${cfg.endpoint}?all=1&limit=200` : null);
  const [q, setQ] = useState('');
  if (!cfg) return <NotFound />;

  const toggle = async (item, key) => { await api.put(`${cfg.endpoint}/${item._id}`, { [key]: !item[key] }); reload(); };
  const remove = async (item) => {
    if (!window.confirm(`${t('admin.confirmDelete')}\n\n${tr(item.title)}`)) return;
    await api.del(`${cfg.endpoint}/${item._id}`);
    reload();
  };
  const items = (data?.items || []).filter((x) => !q || `${x.title?.ar} ${x.title?.en} ${x.slug}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="admin-head">
        <h1 className="admin-h1">{t(`admin.${resource}`)} <span className="count">({data?.total ?? 0})</span></h1>
        <div className="search"><span>⌕</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('admin.search')} /></div>
        <Link to={`/admin/${resource}/new`} className="btn btn-primary">+ {t('admin.new')}</Link>
      </div>
      {loading ? <Loading /> : items.length ? (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>{t('admin.title')}</th><th>{t('admin.status')}</th><th>{t('admin.views')}</th><th>{t('admin.date')}</th><th>{t('admin.actions')}</th></tr>
            </thead>
            <tbody>
              {items.map((x) => (
                <tr key={x._id}>
                  <td>
                    <Link to={`/admin/${resource}/${x._id}`} className="strong">{tr(x.title)}</Link>
                    <div className="muted small" dir="ltr">/{x.slug}</div>
                  </td>
                  <td className="nowrap">
                    <button className={`pill ${x.published ? 'ok' : ''}`} onClick={() => toggle(x, 'published')}>
                      {x.published ? t('admin.published') : t('admin.draft')}
                    </button>
                    {'featured' in x && (
                      <button className={`pill star ${x.featured ? 'on' : ''}`} onClick={() => toggle(x, 'featured')} title={t('admin.featured')}>★</button>
                    )}
                  </td>
                  <td dir="ltr">{x.views ?? 0}</td>
                  <td className="nowrap muted">{fmtDate(x.createdAt)}</td>
                  <td className="nowrap">
                    <Link className="icon-btn" to={`/admin/${resource}/${x._id}`} title={t('admin.edit')}>✎</Link>
                    <a className="icon-btn" href={`${cfg.publicPath}/${resource === 'snippets' ? `#${x.slug}` : x.slug}`} target="_blank" rel="noreferrer">↗</a>
                    <button className="icon-btn danger" onClick={() => remove(x)} title={t('admin.delete')}>🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="empty">// {t('admin.noItems')}</p>}
    </div>
  );
}
