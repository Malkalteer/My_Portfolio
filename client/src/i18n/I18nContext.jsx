import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { dict } from './dict.js';

const I18nCtx = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'ar');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  // visitor = واجهة بسيطة للجميع (الافتراضي) — dev = وضع المبرمج
  const [mode, setMode] = useState(() => localStorage.getItem('mode') || 'visitor');

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    localStorage.setItem('mode', mode);
  }, [mode]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  // t('nav.home') -> النص حسب اللغة
  const t = useCallback(
    (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), dict[lang]) ?? path,
    [lang]
  );

  // tr({ar, en}) -> يختار الحقل المناسب مع الرجوع للغة الأخرى إن كان فارغاً
  const tr = useCallback((field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field[lang === 'ar' ? 'en' : 'ar'] || '';
  }, [lang]);

  const value = useMemo(
    () => ({
      lang, setLang, t, tr, theme, setTheme, mode, setMode,
      toggleMode: () => setMode((m) => (m === 'dev' ? 'visitor' : 'dev')),
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      toggleLang: () => setLang((l) => (l === 'ar' ? 'en' : 'ar')),
      toggleTheme: () => setTheme((x) => (x === 'dark' ? 'light' : 'dark')),
      fmtDate: (d) => new Date(d).toLocaleDateString(lang === 'ar' ? 'ar' : 'en', { year: 'numeric', month: 'short', day: 'numeric' }),
    }),
    [lang, t, tr, theme, mode]
  );

  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export const useI18n = () => useContext(I18nCtx);
