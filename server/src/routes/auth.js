import express from 'express';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import User from '../models/User.js';
import { ah } from '../utils/asyncHandler.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false });

const sign = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

router.post(
  '/login',
  loginLimiter,
  ah(async (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
    if (!user || !(await user.comparePassword(String(password)))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    res.json({ token: sign(user), user: { id: user._id, email: user.email, name: user.name } });
  })
);

router.get('/me', requireAuth, (req, res) => {
  res.json({ id: req.user._id, email: req.user.email, name: req.user.name });
});

router.put(
  '/password',
  requireAuth,
  ah(async (req, res) => {
    const { currentPassword, newPassword } = req.body || {};
    if (!newPassword || String(newPassword).length < 8) {
      return res.status(400).json({ message: 'New password must be at least 8 characters' });
    }
    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.comparePassword(String(currentPassword || '')))) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }
    user.password = String(newPassword);
    await user.save();
    res.json({ ok: true });
  })
);

export default router;
