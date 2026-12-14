import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { assetUrl } from '../lib/api.js';
import Markdown from '../components/Markdown.jsx';
import Loading from '../components/Loading.jsx';
import NotFound from './NotFound.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t, tr, fmtDate } = useI18n();
  const { data: p, loading, error } = useFetch(`/projects/${slug}`);
  if (loading) return <Loading />;
  if (error || !p) return <NotFound />;

  return (
    <article className="page detail">
      <Link to="/projects" className="back"><span className="arrow">←</span> {t('projects.back')}</Link>
      <h1 className="page-title">{tr(p.title)}</h1>
      <div className="meta" dir="ltr">
        <span>{fmtDate(p.createdAt)}</span> · <span>{p.views} {t('common.views')}</span>
      </div>
      <p className="lead">{tr(p.summary)}</p>
      <div className="tags">{p.tech?.map((x) => <span key={x} className="tag">{x}</span>)}</div>
      <div className="card-links big">
        {p.github && <a className="btn" href={p.github} target="_blank" rel="noreferrer">⌥ {t('projects.source')}</a>}
        {p.demo && <a className="btn btn-primary" href={p.demo} target="_blank" rel="noreferrer">↗ {t('projects.demo')}</a>}
      </div>
      {p.image && <img className="cover" src={assetUrl(p.image)} alt={tr(p.title)} />}
      {['challenge', 'solution', 'results'].filter((k) => tr(p[k])).map((k) => (
        <div key={k} className="story-block">
          <div className="code-comment" dir="ltr">// {k}</div>
          <p>{tr(p[k])}</p>
        </div>
      ))}
      <Markdown>{tr(p.content)}</Markdown>
    </article>
  );
}
