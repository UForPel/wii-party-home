import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { CheckpointStore } from './checkpoint-store.mjs';
import { RoomRegistry, validateRegistrySnapshot } from './room-registry.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT || 4173);
const dataDirectory = path.resolve(process.env.WII_PARTY_HOME_DATA_DIR || path.join(process.cwd(), '.wii-party-home-data'));
const checkpointStore = new CheckpointStore(path.join(dataDirectory, 'lan-checkpoint.json'));
const checkpoint = checkpointStore.load(validateRegistrySnapshot);
const rooms = new RoomRegistry({ persist: (snapshot) => checkpointStore.save(snapshot, validateRegistrySnapshot) });
if (checkpoint.status === 'restored') rooms.restore(checkpoint.snapshot);
if (checkpoint.status === 'restored') {
  const prunedRooms = rooms.pruneStaleRooms();
  if (prunedRooms) console.log('Pruned ' + prunedRooms + ' stale disconnected LAN room(s).');
}
rooms.setRecoveryStatus(checkpoint.status);
if (checkpoint.status === 'restored') console.log('LAN checkpoint restored from local disk.');
else if (checkpoint.status === 'rejected') console.warn('LAN checkpoint rejected (' + checkpoint.reason + '); starting with an empty room registry. A quarantined copy is retained when possible.');
else console.log('No LAN checkpoint found; starting with an empty room registry.');

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }).end(); return; }
  const pathname = new URL(req.url || '/', 'http://localhost').pathname;
  let requested;
  try { requested = pathname === '/' ? '/index.html' : decodeURIComponent(pathname); }
  catch { res.writeHead(400).end('Bad path'); return; }
  const target = path.resolve(root, '.' + requested);
  if (target !== root && !target.startsWith(root + path.sep)) { res.writeHead(403).end('Forbidden'); return; }
  try {
    const info = await stat(target);
    if (!info.isFile()) throw new Error('not_file');
    const body = await readFile(target), ext = path.extname(target);
    const type = ext === '.html' ? 'text/html; charset=utf-8' : ext === '.js' ? 'text/javascript; charset=utf-8' :
      ext === '.css' ? 'text/css; charset=utf-8' : ext === '.svg' ? 'image/svg+xml' : 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': body.length, 'X-Content-Type-Options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch { res.writeHead(404).end('Not found. Run npm run build first.'); }
});
const sockets = new WebSocketServer({ noServer: true, maxPayload: 1024, perMessageDeflate: false });
server.on('upgrade', (req, socket, head) => {
  if (new URL(req.url || '/', 'http://localhost').pathname !== '/ws') { socket.destroy(); return; }
  sockets.handleUpgrade(req, socket, head, (ws) => sockets.emit('connection', ws, req));
});
sockets.on('connection', (ws) => {
  let joined = false, messages = 0, windowStarted = Date.now();
  ws.on('message', (raw) => {
    const now = Date.now();
    if (now - windowStarted >= 1000) { windowStarted = now; messages = 0; }
    if (++messages > 20) { ws.close(1008, 'rate limit'); return; }
    let data;
    try { data = JSON.parse(raw.toString()); } catch { ws.close(1007, 'invalid JSON'); return; }
    if (!joined) {
      const result = rooms.join(ws, data);
      if (!result.ok) { ws.close(1008, result.reason); return; }
      joined = true;
      ws.send(JSON.stringify({ type: 'joined', room: result.room, role: result.role,
        participantId: result.participantId, playerSlot: result.playerSlot, roster: result.roster,
        gameState: result.gameState, stateRevision: result.stateRevision, pendingRoll: result.pendingRoll,
        recoveryStatus: result.recoveryStatus }));
      return;
    }
    const result = rooms.handle(ws, data);
    if (data.type === 'roll') ws.send(JSON.stringify({ type: 'ack', eventId: data.eventId, status: result.status, reason: result.reason }));
    else if (['state_sync', 'assign_player', 'close_room'].includes(data.type)) {
      ws.send(JSON.stringify({ type: 'host_ack', status: result.status, command: data.type, reason: result.reason, revision: result.revision, gameState: result.gameState, pendingRoll: result.pendingRoll }));
    }
  });
  ws.on('close', () => rooms.leave(ws));
});
server.listen(port, host, () => {
  console.log('Wii Party Home LAN host listening on http://' + host + ':' + port);
  console.log('Local checkpoint: ' + path.join(dataDirectory, 'lan-checkpoint.json'));
  console.log('LAN-only prototype: use a trusted private network; no internet authentication is provided.');
});
