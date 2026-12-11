import express from 'express';
import mongoose from 'mongoose';
import slugify from 'slugify';
import { ah } from './asyncHandler.js';
import { requireAuth, optionalAuth } from '../middleware/auth.js';

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * يبني مسارات CRUD كاملة لأي نموذج محتوى (مشاريع، مقالات، مقتطفات)
 * Builds a full CRUD router for a content model.
 *  - GET    /           public list (published only) — admin sees all with ?all=1
 *  - GET    /:idOrSlug  single item (+1 view for visitors)
 *  - POST   /           create   (admin)
 *  - PUT    /:id        update   (admin)
 *  - DELETE /:id        delete   (admin)
 */
export function crudRouter(Model, { tagField = 'tags', searchFields = ['title.ar', 'title.en'] } = {}) {
  const router = express.Router();

  const makeSlug = (body) => {
    const base = body.slug || body.title?.en || body.title?.ar || `item-${Date.now()}`;
    return slugify(String(base), { lower: true, strict: true }) || `item-${Date.now()}`;
  };

  router.get(
    '/',
    optionalAuth,
    ah(async (req, res) => {
      const { q, tag, featured, limit = 100, page = 1, all } = req.query;
      const filter = {};
      if (!(req.user && all === '1')) filter.published = true;
      if (featured === '1') filter.featured = true;
      if (tag) filter[tagField] = tag;
      if (q) {
        const re = new RegExp(escapeRe(String(q)), 'i');
        filter.$or = searchFields.map((f) => ({ [f]: re }));
      }
      const lim = Math.min(Number(limit) || 100, 200);
      const skip = (Math.max(Number(page) || 1, 1) - 1) * lim;
      const [items, total] = await Promise.all([
        Model.find(filter).sort({ order: -1, createdAt: -1 }).skip(skip).limit(lim).lean(),
        Model.countDocuments(filter),
      ]);
      res.json({ items, total });
    })
  );

  router.get(
    '/:key',
    optionalAuth,
    ah(async (req, res) => {
      const { key } = req.params;
      const filter = mongoose.isValidObjectId(key) ? { _id: key } : { slug: key.toLowerCase() };
      if (!req.user) filter.published = true;
      const item = req.user
        ? await Model.findOne(filter).lean()
        : await Model.findOneAndUpdate(filter, { $inc: { views: 1 } }, { new: true }).lean();
      if (!item) return res.status(404).json({ message: 'Not found' });
      res.json(item);
    })
  );

  router.post(
    '/',
    requireAuth,
    ah(async (req, res) => {
      const body = { ...req.body };
      delete body._id;
      body.slug = makeSlug(body);
      const item = await Model.create(body);
      res.status(201).json(item);
    })
  );

  router.put(
    '/:id',
    requireAuth,
    ah(async (req, res) => {
      const body = { ...req.body };
      delete body._id;
      delete body.createdAt;
      delete body.updatedAt;
      if (body.slug !== undefined) body.slug = makeSlug(body);
      const item = await Model.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
      if (!item) return res.status(404).json({ message: 'Not found' });
      res.json(item);
    })
  );

  router.delete(
    '/:id',
    requireAuth,
    ah(async (req, res) => {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not found' });
      res.json({ ok: true });
    })
  );

  return router;
}
