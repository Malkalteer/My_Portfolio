import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import CodeBlock from '../components/CodeBlock.jsx';
import Loading from '../components/Loading.jsx';

export default function Snippets() {
  const { t, tr } = useI18n();
  const { data, loading } = useFetch('/snippets?limit=200');
  const [q, setQ] = useState('');
  const [lang, setLang] = useState('');
  const items = data?.items || [];
  const langs = [...new Set(items.map((s) => s.language).filter(Boolean))];
  const shown = items.filter((s) =>
    (!lang || s.language === lang) &&
    (!q || `${tr(s.title)} ${tr(s.description)} ${s.code} ${s.tags?.join(' ')}`.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="page">
      <h1 className="page-title"><span className="hash">#</span> {t('snippets.title')}</h1>
      <div className="toolbar">
        <div className="search"><span>⌕</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('snippets.search')} /></div>
        <div className="filters">
          {langs.map((x) => <button key={x} className={`chip ${lang === x ? 'active' : ''}`} onClick={() => setLang(lang === x ? '' : x)}>{x}</button>)}
        </div>
      </div>
      {loading ? <Loading /> : shown.length ? (
        <div className="snippets">
          {shown.map((s) => (
            <section key={s._id} className="snippet" id={s.slug}>
              <h3>{tr(s.title)}</h3>
              {tr(s.description) && <p className="muted">{tr(s.description)}</p>}
              <CodeBlock code={s.code} language={s.language} />
              <div className="tags">{s.tags?.map((x) => <span key={x} className="tag">#{x}</span>)}</div>
            </section>
          ))}
        </div>
      ) : <p className="empty">// {t('snippets.empty')}</p>}
    </div>
  );
}
