import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { assetUrl } from '../lib/api.js';

export default function ProjectCard({ p }) {
  const { tr, t } = useI18n();
  return (
    <article className="card project-card">
      <Link to={`/projects/${p.slug}`} className="card-media">
        {p.image ? (
          <img src={assetUrl(p.image)} alt={tr(p.title)} loading="lazy" />
        ) : (
          <div className="card-placeholder" dir="ltr"><span>{'<'}</span>{p.slug}<span>{' />'}</span></div>
        )}
      </Link>
      <div className="card-body">
        <div className="card-file" dir="ltr">📁 projects/{p.slug}</div>
        <h3><Link to={`/projects/${p.slug}`}>{tr(p.title)}</Link></h3>
        <p>{tr(p.summary)}</p>
        <div className="tags">{p.tech?.map((x) => <span key={x} className="tag">{x}</span>)}</div>
        <div className="card-links">
          {p.github && <a href={p.github} target="_blank" rel="noreferrer">⌥ {t('projects.source')}</a>}
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">↗ {t('projects.demo')}</a>}
        </div>
      </div>
    </article>
  );
}
