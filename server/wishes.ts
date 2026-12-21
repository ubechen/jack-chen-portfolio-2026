import { createHash, randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { join } from 'node:path';

type Card = { id: string; message: string; name: string; owner: string };
const digest = (key: string) => createHash('sha256').update(key).digest('hex');
const clean = (input: unknown) =>
  typeof input === 'string'
    ? input
        .replace(/\s+/gu, ' ')
        .replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu, '')
        .trim()
    : '';

// One server process owns this small, bounded collection. Never put the data file in public/ or dist/.
export function createBoard(directory: string, allowedOrigin?: string) {
  const file = join(directory, '.env.cards');
  const cooldown = new Map<string, number>();
  function read(): Card[] {
    return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : [];
  }
  function save(cards: Card[]) {
    mkdirSync(directory, { recursive: true, mode: 0o700 });
    writeFileSync(file + '.tmp', JSON.stringify(cards), { mode: 0o600 });
    renameSync(file + '.tmp', file);
  }
  return async (req: IncomingMessage, res: ServerResponse) => {
    const reply = (code: number, cards?: Card[]) => {
      res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(cards && JSON.stringify(cards.map(({ id, message, name }) => ({ id, message, name }))));
    };
    const origin = req.headers.origin;
    const expected = allowedOrigin || 'http://' + req.headers.host;
    if ((origin && origin !== expected) || (req.method !== 'GET' && !origin)) return reply(403);
    if (allowedOrigin) {
      res.setHeader('Access-Control-Allow-Origin', expected);
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }
    try {
      if (req.method === 'OPTIONS') return reply(204);
      if (req.method === 'GET') return reply(200, read());
      if (req.method !== 'POST' && req.method !== 'DELETE') return reply(405);
      if (req.headers['content-type']?.split(';')[0] !== 'application/json') return reply(415);
      let raw = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 1024) return reply(413);
      }
      let body;
      try {
        body = JSON.parse(raw);
      } catch {
        return reply(400);
      }
      if (typeof body?.key !== 'string' || !/^[a-f0-9]{64}$/.test(body.key)) return reply(400);
      const owner = digest(body.key);
      const cards = read();
      if (req.method === 'DELETE') {
        const i = cards.findIndex((card) => card.id === body.id && card.owner === owner);
        if (i < 0) return reply(403);
        cards.splice(i, 1);
      } else {
        const message = clean(body.message);
        const name = clean(body.name);
        if (!message || message.length > 36 || name.length > 10) return reply(400);
        const now = Date.now();
        const ip = req.socket.remoteAddress || '';
        for (const [address, until] of cooldown) if (until <= now) cooldown.delete(address);
        if (cooldown.has(ip)) return reply(429);
        cooldown.set(ip, now + 6000);
        cards.unshift({ id: randomUUID(), message, name, owner });
        cards.splice(120);
      }
      save(cards);
      reply(200, cards);
    } catch {
      reply(503);
    }
  };
}
