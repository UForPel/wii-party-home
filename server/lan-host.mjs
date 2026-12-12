import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { RoomRegistry } from './room-registry.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT || 4173);
const rooms = new RoomRegistry();
const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const pathname = new URL(req.url || '/', 'http://localhost').pathname;
  const requested = pathname === '/' ? '/index.html' : decodeURIComponent(pathname);
  const target = path.resolve(root, '.' + requested);
  if (target !== root && !target.startsWith(root + path.sep)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  try {
    const info = await stat(target);
    if (!info.isFile()) throw new Error('not_file');
    const body = await readFile(target);
    const ext = path.extname(target);
    const type = ext === '.html' ? 'text/html; charset=utf-8' :
      ext === '.js' ? 'text/javascript; charset=utf-8' :
      ext === '.css' ? 'text/css; charset=utf-8' :
      ext === '.svg' ? 'image/svg+xml' : 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': body.length, 'X-Content-Type-Options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(404).end('Not found. Run npm run build first.');
  }
});

const sockets = new WebSocketServer({ noServer: true, maxPayload: 1024, perMessageDeflate: false });
server.on('upgrade', (req, socket, head) => {
  if (new URL(req.url || '/', 'http://localhost').pathname !== '/ws') {
    socket.destroy();
    return;
  }
  sockets.handleUpgrade(req, socket, head, (ws) => sockets.emit('connection', ws, req));
});

sockets.on('connection', (ws) => {
  let joined = false;
  let messages = 0;
  let windowStarted = Date.now();
  ws.on('message', (raw) => {
    const now = Date.now();
    if (now - windowStarted >= 1000) { windowStarted = now; messages = 0; }
    messages += 1;
    if (messages > 20) { ws.close(1008, 'rate limit'); return; }
    let data;
    try { data = JSON.parse(raw.toString()); } catch { ws.close(1007, 'invalid JSON'); return; }
    if (!joined) {
      const result = rooms.join(ws, data);
      if (!result.ok) { ws.close(1008, result.reason); return; }
      joined = true;
      ws.send(JSON.stringify({ type: 'joined', room: result.room, role: result.role, peers: result.peers }));
      return;
    }
    const result = rooms.relay(ws, data);\n    ws.send(JSON.stringify({ type: 'ack', eventId: data.eventId, status: result.status }));
  });
  ws.on('close', () => rooms.leave(ws));
});

server.listen(port, host, () => {
  console.log(`Wii Party Home LAN host listening on http://${host}:${port}`);
  console.log('LAN-only prototype: keep this port on a trusted private network; no internet authentication is provided.');
});
