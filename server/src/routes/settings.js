import express from 'express';
import Settings from '../models/Settings.js';
import { ah } from '../utils/asyncHandler.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', ah(async (_req, res) => res.json(await Settings.get())));

router.put(
  '/',
  requireAuth,
  ah(async (req, res) => {
    const body = { ...req.body };
    ['_id', 'key', 'createdAt', 'updatedAt', '__v'].forEach((k) => delete body[k]);
    const doc = await Settings.get();
    doc.set(body);
    await doc.save();
    res.json(doc);
  })
);

export default router;
