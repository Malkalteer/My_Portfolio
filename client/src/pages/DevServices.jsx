import { useI18n } from '../i18n/I18nContext.jsx';
import { useSite } from '../lib/SiteContext.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import Loading from '../components/Loading.jsx';

// خدماتي في وضع المبرمج: ملف JSON / Services as JSON in developer mode
export default function DevServices() {
  const { tr, t } = useI18n();
  const { settings: s } = useSite();
  if (!s) return <Loading />;
  const data = (s.services || []).map((x) => ({ service: tr(x.title), description: tr(x.description) }));
  return (
    <div className="page">
      <h1 className="page-title"><span className="hash">#</span> {t('v.nav.services')}</h1>
      <CodeBlock language="json" code={JSON.stringify(data, null, 2)} />
    </div>
  );
}
