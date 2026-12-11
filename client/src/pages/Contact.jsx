import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useSite } from '../lib/SiteContext.jsx';
import { api } from '../lib/api.js';

export default function Contact() {
  const { t } = useI18n();
  const { settings: s } = useSite();
  const [f, setF] = useState({ name: '', email: '', subject: '', body: '', website: '' });
  const [st, setSt] = useState('idle');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSt('sending');
    try {
      await api.post('/messages', f);
      setSt('ok');
      setF({ name: '', email: '', subject: '', body: '', website: '' });
    } catch { setSt('fail'); }
  };

  return (
    <div className="page contact">
      <h1 className="page-title"><span className="hash">#</span> {t('contact.title')}</h1>
      <p className="lead">{t('contact.sub')}</p>
      <form className="term-form" onSubmit={submit}>
        <div className="code-head" dir="ltr"><span className="dots"><i /><i /><i /></span><span className="code-lang">contact.sh</span></div>
        <div className="term-form-body">
          <label><span className="t-prompt" dir="ltr">$ name=</span><input required maxLength={120} value={f.name} onChange={set('name')} placeholder={t('contact.name')} /></label>
          <label><span className="t-prompt" dir="ltr">$ email=</span><input required type="email" dir="ltr" value={f.email} onChange={set('email')} placeholder={t('contact.email')} /></label>
          <label><span className="t-prompt" dir="ltr">$ subject=</span><input maxLength={200} value={f.subject} onChange={set('subject')} placeholder={t('contact.subject')} /></label>
          <label className="col"><span className="t-prompt" dir="ltr">$ cat &lt;&lt; EOF</span><textarea required rows={6} maxLength={5000} value={f.body} onChange={set('body')} placeholder={t('contact.body')} /><span className="t-prompt" dir="ltr">EOF</span></label>
          <input className="hp" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} aria-hidden="true" />
          <button className="btn btn-primary" disabled={st === 'sending'}>
            <span dir="ltr">./send.sh</span> — {st === 'sending' ? t('contact.sending') : t('contact.send')}
          </button>
          {st === 'ok' && <p className="ok">✓ {t('contact.ok')}</p>}
          {st === 'fail' && <p className="err">✗ {t('contact.fail')}</p>}
        </div>
      </form>
      {s?.socials?.email && <p className="muted">✉ <a href={`mailto:${s.socials.email}`}>{s.socials.email}</a></p>}
    </div>
  );
}
