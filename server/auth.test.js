import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './app.js';
import { memoryStore } from './store.js';

test('signup, login, protected routes and private history', async (t) => {
  const server = createApp({ store: memoryStore(), secret: 'test-secret' }).listen(0, '127.0.0.1');
  t.after(() => server.close());
  await new Promise((r) => server.once('listening', r));
  const call = async (path, body, token) => {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/api${path}`, {
      method: body ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      body: body && JSON.stringify(body)
    });
    return { status: res.status, data: await res.json() };
  };
  const a = { email: 'a@example.com', password: 'password123' };
  const texts = { resume: 'React and Node.js developer with MongoDB', job: 'We need a React and Node.js developer now' };

  assert.equal((await call('/analyze', texts)).status, 401);
  assert.equal((await call('/history', null, 'fake')).status, 401);
  assert.equal((await call('/auth/signup', { email: 'bad', password: '1' })).status, 400);
  const first = await call('/auth/signup', a);
  assert.equal(first.status, 201);
  assert.equal((await call('/auth/signup', a)).status, 409);
  assert.equal((await call('/auth/login', { ...a, password: 'wrongpassword' })).status, 401);
  assert.equal((await call('/auth/login', a)).status, 200);
  assert.equal((await call('/analyze', texts, first.data.token)).data.score, 100);
  assert.equal((await call('/history', null, first.data.token)).data.length, 1);
  const other = await call('/auth/signup', { ...a, email: 'b@example.com' });
  assert.equal((await call('/history', null, other.data.token)).data.length, 0);
});
