import express from 'express';
import cors from 'cors';
import { keywordMatch } from './matcher.js';
import { aiMatch } from './ai.js';
import { authRouter, requireAuth } from './auth.js';

export function createApp({ store, secret, apiKey, model }) {
  const app = express();
  app.use(cors({ origin: 'http://localhost:5173' }));
  app.use(express.json({ limit: '100kb' }));
  app.use('/api/auth', authRouter(store, secret));
  const auth = requireAuth(secret);

  app.post('/api/analyze', auth, async (req, res) => {
    const { resume, job } = req.body ?? {};
    const ok = (v) => typeof v === 'string' && v.trim().length >= 30 && v.length <= 20000;
    if (!ok(resume) || !ok(job)) {
      return res.status(400).json({ error: 'Resume and job description must each be 30 to 20000 characters.' });
    }
    let result;
    if (apiKey) {
      try {
        result = await aiMatch(resume, job, { key: apiKey, model });
      } catch (e) {
        console.error('AI failed, using keywords:', e.message);
      }
    }
    result ??= keywordMatch(resume, job);
    await store.saveAnalysis({ userId: req.userId, jobTitle: job.trim().split('\n')[0].slice(0, 80), score: result.score, source: result.source })
      .catch((e) => console.error('Not saved:', e.message));
    res.json(result);
  });

  app.get('/api/history', auth, async (req, res) => res.json(await store.history(req.userId)));

  app.use((err, _req, res, _next) => {
    console.error(err.message);
    res.status(err.status ?? 500).json({ error: 'Request failed.' });
  });
  return app;
}
