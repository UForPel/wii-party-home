import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { attachLanWebSocketHost } from './lan-websocket.mjs';
import { acquireCheckpointDirectoryLock, createTvHostCredential, getLanInterfaceAddresses, getLanOriginOptions, parseAllowedOrigins } from './host-security.mjs';
import { CheckpointStore } from './checkpoint-store.mjs';
import { RoomRegistry, validateRegistrySnapshot } from './room-registry.mjs';
import { PatternRecallOutbox } from './pattern-recall-outbox.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT || 4173);
const dataDirectory = path.resolve(process.env.WII_PARTY_HOME_DATA_DIR || path.join(process.cwd(), '.wii-party-home-data'));
const allowedOrigins = parseAllowedOrigins(process.env.WII_PARTY_HOME_ALLOWED_ORIGINS, port);
const lanInterfaces = getLanInterfaceAddresses(undefined, port);
const lanOriginOptions = getLanOriginOptions(allowedOrigins, lanInterfaces, Boolean(process.env.WII_PARTY_HOME_ALLOWED_ORIGINS));
const checkpointLock = acquireCheckpointDirectoryLock(dataDirectory);
const tvCredential = createTvHostCredential();
const checkpointStore = new CheckpointStore(path.join(dataDirectory, 'lan-checkpoint.json'));
const checkpoint = checkpointStore.load(validateRegistrySnapshot);
const rooms = new RoomRegistry({
  persist: (snapshot) => checkpointStore.save(snapshot, validateRegistrySnapshot),
  hostCredential: tvCredential.token,
  hostCredentialExpiresAt: tvCredential.expiresAt,
});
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
  if (pathname === '/api/lan-info') {
    const body = Buffer.from(JSON.stringify({ origins: lanOriginOptions }));
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': body.length,
      'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : body);
    return;
  }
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
const patternRecallOutbox = new PatternRecallOutbox({ store: checkpointStore, rooms, enabled: true,
  onDiagnostic: (diagnostic) => console.log(JSON.stringify(diagnostic)) });
const transport = attachLanWebSocketHost(server, rooms, { allowedOrigins, maxPayload: 1024, patternRecallOutbox });
let shutdownPromise = null;
function shutdown(signal) {
  if (shutdownPromise) return shutdownPromise;
  const startedAt = Date.now();
  const before = patternRecallOutbox.getDiagnostics();
  const stoppedDeliveries = patternRecallOutbox.shutdown();
  console.log(JSON.stringify({ event: 'host_shutdown_started', signal,
    pendingDeliveries: before.pendingDeliveries, activeDeliveryWaiters: before.activeDeliveryWaiters,
    scheduledDeliveryRetries: before.scheduledDeliveryRetries,
    cancelledDeliveryRetries: stoppedDeliveries.cancelledDeliveryRetries,
    cancelledDeliveryWaiters: stoppedDeliveries.cancelledDeliveryWaiters,
    deliveryMetrics: before.metrics }));
  const closedSockets = transport.close();
  shutdownPromise = new Promise((resolve) => {
    server.close((error) => {
      checkpointLock.release();
      const after = patternRecallOutbox.getDiagnostics();
      const exitCode = error ? 1 : 0;
      console.log(JSON.stringify({ event: 'host_shutdown_complete', signal,
        durationMs: Date.now() - startedAt, closedSockets, exitCode,
        pendingDeliveries: after.pendingDeliveries, activeDeliveryWaiters: after.activeDeliveryWaiters,
        scheduledDeliveryRetries: after.scheduledDeliveryRetries,
        deliveryMetrics: after.metrics }));
      process.exit(exitCode);
      resolve();
    });
  });
  return shutdownPromise;
}
process.once('SIGINT', () => { void shutdown('SIGINT'); });
process.once('SIGTERM', () => { void shutdown('SIGTERM'); });
server.once('error', (error) => {
  console.error(JSON.stringify({ event: 'host_server_error', code: error?.code || 'unknown' }));
  checkpointLock.release();
});
server.listen(port, host, () => {
  console.log('Wii Party Home LAN host listening on http://' + host + ':' + port);
  console.log('Local checkpoint: ' + path.join(dataDirectory, 'lan-checkpoint.json'));
  console.log('Allowed browser Origins: ' + allowedOrigins.join(', '));
  if (lanInterfaces.length) {
    console.log('LAN address candidates (choose the interface on the same Wi-Fi as the TV and phones):');
    for (const item of lanInterfaces) console.log('  ' + item.interfaceName + ': ' + item.origin);
  } else console.log('No RFC1918 IPv4 LAN interface found; configure WII_PARTY_HOME_ALLOWED_ORIGINS with an exact local origin.');
  console.log('TV host bootstrap credential (expires at ' + new Date(tvCredential.expiresAt).toISOString() + '): ' + tvCredential.token);
  console.log('Pattern Recall LAN enabled with host-authoritative state, revision checks, and durable local checkpoints.');
});
