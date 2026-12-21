// Run with Node 22.18+ using node --test scripts/checks/campus-wishes.mjs
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import test from 'node:test';
import { createBoard } from '../../server/wishes.ts';

test('public cards survive restart, protect removal and reject invalid submissions', async (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'campus-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const origin = 'https://campus.example';
  let board = createBoard(dir, origin);
  const send = async (method, data, ip = 'a', source = origin) => {
    const req = Readable.from([JSON.stringify(data || {})]);
    req.socket = { remoteAddress: ip };
    req.method = method;
    req.headers = { origin: source, 'content-type': 'application/json' };
    const result = {};
    await board(req, {
      setHeader() {},
      writeHead(code) {
        result.status = code;
      },
      end(body) {
        if (body) result.cards = JSON.parse(body);
      },
    });
    return result;
  };
  const first = { name: '雪', message: '平安', key: 'a'.repeat(64) };
  const second = { name: '', message: '新年快樂', key: 'b'.repeat(64) };
  assert.equal((await send('POST', first, 'a', 'https://other.example')).status, 403);
  assert.equal((await send('POST', { ...first, message: ' ' })).status, 400);
  assert.equal((await send('POST', { ...first, message: 'a'.repeat(37) })).status, 400);
  const {
    cards: [posted],
  } = await send('POST', first);
  assert.deepEqual(posted, { id: posted.id, name: first.name, message: first.message });
  assert.equal((await send('POST', first)).status, 429);
  await send('POST', second, 'b');
  board = createBoard(dir, origin);
  assert.deepEqual(
    (await send('GET')).cards.map((c) => c.message),
    [second.message, first.message],
  );
  assert.equal((await send('DELETE', { id: posted.id, key: second.key }, 'b')).status, 403);
  const removed = await send('DELETE', { id: posted.id, key: first.key });
  assert.deepEqual(
    removed.cards.map((c) => c.message),
    [second.message],
  );
  for (let i = 0; i < 121; i++) await send('POST', { ...first, message: String(i) }, String(i));
  const { cards } = await send('GET');
  assert.equal(cards.length, 120);
  assert.equal(cards.at(-1).message, '1');
});
