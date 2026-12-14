import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useSite } from '../lib/SiteContext.jsx';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

const LINKS = [
  { to: '/', key: 'home' },
  { to: '/projects', key: 'work' },
  { to: '/services', key: 'services' },
  { to: '/about', key: 'about' },
  { to: '/blog', key: 'blog' },
];

export default function VisitorLayout() {
  const { t, tr, lang, toggleLang, theme, toggleTheme, toggleMode } = useI18n();
  const { settings: s } = useSite();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const socials = Object.entries(s?.socials || {}).filter(([, v]) => v);

  return (
    <div className="v-app">
      <header className={`v-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="v-container v-header-in">
          <Link to="/" className="v-brand">
            <Logo size={30} />
            <span>{s?.siteName || 'AL-TEER'}</span>
          </Link>
          <nav className={`v-nav ${open ? 'open' : ''}`}>
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}>{t(`v.nav.${l.key}`)}</NavLink>
            ))}
            <Link to="/contact" className="v-btn v-btn-primary v-nav-cta">{t('v.cta')}</Link>
          </nav>
          <div className="v-tools">
            <button className="v-icon-btn" onClick={toggleLang} title="Language">{lang === 'ar' ? 'EN' : 'ع'}</button>
            <button className="v-icon-btn" onClick={toggleTheme} title="Theme"><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} /></button>
            <button className="v-icon-btn v-dev-btn" onClick={toggleMode} title={t('v.devModeHint')}>
              <Icon name="code" size={18} /><span>{t('v.devMode')}</span>
            </button>
            <Link to="/contact" className="v-btn v-btn-primary v-head-cta">{t('v.cta')}</Link>
            <button className="v-icon-btn v-burger" onClick={() => setOpen((o) => !o)} aria-label="menu">
              <Icon name={open ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="v-main"><Outlet /></main>

      <footer className="v-footer">
        <div className="v-container v-footer-grid">
          <div>
            <Link to="/" className="v-brand"><Logo size={34} /><span>{s?.siteName || 'AL-TEER'}</span></Link>
            <p className="v-muted">{tr(s?.bio)}</p>
            <div className="v-socials">
              {socials.map(([k, v]) => (
                <a key={k} href={k === 'email' ? `mailto:${v}` : v} target="_blank" rel="noreferrer" aria-label={k} title={k}>
                  <Icon name={k} size={18} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4>{t('v.quickLinks')}</h4>
            {[...LINKS.slice(1), { to: '/contact', key: 'contact' }].map((l) => <Link key={l.to} to={l.to}>{t(`v.nav.${l.key}`)}</Link>)}
          </div>
          <div>
            <h4>{t('v.forDevs')}</h4>
            <Link to="/snippets">{t('v.snippets')}</Link>
            <button className="v-link-btn" onClick={toggleMode}>&lt;/&gt; {t('v.devMode')}</button>
          </div>
        </div>
        <div className="v-container v-copy">© {new Date().getFullYear()} {s?.siteName || 'AL-TEER'} — {t('v.rights')}</div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
