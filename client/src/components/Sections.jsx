import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useSite } from '../lib/SiteContext.jsx';
import { assetUrl } from '../lib/api.js';
import { categoryLabel, normCategory, CATEGORIES, whatsappLink } from '../lib/categories.js';
import Icon, { WhatsAppIcon } from './Icon.jsx';
import CountUp from './CountUp.jsx';

export function SectionHead({ eyebrow, title, sub, center = true }) {
  return (
    <div className={`v-sec-head reveal ${center ? 'center' : ''}`}>
      {eyebrow && <span className="v-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function StatsBar() {
  const { tr } = useI18n();
  const { settings: s } = useSite();
  if (!s?.stats?.length) return null;
  return (
    <div className="v-stats reveal">
      {s.stats.map((x, i) => (
        <div key={i} className="v-stat">
          <strong><CountUp value={x.value} suffix={x.suffix} /></strong>
          <span>{tr(x.label)}</span>
        </div>
      ))}
    </div>
  );
}

export function ServicesGrid({ limit }) {
  const { tr } = useI18n();
  const { settings: s } = useSite();
  const list = (s?.services || []).slice(0, limit || undefined);
  return (
    <div className="v-services">
      {list.map((x, i) => (
        <div key={i} className="v-service reveal" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
          <span className="v-service-ic"><Icon name={x.icon} size={26} /></span>
          <h3>{tr(x.title)}</h3>
          <p>{tr(x.description)}</p>
        </div>
      ))}
    </div>
  );
}

export function WorkCard({ p }) {
  const { tr, t, lang } = useI18n();
  const cat = normCategory(p.category);
  return (
    <Link to={`/projects/${p.slug}`} className="v-work reveal">
      <div className="v-work-media">
        {p.image ? <img src={assetUrl(p.image)} alt={tr(p.title)} loading="lazy" /> : (
          <div className={`v-work-ph cat-${cat}`}><Icon name={CATEGORIES[cat].icon} size={54} stroke={1.3} /></div>
        )}
        <span className="v-work-cat">{categoryLabel(p.category, lang)}</span>
      </div>
      <div className="v-work-body">
        <h3>{tr(p.title)}</h3>
        <p>{tr(p.summary) || tr(p.challenge)}</p>
        <span className="v-more">{t('v.viewProject')} <Icon name="arrow" size={16} className="flip" /></span>
      </div>
    </Link>
  );
}

export function ProcessSteps() {
  const { tr } = useI18n();
  const { settings: s } = useSite();
  const icons = ['chat', 'pen', 'code', 'rocket'];
  return (
    <div className="v-process">
      {(s?.process || []).map((x, i) => (
        <div key={i} className="v-step reveal" style={{ transitionDelay: `${i * 90}ms` }}>
          <span className="v-step-n">{String(i + 1).padStart(2, '0')}</span>
          <span className="v-step-ic"><Icon name={icons[i % icons.length]} size={24} /></span>
          <h3>{tr(x.title)}</h3>
          <p>{tr(x.description)}</p>
        </div>
      ))}
    </div>
  );
}

// يظهر فقط عند وجود آراء / Only rendered when there are testimonials
export function Testimonials() {
  const { tr, t } = useI18n();
  const { settings: s } = useSite();
  const list = (s?.testimonials || []).filter((x) => tr(x.quote));
  if (!list.length) return null;
  return (
    <section className="v-section">
      <div className="v-container">
        <SectionHead title={t('v.testimonialsTitle')} />
        <div className="v-testimonials">
          {list.map((x, i) => (
            <figure key={i} className="v-testi reveal">
              <Icon name="quote" size={30} className="v-quote-ic" />
              <div className="v-stars" aria-label={`${x.rating}/5`}>
                {Array.from({ length: 5 }, (_, k) => <Icon key={k} name="star" size={16} className={k < (x.rating || 5) ? 'on' : ''} />)}
              </div>
              <blockquote>{tr(x.quote)}</blockquote>
              <figcaption>
                {x.avatar ? <img src={assetUrl(x.avatar)} alt="" /> : <span className="v-avatar-ph">{x.name?.[0] || '?'}</span>}
                <span><b>{x.name}</b><small>{tr(x.role)}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  const { t, tr } = useI18n();
  const { settings: s } = useSite();
  const wa = whatsappLink(s?.whatsapp, tr(s?.whatsappMessage));
  return (
    <section className="v-section">
      <div className="v-container">
        <div className="v-cta reveal">
          <h2>{t('v.ctaTitle')}</h2>
          <p>{t('v.ctaSub')}</p>
          <div className="v-cta-btns">
            <Link to="/contact" className="v-btn v-btn-light">{t('v.cta')}</Link>
            {wa && <a href={wa} target="_blank" rel="noreferrer" className="v-btn v-btn-wa"><WhatsAppIcon size={20} /> {t('v.whatsapp')}</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
