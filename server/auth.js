import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';

export function authRouter(store, secret) {
  const router = Router();
  router.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, message: { error: 'Too many attempts. Try again later.' } }));

  const read = (body) => {
    const { email, password } = body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string') return null;
    return { email: email.trim().toLowerCase(), password };
  };
  const send = (res, user, status) => res.status(status).json({
    token: jwt.sign({ sub: String(user.id) }, secret, { expiresIn: '2h' }), email: user.email
  });

  router.post('/signup', async (req, res) => {
    const c = read(req.body);
    // bcrypt only reads the first 72 bytes of a password
    if (!c || !/^\S+@\S+\.\S+$/.test(c.email) || c.password.length < 8 || Buffer.byteLength(c.password) > 72) {
      return res.status(400).json({ error: 'Enter a valid email and a password of 8 to 72 characters.' });
    }
    const user = await store.createUser(c.email, await bcrypt.hash(c.password, 10));
    if (!user) return res.status(409).json({ error: 'That email is already registered.' });
    send(res, user, 201);
  });

  router.post('/login', async (req, res) => {
    const c = read(req.body);
    const user = c && await store.findUser(c.email);
    if (!user || !(await bcrypt.compare(c.password, user.passwordHash))) {
      return res.status(401).json({ error: 'Wrong email or password.' });
    }
    send(res, user, 200);
  });

  return router;
}

export const requireAuth = (secret) => (req, res, next) => {
  const [type, token] = (req.headers.authorization ?? '').split(' ');
  try {
    if (type !== 'Bearer') throw new Error('no token');
    req.userId = jwt.verify(token, secret, { algorithms: ['HS256'] }).sub;
    next();
  } catch {
    res.status(401).json({ error: 'Please log in again.' });
  }
};
