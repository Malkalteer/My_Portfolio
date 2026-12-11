import { useI18n } from '../i18n/I18nContext.jsx';

export default function Loading() {
  const { t } = useI18n();
  return <div className="loading" dir="ltr"><span className="spinner">⠋</span> <span>{t('common.loading')}</span></div>;
}
