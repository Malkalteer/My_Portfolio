import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { api } from '../lib/api.js';
import { useSite } from '../lib/SiteContext.jsx';
import { I18nInput, ImageInput } from './fields.jsx';
import Loading from '../components/Loading.jsx';

const SOCIALS = ['github', 'linkedin', 'twitter', 'youtube', 'email', 'website'];

export default function Settings() {
  const { t, lang } = useI18n();
  const { reload } = useSite();
  const [s, setS] = useState(null);
  const [status, setStatus] = useState('');
  const [err, setErr] = useState('');
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '' });
  const [pwMsg, setPwMsg] = useState('');

  useEffect(() => { api.get('/settings').then(setS); }, []);
  if (!s) return <Loading />;
  const set = (k, v) => setS((x) => ({ ...x, [k]: v }));
  const L = (ar, en) => (lang === 'ar' ? ar : en);

  const save = async (e) => {
    e.preventDefault();
    setStatus('saving'); setErr('');
    try { setS(await api.put('/settings', s)); reload(); setStatus('saved'); setTimeout(() => setStatus(''), 1800); }
    catch (x) { setErr(x.message); setStatus(''); }
  };
  const changePw = async (e) => {
    e.preventDefault();
    try { await api.put('/auth/password', pw); setPwMsg(`✓ ${t('admin.saved')}`); setPw({ currentPassword: '', newPassword: '' }); }
    catch (x) { setPwMsg(`✗ ${x.message}`); }
  };
  const setSkill = (i, k, v) => set('skills', s.skills.map((x, j) => (j === i ? { ...x, [k]: v } : x)));

  return (
    <div>
      <form onSubmit={save}>
        <div className="admin-head sticky">
          <h1 className="admin-h1">{t('admin.settings')}</h1>
          <span className="sb-spacer" />
          {status === 'saved' && <span className="ok">{t('admin.saved')}</span>}
          <button className="btn btn-primary" disabled={status === 'saving'}>{status === 'saving' ? t('admin.saving') : `💾 ${t('admin.save')}`}</button>
        </div>
        {err && <p className="err">✗ {err}</p>}

        <section className="panel fields">
          <h2>{t('admin.profile')}</h2>
          <div className="field"><label className="field-label">{L('اسم الموقع', 'Site name')}</label><input dir="ltr" value={s.siteName} onChange={(e) => set('siteName', e.target.value)} /></div>
          <div className="field"><label className="field-label">{L('الاسم', 'Name')}</label><I18nInput value={s.name} onChange={(v) => set('name', v)} /></div>
          <div className="field"><label className="field-label">{L('المسمى الوظيفي', 'Role')}</label><I18nInput value={s.role} onChange={(v) => set('role', v)} /></div>
          <div className="field"><label className="field-label">{L('نبذة قصيرة (الرئيسية)', 'Short bio (home)')}</label><I18nInput multiline value={s.bio} onChange={(v) => set('bio', v)} /></div>
          <div className="field"><label className="field-label">{L('صفحة "عنّي" (Markdown)', 'About page (Markdown)')}</label><I18nInput markdown value={s.about} onChange={(v) => set('about', v)} /></div>
          <div className="field"><label className="field-label">{L('الموقع الجغرافي', 'Location')}</label><I18nInput value={s.location} onChange={(v) => set('location', v)} /></div>
          <div className="field"><label className="field-label">{L('الصورة الشخصية', 'Avatar')}</label><ImageInput value={s.avatar} onChange={(v) => set('avatar', v)} /></div>
          <div className="field"><label className="field-label">{L('السيرة الذاتية (PDF)', 'CV (PDF)')}</label><ImageInput accept=".pdf,image/*" value={s.cvUrl} onChange={(v) => set('cvUrl', v)} /></div>
          <label className="switch"><input type="checkbox" checked={s.availableForWork} onChange={(e) => set('availableForWork', e.target.checked)} /><span className="slider" /> {L('متاح للعمل', 'Available for work')}</label>
        </section>

        <section className="panel fields">
          <h2>{t('admin.skillsEditor')}</h2>
          {s.skills.map((sk, i) => (
            <div key={i} className="skill-edit" dir="ltr">
              <input placeholder="React" value={sk.name} onChange={(e) => setSkill(i, 'name', e.target.value)} />
              <input placeholder="frontend" value={sk.category} onChange={(e) => setSkill(i, 'category', e.target.value)} />
              <input type="range" min="0" max="100" value={sk.level} onChange={(e) => setSkill(i, 'level', Number(e.target.value))} />
              <span className="num">{sk.level}%</span>
              <button type="button" className="icon-btn danger" onClick={() => set('skills', s.skills.filter((_, j) => j !== i))}>✕</button>
            </div>
          ))}
          <button type="button" className="btn" onClick={() => set('skills', [...s.skills, { name: '', level: 80, category: 'other' }])}>+ {t('admin.addSkill')}</button>
        </section>

        <section className="panel fields">
          <h2>{t('admin.socials')}</h2>
          {SOCIALS.map((k) => (
            <div key={k} className="field inline"><label className="field-label" dir="ltr">{k}</label>
              <input dir="ltr" value={s.socials?.[k] || ''} onChange={(e) => set('socials', { ...s.socials, [k]: e.target.value })} placeholder={k === 'email' ? 'you@example.com' : 'https://'} />
            </div>
          ))}
        </section>

        <section className="panel fields">
          <h2>{t('admin.seo')}</h2>
          <div className="field"><label className="field-label">{L('وصف الموقع', 'Meta description')}</label><I18nInput multiline value={s.seo?.description} onChange={(v) => set('seo', { ...s.seo, description: v })} /></div>
          <div className="field"><label className="field-label">{L('كلمات مفتاحية', 'Keywords')}</label><input dir="ltr" value={s.seo?.keywords || ''} onChange={(e) => set('seo', { ...s.seo, keywords: e.target.value })} /></div>
        </section>
      </form>

      <form className="panel fields" onSubmit={changePw}>
        <h2>{t('admin.changePassword')}</h2>
        <div className="field"><label className="field-label">{t('admin.currentPassword')}</label><input type="password" dir="ltr" required value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /></div>
        <div className="field"><label className="field-label">{t('admin.newPassword')}</label><input type="password" dir="ltr" required minLength={8} value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /></div>
        <button className="btn">{t('admin.save')}</button> {pwMsg && <span className={pwMsg.startsWith('✓') ? 'ok' : 'err'}>{pwMsg}</span>}
      </form>
    </div>
  );
}
