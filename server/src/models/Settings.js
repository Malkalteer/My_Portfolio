import mongoose from 'mongoose';
import { i18n } from './shared.js';

const skillSchema = new mongoose.Schema(
  { name: String, level: { type: Number, min: 0, max: 100, default: 80 }, category: { type: String, default: 'other' } },
  { _id: false }
);

const L = (ar, en) => ({ ar, en });
const itemSchema = (extra = {}) =>
  new mongoose.Schema({ title: { type: i18n(), default: () => ({}) }, description: { type: i18n(), default: () => ({}) }, ...extra }, { _id: false });

const DEFAULT_SERVICES = [
  { icon: 'web', title: L('مواقع إلكترونية', 'Websites'), description: L('مواقع شركات وشخصية سريعة وجميلة وتظهر في محركات البحث.', 'Fast, beautiful company and personal websites that rank on search engines.') },
  { icon: 'store', title: L('متاجر إلكترونية', 'Online stores'), description: L('متجر متكامل بالدفع والشحن وإدارة الطلبات والمنتجات.', 'Full e-commerce with payments, shipping, orders and products.') },
  { icon: 'mobile', title: L('تطبيقات الجوال', 'Mobile apps'), description: L('تطبيقات لأندرويد وآيفون بتجربة استخدام سلسة.', 'Android and iOS apps with a smooth experience.') },
  { icon: 'dashboard', title: L('أنظمة ولوحات تحكم', 'Systems & dashboards'), description: L('أنظمة إدارة مخصصة لعملك: موظفين، مخزون، حجوزات، تقارير.', 'Custom management systems: staff, inventory, bookings, reports.') },
  { icon: 'design', title: L('تصميم واجهات', 'UI / UX design'), description: L('تصميم عصري وسهل الاستخدام قبل البدء بالبرمجة.', 'Modern, easy-to-use design before any code is written.') },
  { icon: 'api', title: L('ربط وأتمتة', 'Integrations & automation'), description: L('ربط أنظمتك ببعضها وأتمتة المهام المتكررة لتوفير وقتك.', 'Connect your tools and automate repetitive tasks to save time.') },
  { icon: 'seo', title: L('تحسين الظهور (SEO)', 'SEO'), description: L('تحسين موقعك ليصل إليه عملاؤك من جوجل.', 'Optimise your site so customers find you on Google.') },
  { icon: 'support', title: L('استضافة وصيانة', 'Hosting & maintenance'), description: L('رفع الموقع على سيرفر وحمايته وتحديثه باستمرار.', 'Deploy, secure and keep your site up to date.') },
];
const DEFAULT_STATS = [
  { value: 20, suffix: '+', label: L('مشروع منجز', 'Projects delivered') },
  { value: 3, suffix: '+', label: L('سنوات خبرة', 'Years of experience') },
  { value: 15, suffix: '+', label: L('عميل سعيد', 'Happy clients') },
  { value: 100, suffix: '%', label: L('التزام بالمواعيد', 'On-time delivery') },
];
const DEFAULT_PROCESS = [
  { title: L('نفهم فكرتك', 'We talk'), description: L('نجلس معاً ونحدد هدفك واحتياجاتك بدقة.', 'We discuss your goal and needs in detail.') },
  { title: L('التصميم', 'Design'), description: L('أصمم شكل المشروع وتراه قبل التنفيذ.', 'I design it and you see it before any code.') },
  { title: L('التنفيذ', 'Build'), description: L('أبرمج المشروع وأطلعك على التقدم أولاً بأول.', 'I build it and keep you updated along the way.') },
  { title: L('الإطلاق والدعم', 'Launch & support'), description: L('نطلق المشروع وأبقى معك للدعم والتطوير.', 'We launch, and I stay with you for support.') },
];

// وثيقة واحدة فقط تحمل إعدادات الموقع / Singleton document
const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'site', unique: true },
    siteName: { type: String, default: 'AL-TEER' },
    name: { type: i18n(), default: () => ({ ar: 'الطير', en: 'AL-TEER' }) },
    role: { type: i18n(), default: () => ({ ar: 'مطوّر برمجيات Full-Stack', en: 'Full-Stack Software Developer' }) },
    bio: {
      type: i18n(),
      default: () => ({
        ar: 'أبني تطبيقات ويب سريعة وأنشر ما أتعلمه ليكون مرجعاً للجميع.',
        en: 'I build fast web apps and share what I learn so it can be a reference for everyone.',
      }),
    },
    about: { type: i18n(), default: () => ({}) }, // Markdown
    location: { type: i18n(), default: () => ({ ar: '', en: '' }) },
    avatar: { type: String, default: '' },
    cvUrl: { type: String, default: '' },
    availableForWork: { type: Boolean, default: true },
    // ===== واجهة الزوار / Visitor mode =====
    headline: {
      type: i18n(),
      default: () => L('أحوّل فكرتك إلى موقع أو تطبيق يعمل باحتراف', 'I turn your idea into a website or app that just works'),
    },
    subheadline: {
      type: i18n(),
      default: () => L(
        'مواقع، متاجر، تطبيقات وأنظمة مصممة خصيصاً لك، سريعة وجميلة وسهلة الاستخدام.',
        'Websites, stores, apps and systems built for you: fast, beautiful and easy to use.'
      ),
    },
    whatsapp: { type: String, default: '', trim: true }, // رقم دولي بدون + مثل 9665xxxxxxx
    whatsappMessage: { type: i18n(), default: () => L('مرحباً، أريد الاستفسار عن مشروع', 'Hi, I would like to ask about a project') },
    services: { type: [itemSchema({ icon: { type: String, default: 'web' } })], default: () => DEFAULT_SERVICES },
    stats: {
      type: [new mongoose.Schema({ value: Number, suffix: { type: String, default: '' }, label: { type: i18n(), default: () => ({}) } }, { _id: false })],
      default: () => DEFAULT_STATS,
    },
    process: { type: [itemSchema()], default: () => DEFAULT_PROCESS },
    testimonials: {
      type: [
        new mongoose.Schema(
          {
            name: { type: String, default: '' },
            role: { type: i18n(), default: () => ({}) },
            quote: { type: i18n(), default: () => ({}) },
            avatar: { type: String, default: '' },
            rating: { type: Number, min: 1, max: 5, default: 5 },
          },
          { _id: false }
        ),
      ],
      default: [],
    },
    skills: { type: [skillSchema], default: [] },
    socials: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
      youtube: { type: String, default: '' },
      email: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    seo: {
      description: { type: i18n(), default: () => ({}) },
      keywords: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

settingsSchema.statics.get = async function getSettings() {
  let doc = await this.findOne({ key: 'site' });
  if (!doc) doc = await this.create({ key: 'site' });
  return doc;
};

export default mongoose.model('Settings', settingsSchema);
