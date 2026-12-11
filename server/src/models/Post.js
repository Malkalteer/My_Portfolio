import mongoose from 'mongoose';
import { i18n } from './shared.js';

const postSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: i18n(true), required: true },
    excerpt: { type: i18n(), default: () => ({}) },
    content: { type: i18n(), default: () => ({}) }, // Markdown
    cover: { type: String, default: '' },
    tags: [{ type: String, trim: true }],
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);
