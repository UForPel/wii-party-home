import { WebSocketServer } from 'ws';
import { isAllowedWebSocketOrigin } from './pattern-recall-lan-contract.mjs';

function rejectUpgrade(socket, status = 403, message = 'Forbidden') {
  if (!socket.destroyed) {
    socket.write(`HTTP/1.1 ${status} ${status === 403 ? 'Forbidden' : 'Not Found'}\r\nConnection: close\r\nContent-Length: ${message.length}\r\n\r\n${message}`);
    socket.destroy();
  }
}

/** Attach the real WebSocket transport with strict Origin validation and RoomRegistry authority. */
export function attachLanWebSocketHost(server, rooms, { allowedOrigins, maxPayload = 1024, patternRecallOutbox = null } = {}) {
  if (!server || !rooms || !Array.isArray(allowedOrigins) || allowedOrigins.length === 0) {
    throw new Error('A server, RoomRegistry, and explicit Origin allowlist are required');
  }
  const sockets = new WebSocketServer({ noServer: true, maxPayload, perMessageDeflate: false });
  const onUpgrade = (req, socket, head) => {
    let pathname;
    try { pathname = new URL(req.url || '/', 'http://localhost').pathname; } catch { rejectUpgrade(socket, 400, 'Bad Request'); return; }
    if (pathname !== '/ws') { rejectUpgrade(socket, 404, 'Not Found'); return; }
    if (!isAllowedWebSocketOrigin(req.headers.origin, allowedOrigins)) { rejectUpgrade(socket, 403); return; }
    sockets.handleUpgrade(req, socket, head, (ws) => sockets.emit('connection', ws, req));
  };
  server.on('upgrade', onUpgrade);
  sockets.on('connection', (ws) => {
    let joined = false, messages = 0, windowStarted = Date.now();
    let actionQueue = Promise.resolve();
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
        if (patternRecallOutbox) {
          actionQueue = actionQueue.then(() => patternRecallOutbox.recoverRoom(result.room,
            result.role === 'controller' ? ws : null)).catch(() => {
              if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pattern_recall_ack', status: 'error', reason: 'outbox_recovery_failed' }));
            });
        }
        return;
      }
      if (data.type === 'pattern_recall_state_applied') {
        Promise.resolve(patternRecallOutbox?.acknowledgeState(ws, data) ||
          { status: 'rejected', reason: 'pattern_recall_lan_disabled' })
          .then((result) => {
            if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pattern_recall_delivery_ack', ...result }));
          }).catch(() => {
            if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pattern_recall_delivery_ack',
              status: 'error', reason: 'delivery_ack_failed' }));
          });
        return;
      }
      if (data.type === 'pattern_recall_initialize') {
        actionQueue = actionQueue.then(async () => {
          const result = patternRecallOutbox
            ? await patternRecallOutbox.initializeRoom(ws)
            : { status: 'rejected', reason: 'pattern_recall_lan_disabled' };
          if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pattern_recall_ack', ...result }));
        }).catch(() => {
          if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pattern_recall_ack', status: 'error', reason: 'outbox_failure' }));
        });
        return;
      }
      if (data.type === 'pattern_recall_assign_player') {
        actionQueue = actionQueue.then(async () => {
          const result = patternRecallOutbox
            ? await patternRecallOutbox.assignPlayer(ws, data)
            : { status: 'rejected', reason: 'pattern_recall_lan_disabled' };
          if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pattern_recall_assignment_ack', ...result }));
        }).catch(() => {
          if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pattern_recall_assignment_ack', status: 'error', reason: 'assignment_failure' }));
        });
        return;
      }
      if (data.type === 'pattern_recall_unassign_player') {
        actionQueue = actionQueue.then(async () => {
          const result = patternRecallOutbox
            ? await patternRecallOutbox.unassignPlayer(ws, data)
            : { status: 'rejected', reason: 'pattern_recall_lan_disabled' };
          if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pattern_recall_assignment_ack', ...result }));
        }).catch(() => {
          if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pattern_recall_assignment_ack', status: 'error', reason: 'unassignment_failure' }));
        });
        return;
      }
      if (data.type === 'pattern_recall_action') {
        actionQueue = actionQueue.then(async () => {
          const result = patternRecallOutbox
            ? await patternRecallOutbox.handle(ws, data)
            : { status: 'rejected', reason: 'pattern_recall_lan_disabled' };
          if (!['committed', 'replayed'].includes(result.status) && ws.readyState === 1) {
            ws.send(JSON.stringify({ type: 'pattern_recall_ack', ...result }));
          }
        }).catch(() => {
          if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pattern_recall_ack', status: 'error', reason: 'outbox_failure' }));
        });
        return;
      }
      const result = rooms.handle(ws, data);
      if (data.type === 'roll') ws.send(JSON.stringify({ type: 'ack', eventId: data.eventId, status: result.status, reason: result.reason }));
      else if (['state_sync', 'assign_player', 'close_room'].includes(data.type)) {
        ws.send(JSON.stringify({ type: 'host_ack', status: result.status, command: data.type,
          reason: result.reason, revision: result.revision, gameState: result.gameState, pendingRoll: result.pendingRoll }));
      }
    });
    ws.on('close', () => rooms.leave(ws));
  });
  return {
    sockets,
    close() {
      server.off('upgrade', onUpgrade);
      const closedSockets = sockets.clients.size;
      for (const client of sockets.clients) client.close(1001, 'host_shutdown');
      sockets.close();
      return closedSockets;
    },
  };
}
