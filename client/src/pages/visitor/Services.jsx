import { useI18n } from '../../i18n/I18nContext.jsx';
import { useSite } from '../../lib/SiteContext.jsx';
import { useReveal } from '../../lib/useReveal.js';
import { SectionHead, ServicesGrid, ProcessSteps, Testimonials, CtaBanner, StatsBar } from '../../components/Sections.jsx';

export default function VServices() {
  const { t } = useI18n();
  const { settings: s } = useSite();
  useReveal([s]);
  return (
    <>
      <section className="v-section v-page-top">
        <div className="v-container">
          <SectionHead eyebrow={t('v.nav.services')} title={t('v.servicesTitle')} sub={t('v.servicesSub')} />
          <ServicesGrid />
        </div>
      </section>
      <section className="v-section v-alt">
        <div className="v-container">
          <SectionHead title={t('v.processTitle')} sub={t('v.processSub')} />
          <ProcessSteps />
          <StatsBar />
        </div>
      </section>
      <Testimonials />
      <CtaBanner />
    </>
  );
}
