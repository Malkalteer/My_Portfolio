import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useSite } from '../lib/SiteContext.jsx';
import Logo from './Logo.jsx';

// كل صفحة تظهر كـ "ملف" في تبويبات المحرر / Each page is a "file" tab
const TABS = [
  { to: '/', key: 'home', file: 'home.jsx', icon: '⚛', color: '#61dafb' },
  { to: '/about', key: 'about', file: 'about.json', icon: '{}', color: '#f1e05a' },
  { to: '/projects', key: 'projects', file: 'projects/', icon: '▤', color: '#c792ea' },
  { to: '/services', key: 'services', file: 'services.json', icon: '{}', color: '#ffcb6b', label: 'v.nav.services' },
  { to: '/blog', key: 'blog', file: 'blog.md', icon: 'M↓', color: '#82aaff' },
  { to: '/snippets', key: 'snippets', file: 'snippets.js', icon: 'JS', color: '#f7df1e' },
  { to: '/contact', key: 'contact', file: 'contact.sh', icon: '$_', color: '#00ff9c' },
];

export default function Layout() {
  const { t, lang, toggleLang, theme, toggleTheme, toggleMode } = useI18n();
  const { settings } = useSite();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);

  useEffect(() => { setMenu(false); window.scrollTo(0, 0); }, [pathname]);

  const current = TABS.find((x) => (x.to === '/' ? pathname === '/' : pathname.startsWith(x.to))) || TABS[0];
  const crumbs = pathname.split('/').filter(Boolean);

  return (
    <div className="app">
      <header className="titlebar">
        <NavLink to="/" className="brand">
          <Logo size={26} />
          <span className="brand-name" dir="ltr">{settings?.siteName || 'AL-TEER'}<span className="blink">_</span></span>
        </NavLink>
        <span className="titlebar-path" dir="ltr">~/alteer/{current.file}</span>
        <div className="titlebar-actions">
          <button className="chip chip-mode" onClick={toggleMode} title={t('v.visitorMode')}>👁 <span className="sb-hide">{t('v.visitorMode')}</span></button>
          <button className="chip" onClick={toggleLang} title="Language">{lang === 'ar' ? 'EN' : 'ع'}</button>
          <button className="chip" onClick={toggleTheme} title="Theme">{theme === 'dark' ? '☀' : '☾'}</button>
          <button className="chip menu-btn" onClick={() => setMenu((m) => !m)} aria-label="menu">≡</button>
        </div>
      </header>

      <nav className={`tabs ${menu ? 'open' : ''}`}>
        {TABS.map((tab) => (
          <NavLink key={tab.to} to={tab.to} end={tab.to === '/'} className="tab">
            <span className="tab-icon" style={{ color: tab.color }}>{tab.icon}</span>
            <span className="tab-file" dir="ltr">{tab.file}</span>
            <span className="tab-label">{t(tab.label || `nav.${tab.key}`)}</span>
          </NavLink>
        ))}
      </nav>

      <div className="breadcrumbs" dir="ltr">
        alteer {crumbs.length ? crumbs.map((c) => <span key={c}> › {decodeURIComponent(c)}</span>) : <span> › home</span>}
      </div>

      <main className="main">
        <Outlet />
      </main>

      <footer className="statusbar" dir="ltr">
        <span className="sb-item sb-branch">⎇ main</span>
        <span className="sb-item">✓ 0 errors</span>
        <span className="sb-item sb-hide">© {new Date().getFullYear()} {settings?.siteName || 'AL-TEER'}</span>
        <span className="sb-spacer" />
        <span className="sb-item sb-hide">{t('footer.built')}</span>
        <span className="sb-item">UTF-8</span>
        <button className="sb-item" onClick={toggleLang}>{lang === 'ar' ? 'RTL · العربية' : 'LTR · English'}</button>
      </footer>
    </div>
  );
}
