import mongoose from 'mongoose';
import { i18n } from './shared.js';

const snippetSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: i18n(true), required: true },
    description: { type: i18n(), default: () => ({}) },
    language: { type: String, default: 'javascript', trim: true },
    code: { type: String, required: true },
    tags: [{ type: String, trim: true }],
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Snippet', snippetSchema);
