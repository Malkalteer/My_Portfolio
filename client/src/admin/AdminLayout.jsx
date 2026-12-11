import { useState } from 'react';
import { Navigate, NavLink, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext.jsx';
import { useI18n } from '../i18n/I18nContext.jsx';
import Logo from '../components/Logo.jsx';
import Loading from '../components/Loading.jsx';

const NAV = [
  { to: '/admin', key: 'overview', icon: '◉', end: true },
  { to: '/admin/projects', key: 'projects', icon: '▤' },
  { to: '/admin/posts', key: 'posts', icon: '✎' },
  { to: '/admin/snippets', key: 'snippets', icon: '</>' },
  { to: '/admin/messages', key: 'messages', icon: '✉' },
  { to: '/admin/settings', key: 'settings', icon: '⚙' },
];

export default function AdminLayout() {
  const { user, ready, logout } = useAuth();
  const { t, lang, toggleLang, theme, toggleTheme } = useI18n();
  const [open, setOpen] = useState(false);
  if (!ready) return <Loading />;
  if (!user) return <Navigate to="/admin/login" replace />;

  return (
    <div className="admin">
      <aside className={`admin-side ${open ? 'open' : ''}`}>
        <Link to="/admin" className="admin-brand"><Logo size={28} /> <span dir="ltr">AL-TEER<small>/admin</small></span></Link>
        <nav onClick={() => setOpen(false)}>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className="admin-link">
              <span className="ic">{n.icon}</span> {t(`admin.${n.key}`)}
            </NavLink>
          ))}
        </nav>
        <div className="admin-side-foot">
          <a href="/" target="_blank" rel="noreferrer" className="admin-link">↗ {t('admin.viewSite')}</a>
          <button className="admin-link" onClick={logout}>⏻ {t('admin.logout')}</button>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-top">
          <button className="chip menu-btn" onClick={() => setOpen((o) => !o)}>≡</button>
          <span className="muted" dir="ltr">root@alteer:~/dashboard# <span className="accent">{user.email}</span></span>
          <span className="sb-spacer" />
          <button className="chip" onClick={toggleLang}>{lang === 'ar' ? 'EN' : 'ع'}</button>
          <button className="chip" onClick={toggleTheme}>{theme === 'dark' ? '☀' : '☾'}</button>
        </header>
        <div className="admin-content"><Outlet /></div>
      </div>
    </div>
  );
}
