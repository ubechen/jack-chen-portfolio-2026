// Run with Node 22.18+ behind HTTPS, with a persistent data directory.
import { createServer } from 'node:http';
import { createBoard } from './wishes.ts';

const { SITE_ORIGIN, WISH_DIR, PORT = '8787' } = process.env;
if (!SITE_ORIGIN || !WISH_DIR) throw new Error('Set SITE_ORIGIN and WISH_DIR');
const board = createBoard(WISH_DIR, new URL(SITE_ORIGIN).origin);
createServer((req, res) => {
  if (req.url === '/api/wishes') return board(req, res);
  res.writeHead(404).end();
}).listen(Number(PORT));
