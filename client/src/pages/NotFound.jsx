import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="page notfound" dir="ltr">
      <pre className="big404">404</pre>
      <p className="err">Error: ENOENT — no such file or directory</p>
      <p>{t('common.notFound')}</p>
      <Link className="btn btn-primary" to="/">cd ~ — {t('common.home')}</Link>
    </div>
  );
}
