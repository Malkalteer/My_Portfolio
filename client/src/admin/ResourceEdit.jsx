import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { api } from '../lib/api.js';
import { RESOURCES, emptyItem } from './resources.js';
import { Field } from './fields.jsx';
import Loading from '../components/Loading.jsx';
import { normCategory } from '../lib/categories.js';
import NotFound from '../pages/NotFound.jsx';

export default function ResourceEdit() {
  const { resource, id } = useParams();
  const cfg = RESOURCES[resource];
  const isNew = id === 'new';
  const { t, tr } = useI18n();
  const nav = useNavigate();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!cfg) return;
    if (isNew) setItem(emptyItem(cfg.fields));
    else api.get(`${cfg.endpoint}/${id}`)
      .then((x) => setItem(resource === 'projects' ? { ...x, category: normCategory(x.category) } : x))
      .catch((e) => setErr(e.message));
  }, [cfg, id, isNew, resource]);

  if (!cfg) return <NotFound />;
  if (err && !item) return <p className="err">{err}</p>;
  if (!item) return <Loading />;

  const save = async (e) => {
    e.preventDefault();
    setStatus('saving'); setErr('');
    try {
      const saved = isNew ? await api.post(cfg.endpoint, item) : await api.put(`${cfg.endpoint}/${id}`, item);
      setStatus('saved');
      if (isNew) nav(`/admin/${resource}/${saved._id}`, { replace: true });
      else setItem(saved);
      setTimeout(() => setStatus(''), 1800);
    } catch (x) { setErr(x.message); setStatus(''); }
  };

  return (
    <form onSubmit={save} className="editor">
      <div className="admin-head sticky">
        <Link to={`/admin/${resource}`} className="back"><span className="arrow">←</span> {t(`admin.${resource}`)}</Link>
        <h1 className="admin-h1">{isNew ? t('admin.new') : tr(item.title) || t('admin.edit')}</h1>
        <span className="sb-spacer" />
        {status === 'saved' && <span className="ok">{t('admin.saved')}</span>}
        <button className="btn btn-primary" disabled={status === 'saving'}>
          {status === 'saving' ? t('admin.saving') : `💾 ${t('admin.save')}`}
        </button>
      </div>
      {err && <p className="err">✗ {err}</p>}
      <div className="panel fields">
        {cfg.fields.map((f) => (
          <Field key={f.name} f={f} value={item[f.name]} onChange={(v) => setItem((it) => ({ ...it, [f.name]: v }))} />
        ))}
      </div>
    </form>
  );
}
