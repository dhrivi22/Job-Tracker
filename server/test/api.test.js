import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import app from '../src/app.js';

// Uses a separate database, which is dropped after the run.
const URI = process.env.TEST_MONGO_URI ?? 'mongodb://127.0.0.1:27017/job-tracker-test';
let server, base, id;

before(async () => {
  await mongoose.connect(URI);
  await mongoose.connection.dropDatabase();
  server = app.listen(0);
  base = `http://localhost:${server.address().port}/api/applications`;
});

after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  server.close();
});

const send = (method, path, body) =>
  fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

test('creates an application with a default status', async () => {
  const res = await send('POST', '', { company: 'Acme', role: 'Intern' });
  const data = await res.json();
  assert.equal(res.status, 201);
  assert.equal(data.status, 'Applied');
  id = data._id;
});

test('rejects missing fields', async () => {
  assert.equal((await send('POST', '', {})).status, 400);
});

test('rejects a company name over 100 characters', async () => {
  const res = await send('POST', '', {
    company: 'A'.repeat(101),
    role: 'Intern',
  });
  assert.equal(res.status, 400);
});

test('rejects malformed JSON', async () => {
  assert.equal((await send('POST', '', '{bad')).status, 400);
});

test('updates status and filters by it', async () => {
  assert.equal((await send('PUT', `/${id}`, { status: 'Interview' })).status, 200);
  const list = await (await send('GET', '?status=Interview')).json();
  assert.equal(list.length, 1);
});

test('rejects invalid status and id', async () => {
  assert.equal((await send('PUT', `/${id}`, { status: 'Nope' })).status, 400);
  assert.equal((await send('GET', '?status=Nope')).status, 400);
  assert.equal((await send('DELETE', '/123')).status, 400);
});

test('deletes, then reports not found', async () => {
  assert.equal((await send('DELETE', `/${id}`)).status, 204);
  assert.equal((await send('DELETE', `/${id}`)).status, 404);
});
