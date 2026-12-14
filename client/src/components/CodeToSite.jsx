import { useEffect, useMemo, useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';

/**
 * مشهد متحرك: كود يُكتب في جهة، وموقع حقيقي يتشكّل في الجهة الأخرى.
 * Animated scene: code is typed on one side while a website builds itself on the other.
 */
export default function CodeToSite() {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const txt = ar
    ? { brand: 'متجري', h1: 'منتجات تحبها', p: 'توصيل سريع لكل المدن', btn: 'تسوّق الآن', live: 'الموقع يعمل الآن', links: ['الرئيسية', 'المنتجات', 'تواصل'] }
    : { brand: 'MyStore', h1: 'Products you love', p: 'Fast delivery everywhere', btn: 'Shop now', live: 'Your site is live', links: ['Home', 'Shop', 'Contact'] };

  const lines = useMemo(() => [
    { code: `<Navbar logo="${txt.brand}" />`, stage: 1 },
    { code: `<Hero>`, stage: 1 },
    { code: `  <h1>${txt.h1}</h1>`, stage: 2 },
    { code: `  <p>${txt.p}</p>`, stage: 3 },
    { code: `  <Button>${txt.btn}</Button>`, stage: 4 },
    { code: `</Hero>`, stage: 4 },
    { code: `<Products items={3} />`, stage: 5 },
    { code: `deploy() // 🚀`, stage: 6 },
  ], [txt.brand, txt.h1, txt.p, txt.btn]);

  const [pos, setPos] = useState({ line: 0, ch: 0 });
  const [stage, setStage] = useState(0);

  useEffect(() => { setPos({ line: 0, ch: 0 }); setStage(0); }, [lang]);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setPos({ line: lines.length, ch: 0 }); setStage(6); return undefined;
    }
    let id;
    if (pos.line >= lines.length) {
      id = setTimeout(() => { setPos({ line: 0, ch: 0 }); setStage(0); }, 4200);
    } else if (pos.ch < lines[pos.line].code.length) {
      id = setTimeout(() => setPos((p) => ({ ...p, ch: p.ch + 1 })), 38);
    } else {
      setStage((s) => Math.max(s, lines[pos.line].stage));
      id = setTimeout(() => setPos((p) => ({ line: p.line + 1, ch: 0 })), 260);
    }
    return () => clearTimeout(id);
  }, [pos, lines]);

  const show = (n) => (stage >= n ? 'on' : '');

  return (
    <div className="c2s" aria-label="code becomes a website">
      {/* المحرر / Editor */}
      <div className="c2s-editor" dir="ltr">
        <div className="c2s-bar"><span className="dots"><i /><i /><i /></span><span>App.jsx</span></div>
        <pre className="c2s-code">
          {lines.map((l, i) => {
            if (i > pos.line) return null;
            const text = i < pos.line ? l.code : l.code.slice(0, pos.ch);
            return (
              <div key={i} className="c2s-line">
                <span className="c2s-ln">{i + 1}</span>
                <Highlight text={text} />
                {i === pos.line && <span className="c2s-caret">▍</span>}
              </div>
            );
          })}
        </pre>
      </div>

      {/* المتصفح / Browser */}
      <div className="c2s-browser">
        <div className="c2s-url" dir="ltr">
          <span className="dots"><i /><i /><i /></span>
          <span className="c2s-addr">🔒 {ar ? 'mystore.com' : 'mystore.com'}</span>
        </div>
        <div className="c2s-page">
          <div className={`c2s-nav pop ${show(1)}`}>
            <b>{txt.brand}</b>
            <span>{txt.links.map((x) => <i key={x}>{x}</i>)}</span>
          </div>
          <div className={`c2s-hero pop ${show(1)}`}>
            <h4 className={`pop ${show(2)}`}>{txt.h1}</h4>
            <p className={`pop ${show(3)}`}>{txt.p}</p>
            <span className={`c2s-btn pop ${show(4)}`}>{txt.btn}</span>
          </div>
          <div className="c2s-cards">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`c2s-card pop ${show(5)}`} style={{ transitionDelay: `${i * 120}ms` }}>
                <span className={`c2s-img g${i}`} />
                <span className="c2s-l1" /><span className="c2s-l2" />
              </div>
            ))}
          </div>
          <div className={`c2s-live pop ${show(6)}`}>✓ {txt.live}</div>
        </div>
      </div>
    </div>
  );
}

// تلوين بسيط للكود / Minimal syntax colouring
function Highlight({ text }) {
  const parts = text.split(/(<\/?[A-Za-z0-9]+|\/?>|"[^"]*"?|\{[^}]*\}?|\/\/.*$|deploy)/g);
  return parts.map((p, i) => {
    if (!p) return null;
    let c = '';
    if (/^<\/?[A-Za-z]/.test(p) || /^\/?>$/.test(p)) c = 'tk-tag';
    else if (p.startsWith('"')) c = 'tk-str';
    else if (p.startsWith('{')) c = 'tk-num';
    else if (p.startsWith('//')) c = 'tk-com';
    else if (p === 'deploy') c = 'tk-fn';
    return <span key={i} className={c}>{p}</span>;
  });
}
