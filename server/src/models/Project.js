import mongoose from 'mongoose';
import { i18n } from './shared.js';

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: i18n(true), required: true },
    summary: { type: i18n(), default: () => ({}) },
    content: { type: i18n(), default: () => ({}) }, // Markdown
    image: { type: String, default: '' },
    tech: [{ type: String, trim: true }],
    category: { type: String, default: 'web', trim: true },
    github: { type: String, default: '' },
    demo: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
