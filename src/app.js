import express from 'express';
import { errorHandler, notFound } from './middleware/errors.js';

export function createApp({ db }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());

  app.get('/health', async (req, res) => {
    try {
      await db.query('SELECT 1');
      res.json({ status: 'ok' });
    } catch {
      res.status(503).json({ status: 'database unavailable' });
    }
  });

  // Each module owner mounts their router here, for example:
  // app.use('/api/schools', schoolsRouter);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
