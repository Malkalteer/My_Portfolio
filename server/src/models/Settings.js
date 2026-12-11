import mongoose from 'mongoose';
import { i18n } from './shared.js';

const skillSchema = new mongoose.Schema(
  { name: String, level: { type: Number, min: 0, max: 100, default: 80 }, category: { type: String, default: 'other' } },
  { _id: false }
);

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
