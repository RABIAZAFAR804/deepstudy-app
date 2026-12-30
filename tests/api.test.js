import { test } from 'node:test';
import assert from 'node:assert/strict';

import health from '../api/health.js';
import ai from '../api/ai.js';
import { parseStructured, rateLimited } from '../api/_lib.js';

function mockRes() {
  return {
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

test('health reports ok and whether AI is configured', () => {
  delete process.env.GEMINI_API_KEY;
  const res = mockRes();
  health({ method: 'GET', headers: {} }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.ok, true);
  assert.equal(res.body.aiConfigured, false);
});

test('ai returns a clear setup error when no key is configured', async () => {
  delete process.env.GEMINI_API_KEY;
  const res = mockRes();
  await ai(
    { method: 'POST', headers: {}, body: { mode: 'chat', prompt: 'Explain Dijkstra' } },
    res
  );
  assert.equal(res.statusCode, 503);
  assert.equal(res.body.code, 'AI_NOT_CONFIGURED');
});

test('ai rejects non-POST and unknown modes / empty prompts when configured', async () => {
  process.env.GEMINI_API_KEY = 'test-key-not-real';

  let res = mockRes();
  await ai({ method: 'GET', headers: {} }, res);
  assert.equal(res.statusCode, 405);

  res = mockRes();
  await ai({ method: 'POST', headers: {}, body: { mode: 'nope', prompt: 'hi' } }, res);
  assert.equal(res.statusCode, 400);

  res = mockRes();
  await ai({ method: 'POST', headers: {}, body: { mode: 'chat', prompt: '   ' } }, res);
  assert.equal(res.statusCode, 400);

  delete process.env.GEMINI_API_KEY;
});

test('structured AI replies parse with or without code fences', () => {
  assert.deepEqual(parseStructured('{"a":1}'), { a: 1 });
  assert.deepEqual(parseStructured('```json\n{"a":2}\n```'), { a: 2 });
  assert.equal(parseStructured('not json'), null);
});

test('rate limiter trips after the limit', () => {
  const key = `test-${Date.now()}`;
  assert.equal(rateLimited(key, 2), false);
  assert.equal(rateLimited(key, 2), false);
  assert.equal(rateLimited(key, 2), true);
});
