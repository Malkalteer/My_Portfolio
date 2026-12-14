import { useRef, useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { api, assetUrl } from '../lib/api.js';
import Markdown from '../components/Markdown.jsx';

// حقل ثنائي اللغة: عربي + إنجليزي جنباً إلى جنب
export function I18nInput({ value = {}, onChange, multiline, markdown, required }) {
  const { t } = useI18n();
  const [mode, setMode] = useState('write');
  const set = (l) => (e) => onChange({ ...value, [l]: e.target.value });
  return (
    <div className="i18n-field">
      {markdown && (
        <div className="seg">
          <button type="button" className={mode === 'write' ? 'on' : ''} onClick={() => setMode('write')}>{t('admin.write')}</button>
          <button type="button" className={mode === 'preview' ? 'on' : ''} onClick={() => setMode('preview')}>{t('admin.preview')}</button>
        </div>
      )}
      <div className="i18n-cols">
        {['ar', 'en'].map((l) => (
          <div key={l} className="i18n-col" dir={l === 'ar' ? 'rtl' : 'ltr'}>
            <span className="lang-badge">{l === 'ar' ? 'ع' : 'EN'}</span>
            {markdown && mode === 'preview' ? (
              <div className="md-preview"><Markdown>{value[l]}</Markdown></div>
            ) : multiline || markdown ? (
              <textarea rows={markdown ? 14 : 3} value={value[l] || ''} onChange={set(l)} className={markdown ? 'mono' : ''} />
            ) : (
              <input value={value[l] || ''} onChange={set(l)} required={required && l === 'en' && !value.ar} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ImageInput({ value, onChange, accept = 'image/*' }) {
  const { t } = useI18n();
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const pick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true); setErr('');
    try { onChange((await api.upload(file)).url); } catch (x) { setErr(x.message); }
    setBusy(false);
    e.target.value = '';
  };
  return (
    <div className="image-input">
      {value && accept.startsWith('image') && <img src={assetUrl(value)} alt="" />}
      <div className="image-row">
        <input dir="ltr" value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="https://... or /uploads/..." />
        <button type="button" className="btn" onClick={() => ref.current?.click()} disabled={busy}>
          {busy ? t('admin.uploading') : `⇪ ${t('admin.upload')}`}
        </button>
        {value && <button type="button" className="btn btn-danger" onClick={() => onChange('')}>✕</button>}
      </div>
      <input ref={ref} type="file" accept={accept} hidden onChange={pick} />
      {err && <p className="err">{err}</p>}
    </div>
  );
}

export function Field({ f, value, onChange }) {
  const { lang } = useI18n();
  const label = f.label[lang];
  let input;
  switch (f.type) {
    case 'i18n': input = <I18nInput value={value} onChange={onChange} required={f.required} />; break;
    case 'i18n-textarea': input = <I18nInput value={value} onChange={onChange} multiline />; break;
    case 'i18n-markdown': input = <I18nInput value={value} onChange={onChange} markdown />; break;
    case 'image': input = <ImageInput value={value} onChange={onChange} />; break;
    case 'tags':
      input = (
        <input dir="ltr" defaultValue={(value || []).join(', ')}
          onBlur={(e) => onChange(e.target.value.split(',').map((x) => x.trim()).filter(Boolean))} />
      );
      break;
    case 'bool':
      return (
        <label className="switch">
          <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          <span className="slider" /> {label}
        </label>
      );
    case 'number': input = <input type="number" dir="ltr" value={value ?? 0} onChange={(e) => onChange(Number(e.target.value))} />; break;
    case 'select':
      input = (
        <select dir={typeof f.options[0] === 'string' ? 'ltr' : 'auto'} value={value} onChange={(e) => onChange(e.target.value)}>
          {f.options.map((o) => (typeof o === 'string'
            ? <option key={o}>{o}</option>
            : <option key={o.value} value={o.value}>{o.label[lang]}</option>))}
        </select>
      );
      break;
    case 'code':
      input = <textarea className="mono code-input" dir="ltr" rows={14} spellCheck="false" value={value || ''} required={f.required}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Tab') {
            e.preventDefault();
            const el = e.target; const s = el.selectionStart;
            const v = `${el.value.slice(0, s)}  ${el.value.slice(el.selectionEnd)}`;
            onChange(v); requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = s + 2; });
          }
        }} />;
      break;
    default:
      input = <input type={f.type === 'url' ? 'url' : 'text'} dir={f.ltr || f.type === 'url' ? 'ltr' : 'auto'} value={value || ''} onChange={(e) => onChange(e.target.value)} />;
  }
  return (
    <div className="field">
      <label className="field-label">{label}{f.required && <b> *</b>}</label>
      {input}
      {f.hint && <small className="muted">{f.hint[lang]}</small>}
    </div>
  );
}
