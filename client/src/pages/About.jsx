import { useI18n } from '../i18n/I18nContext.jsx';
import { useSite } from '../lib/SiteContext.jsx';
import { assetUrl } from '../lib/api.js';
import Markdown from '../components/Markdown.jsx';
import Loading from '../components/Loading.jsx';

export default function About() {
  const { t, tr } = useI18n();
  const { settings: s } = useSite();
  if (!s) return <Loading />;

  const groups = (s.skills || []).reduce((acc, sk) => ((acc[sk.category || 'other'] ||= []).push(sk), acc), {});
  const socials = Object.entries(s.socials || {}).filter(([, v]) => v);
  const q = (v) => <span className="str">"{v}"</span>;

  return (
    <div className="page about">
      <h1 className="page-title"><span className="hash">#</span> {t('nav.about')}</h1>

      <div className="about-grid">
        <div className="code-wrap obj" dir="ltr">
          <div className="code-head"><span className="dots"><i /><i /><i /></span><span className="code-lang">about.js</span></div>
          <pre className="obj-pre">
            <span className="kw">const</span> <span className="var">me</span> = {'{'}{'\n'}
            {'  '}name: {q(tr(s.name))},{'\n'}
            {'  '}role: {q(tr(s.role))},{'\n'}
            {tr(s.location) && <>{'  '}location: {q(tr(s.location))},{'\n'}</>}
            {'  '}stack: [{(s.skills || []).slice(0, 5).map((x, i) => <span key={x.name}>{i ? ', ' : ''}{q(x.name)}</span>)}],{'\n'}
            {'  '}available: <span className="kw">{String(!!s.availableForWork)}</span>,{'\n'}
            {'  '}coffee: <span className="num">Infinity</span>,{'\n'}
            {'}'};
          </pre>
        </div>
        <div className="about-text">
          {s.avatar && <img src={assetUrl(s.avatar)} alt="" className="avatar" />}
          <Markdown>{tr(s.about) || tr(s.bio)}</Markdown>
          {s.cvUrl && <a className="btn btn-primary" href={assetUrl(s.cvUrl)} target="_blank" rel="noreferrer">⬇ CV</a>}
        </div>
      </div>

      {!!s.skills?.length && (
        <section className="section">
          <h2><span className="hash">#</span> {t('sections.skills')}</h2>
          <div className="npm" dir="ltr">
            <div className="t-line"><span className="t-prompt">$ </span>npm list --skills</div>
            <div className="muted">alteer@{new Date().getFullYear()}.0.0</div>
            {Object.entries(groups).map(([cat, list], gi, arr) => (
              <div key={cat} className="npm-group">
                <div className="dir">{gi === arr.length - 1 ? '└──' : '├──'} {cat}/</div>
                {list.map((sk, i) => (
                  <div key={sk.name} className="skill-row">
                    <span className="tree">{gi === arr.length - 1 ? '    ' : '│   '}{i === list.length - 1 ? '└──' : '├──'}</span>
                    <span className="skill-name">{sk.name}</span>
                    <span className="bar"><span style={{ width: `${sk.level}%` }} /></span>
                    <span className="num">{sk.level}%</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {!!socials.length && (
        <div className="socials">
          {socials.map(([k, v]) => (
            <a key={k} href={k === 'email' ? `mailto:${v}` : v} target="_blank" rel="noreferrer" className="chip">
              {k}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
