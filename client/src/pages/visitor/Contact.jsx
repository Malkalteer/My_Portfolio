import { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext.jsx';
import { useSite } from '../../lib/SiteContext.jsx';
import { api } from '../../lib/api.js';
import { CATEGORIES, CATEGORY_KEYS, whatsappLink } from '../../lib/categories.js';
import Icon, { WhatsAppIcon } from '../../components/Icon.jsx';

const EMPTY = { name: '', email: '', projectType: '', budget: '', subject: '', body: '', website: '' };

export default function VContact() {
  const { t, tr, lang } = useI18n();
  const { settings: s } = useSite();
  const [f, setF] = useState(EMPTY);
  const [st, setSt] = useState('idle');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const wa = whatsappLink(s?.whatsapp, tr(s?.whatsappMessage));
  const budgets = t('v.budgets');

  const submit = async (e) => {
    e.preventDefault();
    setSt('sending');
    try {
      const type = f.projectType ? CATEGORIES[f.projectType][lang] : '';
      await api.post('/messages', { ...f, projectType: type, subject: f.subject || type });
      setSt('ok'); setF(EMPTY);
    } catch { setSt('fail'); }
  };

  return (
    <section className="v-section v-page-top">
      <div className="v-container v-contact">
        <div className="v-contact-info">
          <span className="v-eyebrow">{t('v.nav.contact')}</span>
          <h1>{t('v.contactTitle')}</h1>
          <p className="v-lead">{t('v.contactSub')}</p>
          {wa && <a href={wa} target="_blank" rel="noreferrer" className="v-btn v-btn-wa v-btn-lg"><WhatsAppIcon size={22} /> {t('v.whatsapp')}</a>}
          {s?.socials?.email && (
            <p className="v-contact-mail"><Icon name="mail" size={18} /> {t('v.orEmail')}: <a href={`mailto:${s.socials.email}`}>{s.socials.email}</a></p>
          )}
          <p className="v-muted"><Icon name="check" size={16} /> {t('v.replyTime')}</p>
        </div>

        <form className="v-form" onSubmit={submit}>
          <div className="v-row">
            <label>{t('contact.name')}<input required maxLength={120} value={f.name} onChange={set('name')} /></label>
            <label>{t('contact.email')}<input required type="email" dir="ltr" value={f.email} onChange={set('email')} /></label>
          </div>
          <div className="v-row">
            <label>{t('v.projectType')}
              <select value={f.projectType} onChange={set('projectType')}>
                <option value="">{t('v.choose')}</option>
                {CATEGORY_KEYS.map((k) => <option key={k} value={k}>{CATEGORIES[k][lang]}</option>)}
              </select>
            </label>
            <label>{t('v.budget')}
              <select value={f.budget} onChange={set('budget')}>
                <option value="">{t('v.choose')}</option>
                {budgets.map((b) => <option key={b}>{b}</option>)}
              </select>
            </label>
          </div>
          <label>{t('contact.body')}<textarea required rows={6} maxLength={5000} value={f.body} onChange={set('body')} /></label>
          <input className="hp" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} aria-hidden="true" />
          <button className="v-btn v-btn-primary v-btn-lg" disabled={st === 'sending'}>
            {st === 'sending' ? t('contact.sending') : t('contact.send')} <Icon name="arrow" size={18} className="flip" />
          </button>
          {st === 'ok' && <p className="v-ok">✓ {t('contact.ok')}</p>}
          {st === 'fail' && <p className="v-err">✗ {t('contact.fail')}</p>}
        </form>
      </div>
    </section>
  );
}
