import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { assetUrl } from '../lib/api.js';
import Loading from '../components/Loading.jsx';

export default function Blog() {
  const { t, tr, fmtDate } = useI18n();
  const { data, loading } = useFetch('/posts?limit=200');
  const [q, setQ] = useState('');
  const [tag, setTag] = useState('');
  const items = data?.items || [];
  const tags = [...new Set(items.flatMap((p) => p.tags || []))];
  const shown = items.filter((p) =>
    (!tag || p.tags?.includes(tag)) && (!q || `${tr(p.title)} ${tr(p.excerpt)}`.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="page">
      <h1 className="page-title"><span className="hash">#</span> {t('blog.title')}</h1>
      <div className="toolbar">
        <div className="search"><span>⌕</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('blog.search')} /></div>
        <div className="filters">
          {tags.map((x) => <button key={x} className={`chip ${tag === x ? 'active' : ''}`} onClick={() => setTag(tag === x ? '' : x)}>#{x}</button>)}
        </div>
      </div>
      {loading ? <Loading /> : shown.length ? (
        <div className="blog-list">
          {shown.map((p) => (
            <Link key={p._id} to={`/blog/${p.slug}`} className="card blog-card">
              {p.cover && <img src={assetUrl(p.cover)} alt="" loading="lazy" />}
              <div className="card-body">
                <div className="card-file" dir="ltr">{fmtDate(p.createdAt)} · {p.views} {t('common.views')}</div>
                <h3>{tr(p.title)}</h3>
                <p>{tr(p.excerpt)}</p>
                <div className="tags">{p.tags?.map((x) => <span key={x} className="tag">#{x}</span>)}</div>
              </div>
            </Link>
          ))}
        </div>
      ) : <p className="empty">// {t('blog.empty')}</p>}
    </div>
  );
}
