import express from 'express';
import Project from '../models/Project.js';
import Post from '../models/Post.js';
import Snippet from '../models/Snippet.js';
import Message from '../models/Message.js';
import { ah } from '../utils/asyncHandler.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

const sumViews = async (M) => (await M.aggregate([{ $group: { _id: null, v: { $sum: '$views' } } }]))[0]?.v || 0;

router.get(
  '/',
  requireAuth,
  ah(async (_req, res) => {
    const [projects, posts, snippets, messages, unread, pv, bv, sv, recentMessages, topProjects] = await Promise.all([
      Project.countDocuments(),
      Post.countDocuments(),
      Snippet.countDocuments(),
      Message.countDocuments(),
      Message.countDocuments({ read: false }),
      sumViews(Project),
      sumViews(Post),
      sumViews(Snippet),
      Message.find().sort({ createdAt: -1 }).limit(5).lean(),
      Project.find().sort({ views: -1 }).limit(5).select('title slug views').lean(),
    ]);
    res.json({
      counts: { projects, posts, snippets, messages, unread },
      views: { projects: pv, posts: bv, snippets: sv, total: pv + bv + sv },
      recentMessages,
      topProjects,
    });
  })
);

export default router;
