// أنواع المشاريع بلغة يفهمها الجميع / Project types in plain language
export const CATEGORIES = {
  website: { ar: 'موقع إلكتروني', en: 'Website', icon: 'web' },
  store: { ar: 'متجر إلكتروني', en: 'Online store', icon: 'store' },
  app: { ar: 'تطبيق جوال', en: 'Mobile app', icon: 'mobile' },
  system: { ar: 'نظام / لوحة تحكم', en: 'System / Dashboard', icon: 'dashboard' },
  design: { ar: 'تصميم', en: 'Design', icon: 'design' },
  tool: { ar: 'أداة برمجية', en: 'Tool', icon: 'api' },
  other: { ar: 'أخرى', en: 'Other', icon: 'spark' },
};
// أسماء قديمة / legacy values
const ALIAS = { web: 'website', tools: 'tool', dashboard: 'system', mobile: 'app', ecommerce: 'store' };

export const normCategory = (c) => {
  const k = ALIAS[c] || c;
  return CATEGORIES[k] ? k : 'other';
};
export const categoryLabel = (c, lang) => CATEGORIES[normCategory(c)][lang];
export const CATEGORY_KEYS = Object.keys(CATEGORIES);

export const whatsappLink = (number, text = '') => {
  const n = String(number || '').replace(/[^\d]/g, '');
  return n ? `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}` : '';
};
