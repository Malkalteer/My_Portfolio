import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';

export default function CopyButton({ text, className = '' }) {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  };
  return (
    <button type="button" className={`copy-btn ${done ? 'done' : ''} ${className}`} onClick={copy}>
      {done ? t('snippets.copied') : t('snippets.copy')}
    </button>
  );
}
