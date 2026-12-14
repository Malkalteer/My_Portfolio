import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext.jsx';
import { useSite } from '../../lib/SiteContext.jsx';
import { useReveal } from '../../lib/useReveal.js';
import { assetUrl } from '../../lib/api.js';
import Markdown from '../../components/Markdown.jsx';
import Loading from '../../components/Loading.jsx';
import Logo from '../../components/Logo.jsx';
import Icon from '../../components/Icon.jsx';
import { SectionHead, StatsBar, Testimonials, CtaBanner } from '../../components/Sections.jsx';

export default function VAbout() {
  const { t, tr } = useI18n();
  const { settings: s } = useSite();
  useReveal([s]);
  if (!s) return <Loading />;

  return (
    <>
      <section className="v-section v-page-top">
        <div className="v-container v-about">
          <div className="v-about-photo reveal">
            {s.avatar ? <img src={assetUrl(s.avatar)} alt={tr(s.name)} /> : <div className="v-about-logo"><Logo variant="logo" size={180} /></div>}
          </div>
          <div className="v-about-text reveal">
            <span className="v-eyebrow">{t('v.nav.about')}</span>
            <h1>{tr(s.name)}</h1>
            <p className="v-role">{tr(s.role)}{tr(s.location) ? ` · ${tr(s.location)}` : ''}</p>
            <div className="v-prose"><Markdown>{tr(s.about) || tr(s.bio)}</Markdown></div>
            <div className="v-hero-btns">
              <Link to="/contact" className="v-btn v-btn-primary">{t('v.aboutCta')} <Icon name="arrow" size={16} className="flip" /></Link>
              {s.cvUrl && <a href={assetUrl(s.cvUrl)} target="_blank" rel="noreferrer" className="v-btn v-btn-ghost">CV ⬇</a>}
            </div>
          </div>
        </div>
        <div className="v-container"><StatsBar /></div>
      </section>

      {!!s.skills?.length && (
        <section className="v-section v-alt">
          <div className="v-container">
            <SectionHead title={t('v.skills')} />
            <div className="v-skills reveal">
              {s.skills.map((x) => <span key={x.name} className="v-skill"><Icon name="check" size={16} /> {x.name}</span>)}
            </div>
          </div>
        </section>
      )}
      <Testimonials />
      <CtaBanner />
    </>
  );
}
