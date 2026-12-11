import { useMemo, useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import ProjectCard from '../components/ProjectCard.jsx';
import Loading from '../components/Loading.jsx';

export default function Projects() {
  const { t, tr } = useI18n();
  const { data, loading } = useFetch('/projects?limit=200');
  const [q, setQ] = useState('');
  const [tech, setTech] = useState('');

  const items = data?.items || [];
  const allTech = useMemo(() => [...new Set(items.flatMap((p) => p.tech || []))].sort(), [items]);
  const shown = items.filter((p) => {
    if (tech && !p.tech?.includes(tech)) return false;
    if (!q) return true;
    const hay = `${tr(p.title)} ${tr(p.summary)} ${p.tech?.join(' ')}`.toLowerCase();
    return hay.includes(q.toLowerCase());
  });

  return (
    <div className="page">
      <h1 className="page-title"><span className="hash">#</span> {t('projects.title')} <span className="count">({shown.length})</span></h1>
      <div className="toolbar">
        <div className="search"><span>⌕</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('projects.search')} /></div>
        <div className="filters">
          <button className={`chip ${!tech ? 'active' : ''}`} onClick={() => setTech('')}>{t('projects.all')}</button>
          {allTech.map((x) => (
            <button key={x} className={`chip ${tech === x ? 'active' : ''}`} onClick={() => setTech(tech === x ? '' : x)}>{x}</button>
          ))}
        </div>
      </div>
      {loading ? <Loading /> : shown.length ? (
        <div className="grid">{shown.map((p) => <ProjectCard key={p._id} p={p} />)}</div>
      ) : <p className="empty">// {t('projects.empty')}</p>}
    </div>
  );
}
