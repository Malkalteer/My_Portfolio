import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext.jsx';
import { useSite } from '../../lib/SiteContext.jsx';
import { useFetch } from '../../lib/useFetch.js';
import { useReveal } from '../../lib/useReveal.js';
import CodeToSite from '../../components/CodeToSite.jsx';
import Icon from '../../components/Icon.jsx';
import { SectionHead, StatsBar, ServicesGrid, WorkCard, ProcessSteps, Testimonials, CtaBanner } from '../../components/Sections.jsx';

export default function VHome() {
  const { t, tr, fmtDate } = useI18n();
  const { settings: s } = useSite();
  const { data: work } = useFetch('/projects?featured=1&limit=6');
  const { data: posts } = useFetch('/posts?limit=3');
  useReveal([s, work, posts]);

  return (
    <>
      <section className="v-hero">
        <div className="v-container v-hero-grid">
          <div className="v-hero-text">
            {s?.availableForWork && <span className="v-pill"><i /> {t('hero.available')}</span>}
            <p className="v-hello">{t('v.hello')} <b>{tr(s?.name) || 'AL-TEER'}</b> 👋</p>
            <h1>{tr(s?.headline)}</h1>
            <p className="v-lead">{tr(s?.subheadline)}</p>
            <div className="v-hero-btns">
              <Link to="/contact" className="v-btn v-btn-primary v-btn-lg">{t('v.cta')} <Icon name="arrow" size={18} className="flip" /></Link>
              <Link to="/projects" className="v-btn v-btn-ghost v-btn-lg">{t('v.seeWork')}</Link>
            </div>
          </div>
          <div className="v-hero-visual">
            <CodeToSite />
            <p className="v-hint">{t('v.watch')}</p>
          </div>
        </div>
        <div className="v-container"><StatsBar /></div>
      </section>

      <section className="v-section" id="services">
        <div className="v-container">
          <SectionHead eyebrow={t('v.nav.services')} title={t('v.servicesTitle')} sub={t('v.servicesSub')} />
          <ServicesGrid limit={8} />
        </div>
      </section>

      {!!work?.items?.length && (
        <section className="v-section v-alt">
          <div className="v-container">
            <SectionHead eyebrow={t('v.nav.work')} title={t('v.workTitle')} sub={t('v.workSub')} />
            <div className="v-work-grid">{work.items.map((p) => <WorkCard key={p._id} p={p} />)}</div>
            <div className="v-center reveal"><Link to="/projects" className="v-btn v-btn-ghost">{t('v.allWork')} <Icon name="arrow" size={16} className="flip" /></Link></div>
          </div>
        </section>
      )}

      <section className="v-section">
        <div className="v-container">
          <SectionHead title={t('v.processTitle')} sub={t('v.processSub')} />
          <ProcessSteps />
        </div>
      </section>

      <Testimonials />

      {!!posts?.items?.length && (
        <section className="v-section v-alt">
          <div className="v-container">
            <SectionHead title={t('v.postsTitle')} sub={t('v.postsSub')} />
            <div className="v-posts">
              {posts.items.map((p) => (
                <Link key={p._id} to={`/blog/${p.slug}`} className="v-post reveal">
                  <small>{fmtDate(p.createdAt)}</small>
                  <h3>{tr(p.title)}</h3>
                  <p>{tr(p.excerpt)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
