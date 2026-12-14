import { useI18n } from '../i18n/I18nContext.jsx';
import { I18nInput, ImageInput } from './fields.jsx';
import Icon from '../components/Icon.jsx';

/**
 * محرر قوائم قابلة للتكرار (خدمات، أرقام، خطوات، آراء)
 * Generic repeatable-list editor.
 * fields: [{ name, type: 'i18n'|'i18n-textarea'|'text'|'number'|'icon'|'image'|'rating', label:{ar,en}, options }]
 */
export default function RepeatList({ items = [], onChange, fields, newItem, addLabel, iconNames = [] }) {
  const { lang } = useI18n();
  const update = (i, k, v) => onChange(items.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const copy = [...items];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    onChange(copy);
  };

  return (
    <div className="repeat">
      {items.map((it, i) => (
        <div key={i} className="repeat-item">
          <div className="repeat-head">
            <span className="muted" dir="ltr">#{i + 1}</span>
            <span className="sb-spacer" />
            <button type="button" className="icon-btn" onClick={() => move(i, -1)} title="↑">↑</button>
            <button type="button" className="icon-btn" onClick={() => move(i, 1)} title="↓">↓</button>
            <button type="button" className="icon-btn danger" onClick={() => onChange(items.filter((_, j) => j !== i))}>✕</button>
          </div>
          <div className="repeat-fields">
            {fields.map((f) => {
              const v = it[f.name];
              let input;
              if (f.type === 'i18n') input = <I18nInput value={v || {}} onChange={(x) => update(i, f.name, x)} />;
              else if (f.type === 'i18n-textarea') input = <I18nInput multiline value={v || {}} onChange={(x) => update(i, f.name, x)} />;
              else if (f.type === 'image') input = <ImageInput value={v} onChange={(x) => update(i, f.name, x)} />;
              else if (f.type === 'number') input = <input type="number" dir="ltr" value={v ?? 0} onChange={(e) => update(i, f.name, Number(e.target.value))} />;
              else if (f.type === 'rating') {
                input = (
                  <div className="rating-input" dir="ltr">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button type="button" key={n} className={n <= (v || 5) ? 'on' : ''} onClick={() => update(i, f.name, n)}>★</button>
                    ))}
                  </div>
                );
              } else if (f.type === 'icon') {
                input = (
                  <div className="icon-picker">
                    {iconNames.map((n) => (
                      <button type="button" key={n} className={v === n ? 'on' : ''} onClick={() => update(i, f.name, n)} title={n}>
                        <Icon name={n} size={20} />
                      </button>
                    ))}
                  </div>
                );
              } else input = <input dir={f.ltr ? 'ltr' : 'auto'} value={v || ''} onChange={(e) => update(i, f.name, e.target.value)} />;
              return (
                <div key={f.name} className={`field ${f.wide ? 'wide' : ''}`}>
                  <label className="field-label">{f.label[lang]}</label>
                  {input}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <button type="button" className="btn" onClick={() => onChange([...items, newItem()])}>+ {addLabel}</button>
    </div>
  );
}
