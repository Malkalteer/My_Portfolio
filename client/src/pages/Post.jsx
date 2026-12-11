import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { assetUrl } from '../lib/api.js';
import Markdown from '../components/Markdown.jsx';
import Loading from '../components/Loading.jsx';
import NotFound from './NotFound.jsx';

export default function Post() {
  const { slug } = useParams();
  const { t, tr, fmtDate } = useI18n();
  const { data: p, loading, error } = useFetch(`/posts/${slug}`);
  if (loading) return <Loading />;
  if (error || !p) return <NotFound />;
  const minutes = Math.max(1, Math.round((tr(p.content).split(/\s+/).length || 0) / 200));

  return (
    <article className="page detail">
      <Link to="/blog" className="back"><span className="arrow">←</span> {t('blog.back')}</Link>
      <h1 className="page-title">{tr(p.title)}</h1>
      <div className="meta" dir="ltr">{fmtDate(p.createdAt)} · {minutes} min · {p.views} {t('common.views')}</div>
      <div className="tags">{p.tags?.map((x) => <span key={x} className="tag">#{x}</span>)}</div>
      {p.cover && <img className="cover" src={assetUrl(p.cover)} alt="" />}
      <Markdown>{tr(p.content)}</Markdown>
    </article>
  );
}
