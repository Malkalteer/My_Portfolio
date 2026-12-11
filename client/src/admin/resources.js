// تعريف حقول كل نوع محتوى في لوحة التحكم
// Field definitions per content type — add a field here and it appears in the dashboard.
export const RESOURCES = {
  projects: {
    endpoint: '/projects',
    publicPath: '/projects',
    fields: [
      { name: 'title', type: 'i18n', label: { ar: 'العنوان', en: 'Title' }, required: true },
      { name: 'slug', type: 'text', label: { ar: 'الرابط (slug)', en: 'Slug' }, ltr: true, hint: { ar: 'يُولّد تلقائياً إن تُرك فارغاً', en: 'Auto-generated if empty' } },
      { name: 'summary', type: 'i18n-textarea', label: { ar: 'وصف قصير', en: 'Summary' } },
      { name: 'content', type: 'i18n-markdown', label: { ar: 'التفاصيل (Markdown)', en: 'Details (Markdown)' } },
      { name: 'image', type: 'image', label: { ar: 'صورة المشروع', en: 'Image' } },
      { name: 'tech', type: 'tags', label: { ar: 'التقنيات (مفصولة بفاصلة)', en: 'Tech (comma separated)' } },
      { name: 'category', type: 'text', label: { ar: 'التصنيف', en: 'Category' }, ltr: true },
      { name: 'github', type: 'url', label: { ar: 'رابط GitHub', en: 'GitHub URL' } },
      { name: 'demo', type: 'url', label: { ar: 'رابط التجربة', en: 'Live demo URL' } },
      { name: 'order', type: 'number', label: { ar: 'الترتيب (الأعلى أولاً)', en: 'Order (higher first)' } },
      { name: 'featured', type: 'bool', label: { ar: 'مميز في الرئيسية', en: 'Featured on home' } },
      { name: 'published', type: 'bool', label: { ar: 'منشور', en: 'Published' }, default: true },
    ],
  },
  posts: {
    endpoint: '/posts',
    publicPath: '/blog',
    fields: [
      { name: 'title', type: 'i18n', label: { ar: 'العنوان', en: 'Title' }, required: true },
      { name: 'slug', type: 'text', label: { ar: 'الرابط (slug)', en: 'Slug' }, ltr: true, hint: { ar: 'يُولّد تلقائياً إن تُرك فارغاً', en: 'Auto-generated if empty' } },
      { name: 'excerpt', type: 'i18n-textarea', label: { ar: 'مقتطف', en: 'Excerpt' } },
      { name: 'content', type: 'i18n-markdown', label: { ar: 'المحتوى (Markdown)', en: 'Content (Markdown)' } },
      { name: 'cover', type: 'image', label: { ar: 'صورة الغلاف', en: 'Cover image' } },
      { name: 'tags', type: 'tags', label: { ar: 'الوسوم', en: 'Tags' } },
      { name: 'order', type: 'number', label: { ar: 'الترتيب', en: 'Order' } },
      { name: 'featured', type: 'bool', label: { ar: 'مميز', en: 'Featured' } },
      { name: 'published', type: 'bool', label: { ar: 'منشور', en: 'Published' }, default: true },
    ],
  },
  snippets: {
    endpoint: '/snippets',
    publicPath: '/snippets',
    fields: [
      { name: 'title', type: 'i18n', label: { ar: 'العنوان', en: 'Title' }, required: true },
      { name: 'slug', type: 'text', label: { ar: 'الرابط (slug)', en: 'Slug' }, ltr: true },
      { name: 'description', type: 'i18n-textarea', label: { ar: 'الوصف', en: 'Description' } },
      {
        name: 'language', type: 'select', label: { ar: 'اللغة', en: 'Language' },
        options: ['javascript', 'typescript', 'python', 'bash', 'css', 'html', 'json', 'sql', 'java', 'csharp', 'cpp', 'go', 'php', 'rust', 'dart', 'kotlin', 'swift', 'yaml', 'plaintext'],
      },
      { name: 'code', type: 'code', label: { ar: 'الكود', en: 'Code' }, required: true },
      { name: 'tags', type: 'tags', label: { ar: 'الوسوم', en: 'Tags' } },
      { name: 'order', type: 'number', label: { ar: 'الترتيب', en: 'Order' } },
      { name: 'published', type: 'bool', label: { ar: 'منشور', en: 'Published' }, default: true },
    ],
  },
};

export function emptyItem(fields) {
  const o = {};
  fields.forEach((f) => {
    if (f.type.startsWith('i18n')) o[f.name] = { ar: '', en: '' };
    else if (f.type === 'tags') o[f.name] = [];
    else if (f.type === 'bool') o[f.name] = f.default ?? false;
    else if (f.type === 'number') o[f.name] = 0;
    else if (f.type === 'select') o[f.name] = f.options[0];
    else o[f.name] = '';
  });
  return o;
}
