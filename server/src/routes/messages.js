import express from 'express';
import rateLimit from 'express-rate-limit';
import Message from '../models/Message.js';
import { ah } from '../utils/asyncHandler.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
const sendLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false });

// الزائر يرسل رسالة / Visitor sends a message
router.post(
  '/',
  sendLimiter,
  ah(async (req, res) => {
    const { name, email, subject, body, website, projectType, budget } = req.body || {};
    if (website) return res.status(201).json({ ok: true }); // honeypot ضد البوتات
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || ''))) {
      return res.status(400).json({ message: 'Invalid email' });
    }
    await Message.create({ name, email, subject, body, projectType, budget });
    res.status(201).json({ ok: true });
  })
);

router.get('/', requireAuth, ah(async (_req, res) => res.json({ items: await Message.find().sort({ createdAt: -1 }).lean() })));

router.patch(
  '/:id',
  requireAuth,
  ah(async (req, res) => {
    const msg = await Message.findByIdAndUpdate(req.params.id, { read: !!req.body.read }, { new: true });
    if (!msg) return res.status(404).json({ message: 'Not found' });
    res.json(msg);
  })
);

router.delete(
  '/:id',
  requireAuth,
  ah(async (req, res) => {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  })
);

export default router;
