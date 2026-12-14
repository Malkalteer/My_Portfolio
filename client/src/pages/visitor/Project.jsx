import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext.jsx';
import { useFetch } from '../../lib/useFetch.js';
import { useReveal } from '../../lib/useReveal.js';
import { assetUrl } from '../../lib/api.js';
import { categoryLabel, normCategory, CATEGORIES } from '../../lib/categories.js';
import Markdown from '../../components/Markdown.jsx';
import Loading from '../../components/Loading.jsx';
import Icon from '../../components/Icon.jsx';
import NotFound from '../NotFound.jsx';
import { CtaBanner } from '../../components/Sections.jsx';

export default function VProject() {
  const { slug } = useParams();
  const { t, tr, lang } = useI18n();
  const { data: p, loading, error } = useFetch(`/projects/${slug}`);
  useReveal([p]);
  if (loading) return <Loading />;
  if (error || !p) return <div className="v-container v-page-top"><NotFound /></div>;

  const cat = normCategory(p.category);
  const story = [
    ['challenge', 'spark'],
    ['solution', 'code'],
    ['results', 'rocket'],
  ].filter(([k]) => tr(p[k]));

  return (
    <>
      <section className="v-section v-page-top">
        <div className="v-container v-narrow">
          <Link to="/projects" className="v-back"><Icon name="arrow" size={16} className="flip-back" /> {t('v.allWork')}</Link>
          <span className="v-eyebrow">{categoryLabel(p.category, lang)}</span>
          <h1 className="v-title">{tr(p.title)}</h1>
          <p className="v-lead">{tr(p.summary)}</p>
          <div className="v-meta-row">
            {p.client && <span><b>{t('v.client')}:</b> {p.client}</span>}
          </div>
          <div className="v-hero-btns">
            {p.demo && <a className="v-btn v-btn-primary" href={p.demo} target="_blank" rel="noreferrer">{t('v.tryIt')} <Icon name="arrow" size={16} className="flip" /></a>}
            {p.github && <a className="v-btn v-btn-ghost" href={p.github} target="_blank" rel="noreferrer"><Icon name="github" size={18} /> GitHub</a>}
          </div>
        </div>
        <div className="v-container">
          <div className={`v-project-cover reveal ${p.image ? '' : 'ph'}`}>
            {p.image ? <img src={assetUrl(p.image)} alt={tr(p.title)} /> : (
              <div className={`v-work-ph cat-${cat}`}><Icon name={CATEGORIES[cat].icon} size={80} stroke={1.2} /></div>
            )}
          </div>
        </div>

        {!!story.length && (
          <div className="v-container v-story">
            {story.map(([k, ic]) => (
              <div key={k} className={`v-story-card reveal s-${k}`}>
                <span className="v-service-ic"><Icon name={ic} size={24} /></span>
                <h3>{t(`v.${k}`)}</h3>
                <p>{tr(p[k])}</p>
              </div>
            ))}
          </div>
        )}

        <div className="v-container v-narrow">
          {tr(p.content) && <div className="v-prose reveal"><Markdown>{tr(p.content)}</Markdown></div>}
          {!!p.tech?.length && (
            <div className="v-skills reveal">
              {p.tech.map((x) => <span key={x} className="v-skill">{x}</span>)}
            </div>
          )}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
