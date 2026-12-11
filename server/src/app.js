import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import fs from 'fs';
import path from 'path';

import authRoutes from './routes/auth.js';
import settingsRoutes from './routes/settings.js';
import messageRoutes from './routes/messages.js';
import uploadRoutes from './routes/upload.js';
import statsRoutes from './routes/stats.js';
import Project from './models/Project.js';
import Post from './models/Post.js';
import Snippet from './models/Snippet.js';
import { crudRouter } from './utils/crud.js';
import { notFound, errorHandler } from './middleware/error.js';
import { UPLOAD_DIR, CLIENT_DIST } from './paths.js';

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);

  app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || true }));
  app.use(express.json({ limit: '2mb' }));
  if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

  app.get('/api/health', (_req, res) => res.json({ ok: true, time: new Date().toISOString() }));
  app.use('/api/auth', authRoutes);
  app.use('/api/settings', settingsRoutes);
  app.use('/api/messages', messageRoutes);
  app.use('/api/upload', uploadRoutes);
  app.use('/api/stats', statsRoutes);
  app.use('/api/projects', crudRouter(Project, { tagField: 'tech' }));
  app.use('/api/posts', crudRouter(Post));
  app.use('/api/snippets', crudRouter(Snippet, { searchFields: ['title.ar', 'title.en', 'language', 'code'] }));
  app.use('/api', notFound);

  app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '30d' }));

  // في الإنتاج: Express يقدّم واجهة React المبنية / In production serve the built React app
  if (fs.existsSync(CLIENT_DIST)) {
    app.use(express.static(CLIENT_DIST, { maxAge: '1h', index: false }));
    app.get('*', (_req, res) => res.sendFile(path.join(CLIENT_DIST, 'index.html')));
  }

  app.use(errorHandler);
  return app;
}
