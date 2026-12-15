import { afterEach, describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';
import { spawn, type ChildProcess } from 'node:child_process';
import net from 'node:net';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { WebSocket } from 'ws';
import { LanClient } from './lan-client';

type Message = Record<string, unknown>;

function createMessageInbox() {
  const messages: Message[] = [];
  const history: Message[] = [];
  const waiters: Array<{ type: string; resolve: (value: Message) => void }> = [];
  return {
    history,
    push(value: Message) {
      history.push(value);
      const index = waiters.findIndex((entry) => entry.type === value.type);
      if (index >= 0) waiters.splice(index, 1)[0].resolve(value);
      else messages.push(value);
    },
    next(type: string, timeoutMs = 1800): Promise<Message> {
      const index = messages.findIndex((value) => value.type === type);
      if (index >= 0) return Promise.resolve(messages.splice(index, 1)[0]);
      return new Promise((resolve, reject) => {
        const entry = { type, resolve: (value: Message) => { clearTimeout(timer); resolve(value); } };
        const timer = setTimeout(() => {
          const index = waiters.indexOf(entry);
          if (index >= 0) waiters.splice(index, 1);
          reject(new Error('Timed out waiting for browser LAN message: ' + type));
        }, timeoutMs);
        waiters.push(entry);
      });
    },
    drain(type: string) {
      for (let index = messages.length - 1; index >= 0; index -= 1) {
        if (messages[index].type === type) messages.splice(index, 1);
      }
    },
  };
}

async function reserveLoopbackPort(): Promise<number> {
  const server = net.createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('Could not reserve a LAN test port');
  await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  return address.port;
}

async function startRealLanHost() {
  const port = await reserveLoopbackPort();
  const origin = `http://127.0.0.1:${port}`;
  const dataDirectory = await mkdtemp(path.join(os.tmpdir(), 'wii-party-browser-profiles-'));
  const child: ChildProcess = spawn(process.execPath, ['server/lan-host.mjs'], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      HOST: '127.0.0.1',
      PORT: String(port),
      WII_PARTY_HOME_DATA_DIR: dataDirectory,
      WII_PARTY_HOME_ALLOWED_ORIGINS: origin,
    },
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  let output = '';
  let credential: string | null = null;
  child.stdout?.setEncoding('utf8');
  child.stdout?.on('data', (chunk: string) => {
    output = (output + chunk).slice(-4096);
    for (const line of output.split('\\n')) {
      if (!line.includes('TV host bootstrap credential')) continue;
      credential = line.match(/: ([A-Za-z0-9_-]+)\\s*$/)?.[1] ?? null;
      if (credential) output = '';
    }
  });

  try {
    const deadline = Date.now() + 10000;
    while (Date.now() < deadline && !credential) {
      if (child.exitCode !== null || child.signalCode !== null) throw new Error('LAN host exited before publishing its bootstrap credential');
      try {
        const response = await fetch(`${origin}/api/lan-info`, { signal: AbortSignal.timeout(500) });
        if (response.status !== 200) throw new Error('Unexpected LAN info status ' + response.status);
      } catch {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
    }
    if (!credential) throw new Error('Timed out waiting for the real LAN host credential');
    return { port, origin, dataDirectory, child, credential };
  } catch (error) {
    child.kill('SIGTERM');
    await rm(dataDirectory, { recursive: true, force: true });
    throw error;
  }
}

async function connectWebSocket(url: string, origin: string): Promise<WebSocket> {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(url, { origin, handshakeTimeout: 2000 });
    socket.once('open', () => resolve(socket));
    socket.once('error', reject);
  });
}

async function closeWebSocket(socket: WebSocket | undefined): Promise<void> {
  if (!socket || socket.readyState >= WebSocket.CLOSING) return;
  const closed = once(socket, 'close');
  socket.close();
  await closed;
}

async function stopHost(child: ChildProcess, dataDirectory: string): Promise<void> {
  if (child.exitCode === null && child.signalCode === null) {
    const exited = once(child, 'exit');
    child.kill('SIGTERM');
    await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 2500))]);
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
  }
  await rm(dataDirectory, { recursive: true, force: true });
}

describe('LAN browser-profile reconnect integration', () => {
  let activeHost: Awaited<ReturnType<typeof startRealLanHost>> | undefined;
  afterEach(async () => {
    if (activeHost) await stopHost(activeHost.child, activeHost.dataDirectory);
    activeHost = undefined;
  });

  it('reconnects two isolated browser profiles concurrently and converges identity, slots, roster, and revisions', async () => {
    activeHost = await startRealLanHost();
    const host = activeHost;
    const tv = await connectWebSocket(`ws://127.0.0.1:${host.port}/ws`, host.origin);
    const tvInbox = createMessageInbox();
    tv.on('message', (raw) => tvInbox.push(JSON.parse(raw.toString()) as Message));
    const room = 'BROW67';
    tv.send(JSON.stringify({ type: 'join', room, role: 'tv', hostCredential: host.credential }));
    await tvInbox.next('joined');
    const initialState = {
      players: Array.from({ length: 3 }, (_, index) => ({ id: 'player-' + index, name: 'P' + (index + 1), rolls: [], score: 0 })),
      activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false,
    };
    tv.send(JSON.stringify({ type: 'state_sync', state: initialState, revision: 1 }));
    expect((await tvInbox.next('host_ack')).status).toBe('synced');

    const previousWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
    const previousStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    const windows = [
      new JSDOM('', { url: host.origin }),
      new JSDOM('', { url: host.origin }),
    ];
    const makeProfile = (browserWindow: JSDOM['window']) => {
      Object.defineProperty(globalThis, 'window', { configurable: true, writable: true, value: browserWindow });
      Object.defineProperty(globalThis, 'localStorage', { configurable: true, writable: true, value: browserWindow.localStorage });
      const inbox = createMessageInbox();
      const sockets: WebSocket[] = [];
      const socketFactory = ((url: string) => {
        const socket = new WebSocket(url, { origin: host.origin });
        sockets.push(socket);
        return socket as unknown as ReturnType<ConstructorParameters<typeof LanClient>[4]>;
      }) as ConstructorParameters<typeof LanClient>[4];
      const client = new LanClient(room, 'controller', (message) => inbox.push(message), () => {}, socketFactory);
      return { client, inbox, sockets, browserWindow };
    };

    const profileA = makeProfile(windows[0].window);
    const profileAId = windows[0].window.localStorage.getItem('wii-party-home.controller-id');
    const profileB = makeProfile(windows[1].window);
    const profileBId = windows[1].window.localStorage.getItem('wii-party-home.controller-id');
    if (previousWindow) Object.defineProperty(globalThis, 'window', previousWindow); else delete (globalThis as typeof globalThis & { window?: Window }).window;
    if (previousStorage) Object.defineProperty(globalThis, 'localStorage', previousStorage); else delete (globalThis as typeof globalThis & { localStorage?: Storage }).localStorage;

    try {
      expect(profileAId).toBeTruthy();
      expect(profileBId).toBeTruthy();
      expect(profileAId).not.toBe(profileBId);

      profileA.client.start();
      const firstARoster = await profileA.inbox.next('roster');
      const firstAJoined = await profileA.inbox.next('joined');
      profileB.client.start();
      const firstBRoster = await profileB.inbox.next('roster');
      const firstBJoined = await profileB.inbox.next('joined');
      expect(firstAJoined.participantId).toBe(profileAId);
      expect(firstBJoined.participantId).toBe(profileBId);
      expect(firstAJoined.playerSlot).not.toBe(firstBJoined.playerSlot);
      expect(firstARoster.roster).toEqual(expect.arrayContaining([expect.objectContaining({ id: profileAId, connected: true })]));
      expect(firstBRoster.roster).toEqual(expect.arrayContaining([expect.objectContaining({ id: profileBId, connected: true })]));
      const initialConvergence = await profileA.inbox.next('roster');
      expect(initialConvergence.roster).toEqual(expect.arrayContaining([expect.objectContaining({ id: profileBId, connected: true })]));

      tv.send(JSON.stringify({ type: 'assign_player', playerId: profileAId, playerSlot: 2 }));
      expect((await tvInbox.next('host_ack')).status).toBe('assigned');
      const assignedA = await profileA.inbox.next('roster');
      const assignedB = await profileB.inbox.next('roster');
      expect(assignedA.roster.find((entry: Message) => entry.id === profileAId)?.playerSlot).toBe(2);
      expect(assignedB.roster.find((entry: Message) => entry.id === profileAId)?.playerSlot).toBe(2);

      const closeA = Promise.all(profileA.sockets.map((socket) => once(socket, 'close')));
      const closeB = Promise.all(profileB.sockets.map((socket) => once(socket, 'close')));
      profileA.client.close();
      profileB.client.close();
      await Promise.all([closeA, closeB]);
      profileA.inbox.drain('roster');
      profileB.inbox.drain('roster');

      const historyStartA = profileA.inbox.history.length;
      const historyStartB = profileB.inbox.history.length;
      profileA.client.start();
      profileB.client.start();
      const reconnectRosterA = await profileA.inbox.next('roster');
      const reconnectJoinedA = await profileA.inbox.next('joined');
      const reconnectRosterB = await profileB.inbox.next('roster');
      const reconnectJoinedB = await profileB.inbox.next('joined');
      expect(profileA.inbox.history.slice(historyStartA, historyStartA + 2).map((entry) => entry.type)).toEqual(['roster', 'joined']);
      expect(profileB.inbox.history.slice(historyStartB, historyStartB + 2).map((entry) => entry.type)).toEqual(['roster', 'joined']);
      expect(reconnectJoinedA.participantId).toBe(profileAId);
      expect(reconnectJoinedB.participantId).toBe(profileBId);
      expect(reconnectJoinedA.playerSlot).toBe(2);
      expect(reconnectJoinedB.playerSlot).toBe(firstBJoined.playerSlot);
      expect([
        reconnectJoinedA.roster.filter((entry: Message) => entry.connected).length,
        reconnectJoinedB.roster.filter((entry: Message) => entry.connected).length,
      ].sort((a, b) => a - b)).toEqual([1, 2]);

      const convergedA = reconnectJoinedA.roster.filter((entry: Message) => entry.connected).length === 2
        ? reconnectJoinedA.roster : (await profileA.inbox.next('roster')).roster;
      const convergedB = reconnectJoinedB.roster.filter((entry: Message) => entry.connected).length === 2
        ? reconnectJoinedB.roster : (await profileB.inbox.next('roster')).roster;
      for (const roster of [convergedA, convergedB]) {
        expect(roster.filter((entry: Message) => entry.connected).map((entry: Message) => entry.id).sort())
          .toEqual([profileAId, profileBId].sort());
      }
      expect(reconnectRosterA.roster).toEqual(expect.arrayContaining([expect.objectContaining({ id: profileAId, connected: true })]));
      expect(reconnectRosterB.roster).toEqual(expect.arrayContaining([expect.objectContaining({ id: profileBId, connected: true })]));

      const nextState = { ...initialState, activePlayer: 2, ball: 2, pins: 7 };
      tv.send(JSON.stringify({ type: 'state_sync', state: nextState, revision: 2 }));
      expect((await tvInbox.next('host_ack')).status).toBe('synced');
      const freshStates = await Promise.all([profileA.inbox.next('game_state'), profileB.inbox.next('game_state')]);
      expect(freshStates.map((entry) => entry.revision)).toEqual([2, 2]);
      expect(freshStates.every((entry) => (entry.state as typeof initialState).activePlayer === 2)).toBe(true);

      tv.send(JSON.stringify({ type: 'state_sync', state: initialState, revision: 2 }));
      expect(await tvInbox.next('host_ack')).toMatchObject({ status: 'rejected', reason: 'stale_state' });
      await Promise.all([
        expect(profileA.inbox.next('game_state', 140)).rejects.toThrow('Timed out'),
        expect(profileB.inbox.next('game_state', 140)).rejects.toThrow('Timed out'),
      ]);
    } finally {
      profileA.client.close();
      profileB.client.close();
      await Promise.all([...profileA.sockets, ...profileB.sockets].map(closeWebSocket));
      await closeWebSocket(tv);
      windows.forEach((browserWindow) => browserWindow.window.close());
    }
  });
});
