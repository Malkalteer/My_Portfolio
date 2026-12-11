import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useSite } from '../lib/SiteContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import Terminal from '../components/Terminal.jsx';
import Typewriter from '../components/Typewriter.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Logo from '../components/Logo.jsx';

export default function Home() {
  const { t, tr, lang, fmtDate } = useI18n();
  const { settings: s } = useSite();
  const { data: featured } = useFetch('/projects?featured=1&limit=6');
  const { data: posts } = useFetch('/posts?limit=3');

  const words = lang === 'ar'
    ? [tr(s?.role) || 'مطوّر برمجيات', 'أبني تطبيقات ويب', 'React · Express · MongoDB', 'أشارك ما أتعلمه']
    : [tr(s?.role) || 'Software developer', 'I build web apps', 'React · Express · MongoDB', 'I share what I learn'];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <div className="code-comment"><span dir="ltr">// </span>{lang === 'ar' ? 'مرحباً بالعالم' : 'hello, world'}</div>
          <p className="hero-hello">{t('hero.hello')}</p>
          <h1 className="hero-name">
            <span className="kw" dir="ltr">const</span>{' '}
            <span className="glitch" data-text={tr(s?.name) || 'AL-TEER'}>{tr(s?.name) || 'AL-TEER'}</span>
          </h1>
          <h2 className="hero-role"><span className="gt">&gt;</span> <Typewriter words={words} /></h2>
          <p className="hero-bio">{tr(s?.bio)}</p>
          {s?.availableForWork && <span className="badge-live"><i /> {t('hero.available')}</span>}
          <div className="hero-cta">
            <Link to="/projects" className="btn btn-primary">{t('hero.cta')} <span className="arrow">→</span></Link>
            <Link to="/contact" className="btn">{t('hero.contact')}</Link>
          </div>
        </div>
        <div className="hero-side">
          <div className="hero-logo"><Logo variant="logo" size={150} /></div>
          <Terminal />
          <p className="hint">💡 {t('hero.hint')}</p>
        </div>
      </section>

      {!!featured?.items?.length && (
        <section className="section">
          <div className="section-head">
            <h2><span className="hash">#</span> {t('sections.featured')}</h2>
            <Link to="/projects" className="more">{t('sections.viewAll')} <span className="arrow">→</span></Link>
          </div>
          <div className="grid">{featured.items.map((p) => <ProjectCard key={p._id} p={p} />)}</div>
        </section>
      )}

      {!!posts?.items?.length && (
        <section className="section">
          <div className="section-head">
            <h2><span className="hash">#</span> {t('sections.latestPosts')}</h2>
            <Link to="/blog" className="more">{t('sections.viewAll')} <span className="arrow">→</span></Link>
          </div>
          <div className="post-list">
            {posts.items.map((p) => (
              <Link key={p._id} to={`/blog/${p.slug}`} className="post-row">
                <span className="post-date" dir="ltr">{fmtDate(p.createdAt)}</span>
                <span className="post-title">{tr(p.title)}</span>
                <span className="post-ex">{tr(p.excerpt)}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
