import { useI18n } from '../i18n/I18nContext.jsx';
import { useSite } from '../lib/SiteContext.jsx';
import { whatsappLink } from '../lib/categories.js';
import { WhatsAppIcon } from './Icon.jsx';

// زر واتساب عائم — يظهر فقط إذا أُضيف الرقم من لوحة التحكم
export default function WhatsAppButton() {
  const { t, tr } = useI18n();
  const { settings: s } = useSite();
  const href = whatsappLink(s?.whatsapp, tr(s?.whatsappMessage));
  if (!href) return null;
  return (
    <a className="wa-float" href={href} target="_blank" rel="noreferrer" aria-label={t('v.whatsapp')} title={t('v.whatsapp')}>
      <WhatsAppIcon />
    </a>
  );
}
