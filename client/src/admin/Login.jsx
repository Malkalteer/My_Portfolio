import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext.jsx';
import { useI18n } from '../i18n/I18nContext.jsx';
import Logo from '../components/Logo.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const { t } = useI18n();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr('');
    try { await login(email, password); nav('/admin'); } catch (x) { setErr(x.status === 401 ? t('admin.badLogin') : x.message); }
    setBusy(false);
  };

  return (
    <div className="login-wrap">
      <form className="login term-form" onSubmit={submit}>
        <div className="code-head" dir="ltr"><span className="dots"><i /><i /><i /></span><span className="code-lang">ssh admin@alteer</span></div>
        <div className="term-form-body">
          <div className="login-logo"><Logo variant="logo" size={120} /></div>
          <h1>{t('admin.login')}</h1>
          <label><span className="t-prompt" dir="ltr">login:</span><input dir="ltr" type="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('admin.email')} /></label>
          <label><span className="t-prompt" dir="ltr">password:</span><input dir="ltr" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" /></label>
          <button className="btn btn-primary" disabled={busy}>{busy ? '...' : t('admin.signIn')} ⏎</button>
          {err && <p className="err" dir="auto">✗ {err}</p>}
        </div>
      </form>
    </div>
  );
}
