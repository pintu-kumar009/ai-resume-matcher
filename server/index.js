import 'dotenv/config';
import { randomBytes } from 'node:crypto';
import mongoose from 'mongoose';
import { createApp } from './app.js';
import { mongoStore, memoryStore } from './store.js';

const { GEMINI_API_KEY, GEMINI_MODEL = 'gemini-flash-latest', MONGODB_URI, JWT_SECRET, PORT = 5000 } = process.env;

let store;
if (MONGODB_URI) {
  await mongoose.connect(MONGODB_URI);
  store = mongoStore;
} else {
  console.warn('No MONGODB_URI: accounts are kept in memory and lost on restart.');
  store = memoryStore();
}
if (!JWT_SECRET) console.warn('No JWT_SECRET: using a temporary one, so logins end on restart.');
const secret = JWT_SECRET || randomBytes(32).toString('hex');

createApp({ store, secret, apiKey: GEMINI_API_KEY, model: GEMINI_MODEL })
  .listen(PORT, '127.0.0.1', () => console.log(`API on http://localhost:${PORT}`));
