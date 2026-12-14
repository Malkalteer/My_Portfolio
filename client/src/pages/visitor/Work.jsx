import { useMemo, useState } from 'react';
import { useI18n } from '../../i18n/I18nContext.jsx';
import { useFetch } from '../../lib/useFetch.js';
import { useReveal } from '../../lib/useReveal.js';
import { normCategory, CATEGORIES } from '../../lib/categories.js';
import Loading from '../../components/Loading.jsx';
import { SectionHead, WorkCard, CtaBanner } from '../../components/Sections.jsx';

export default function VWork() {
  const { t, lang } = useI18n();
  const { data, loading } = useFetch('/projects?limit=200');
  const [cat, setCat] = useState('');
  const items = data?.items || [];
  const cats = useMemo(() => [...new Set(items.map((p) => normCategory(p.category)))], [items]);
  const shown = items.filter((p) => !cat || normCategory(p.category) === cat);
  useReveal([shown.length, cat]);

  return (
    <>
      <section className="v-section v-page-top">
        <div className="v-container">
          <SectionHead eyebrow={t('v.nav.work')} title={t('v.workTitle')} sub={t('v.workSub')} />
          {cats.length > 1 && (
            <div className="v-filters">
              <button className={!cat ? 'on' : ''} onClick={() => setCat('')}>{t('v.allWork')}</button>
              {cats.map((c) => <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{CATEGORIES[c][lang]}</button>)}
            </div>
          )}
          {loading ? <Loading /> : shown.length ? (
            <div className="v-work-grid">{shown.map((p) => <WorkCard key={p._id} p={p} />)}</div>
          ) : <p className="v-empty">{t('projects.empty')}</p>}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
