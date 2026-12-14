import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { api } from '../lib/api.js';
import { useSite } from '../lib/SiteContext.jsx';
import { I18nInput, ImageInput } from './fields.jsx';
import Loading from '../components/Loading.jsx';
import RepeatList from './RepeatList.jsx';
import { ICON_NAMES } from '../components/Icon.jsx';

const lbl = (ar, en) => ({ ar, en });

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
          <h2>{L('الواجهة الرئيسية (الوضع العادي)', 'Home hero (normal mode)')}</h2>
          <div className="field"><label className="field-label">{L('العنوان الكبير', 'Headline')}</label><I18nInput value={s.headline} onChange={(v) => set('headline', v)} /></div>
          <div className="field"><label className="field-label">{L('النص تحت العنوان', 'Sub-headline')}</label><I18nInput multiline value={s.subheadline} onChange={(v) => set('subheadline', v)} /></div>
        </section>

        <section className="panel fields">
          <h2>{L('واتساب', 'WhatsApp')}</h2>
          <div className="field">
            <label className="field-label">{L('رقم واتساب (بالصيغة الدولية بدون + أو 00)', 'WhatsApp number (international, no + or 00)')}</label>
            <input dir="ltr" placeholder="9665XXXXXXXX" value={s.whatsapp || ''} onChange={(e) => set('whatsapp', e.target.value)} />
            <small className="muted">{L('اتركه فارغاً لإخفاء زر واتساب', 'Leave empty to hide the WhatsApp button')}</small>
          </div>
          <div className="field"><label className="field-label">{L('الرسالة الجاهزة', 'Pre-filled message')}</label><I18nInput value={s.whatsappMessage} onChange={(v) => set('whatsappMessage', v)} /></div>
        </section>

        <section className="panel fields">
          <h2>{L('خدماتي', 'Services')}</h2>
          <RepeatList
            items={s.services} onChange={(v) => set('services', v)} iconNames={ICON_NAMES}
            addLabel={L('إضافة خدمة', 'Add service')}
            newItem={() => ({ icon: 'web', title: { ar: '', en: '' }, description: { ar: '', en: '' } })}
            fields={[
              { name: 'icon', type: 'icon', label: lbl('الأيقونة', 'Icon'), wide: true },
              { name: 'title', type: 'i18n', label: lbl('اسم الخدمة', 'Title'), wide: true },
              { name: 'description', type: 'i18n-textarea', label: lbl('الوصف', 'Description'), wide: true },
            ]}
          />
        </section>

        <section className="panel fields">
          <h2>{L('الأرقام', 'Stats')}</h2>
          <RepeatList
            items={s.stats} onChange={(v) => set('stats', v)}
            addLabel={L('إضافة رقم', 'Add stat')}
            newItem={() => ({ value: 0, suffix: '+', label: { ar: '', en: '' } })}
            fields={[
              { name: 'value', type: 'number', label: lbl('الرقم', 'Value') },
              { name: 'suffix', type: 'text', label: lbl('بعد الرقم (+ أو %)', 'Suffix (+ or %)'), ltr: true },
              { name: 'label', type: 'i18n', label: lbl('الوصف', 'Label'), wide: true },
            ]}
          />
        </section>

        <section className="panel fields">
          <h2>{L('خطوات العمل', 'Process steps')}</h2>
          <RepeatList
            items={s.process} onChange={(v) => set('process', v)}
            addLabel={L('إضافة خطوة', 'Add step')}
            newItem={() => ({ title: { ar: '', en: '' }, description: { ar: '', en: '' } })}
            fields={[
              { name: 'title', type: 'i18n', label: lbl('العنوان', 'Title'), wide: true },
              { name: 'description', type: 'i18n-textarea', label: lbl('الوصف', 'Description'), wide: true },
            ]}
          />
        </section>

        <section className="panel fields">
          <h2>{L('آراء العملاء', 'Testimonials')}</h2>
          <small className="muted">{L('القسم يظهر في الموقع تلقائياً عند إضافة أول رأي', 'The section appears on the site once you add the first one')}</small>
          <RepeatList
            items={s.testimonials} onChange={(v) => set('testimonials', v)}
            addLabel={L('إضافة رأي', 'Add testimonial')}
            newItem={() => ({ name: '', role: { ar: '', en: '' }, quote: { ar: '', en: '' }, avatar: '', rating: 5 })}
            fields={[
              { name: 'name', type: 'text', label: lbl('اسم العميل', 'Client name') },
              { name: 'rating', type: 'rating', label: lbl('التقييم', 'Rating') },
              { name: 'role', type: 'i18n', label: lbl('الصفة / الشركة', 'Role / company'), wide: true },
              { name: 'quote', type: 'i18n-textarea', label: lbl('ماذا قال', 'Quote'), wide: true },
              { name: 'avatar', type: 'image', label: lbl('الصورة (اختياري)', 'Photo (optional)'), wide: true },
            ]}
          />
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
