import { afterEach, describe, expect, it, vi } from 'vitest';
import { LanClient, createRoomCode, getControllerIdentity, getSavedTvRoomCode, saveTvRoomCode, clearSavedTvRoomCode, isValidRoomCode, lanSocketUrl } from './lan-client';
class FakeSocket {
  readyState = 0; onopen: (() => void) | null = null;
  onmessage: ((event: { data: string }) => void) | null = null;
  onclose: ((event?: { code?: number; reason?: string }) => void) | null = null; onerror: (() => void) | null = null;
  sent: string[] = [];
  send(value: string) { this.sent.push(value); }
  open() { this.readyState = 1; this.onopen?.(); }
  receive(data: object) { this.onmessage?.({ data: JSON.stringify(data) }); }
  close(code = 1000, reason = '') { this.readyState = 3; this.onclose?.({ code, reason }); }
}
afterEach(() => vi.useRealTimers());
const HOST_CREDENTIAL = 'test-tv-host-credential-'.padEnd(48, 'x');
describe('LAN browser client', () => {
  it('validates room codes and creates six-character codes', () => {
    expect(isValidRoomCode('A7K2P9')).toBe(true);
    expect(isValidRoomCode('bad!')).toBe(false);
    expect(createRoomCode()).toMatch(/^[A-Z2-9]{6}$/);
  });
  it('uses same-origin WebSocket URLs and upgrades HTTPS to WSS', () => {
    expect(lanSocketUrl({ protocol: 'http:', host: '192.168.0.5:4173' } as Location)).toBe('ws://192.168.0.5:4173/ws');
    expect(lanSocketUrl({ protocol: 'https:', host: 'party.example' } as Location)).toBe('wss://party.example/ws');
  });
  it('keeps an anonymous controller identity stable in the browser profile across tab storage resets', () => {
    localStorage.clear(); sessionStorage.clear();
    const first = getControllerIdentity();
    sessionStorage.clear();
    expect(getControllerIdentity()).toEqual(first);
    expect(localStorage.getItem('wii-party-home.controller-id')).toBe(first.id);
    expect(first.id).toMatch(/^player-/);
  });
  it('persists the TV room code locally so the host browser can rejoin after reload', () => {
    localStorage.clear();
    expect(getSavedTvRoomCode()).toBe('');
    saveTvRoomCode('AB12CD');
    expect(getSavedTvRoomCode()).toBe('AB12CD');
    clearSavedTvRoomCode();
    expect(getSavedTvRoomCode()).toBe('');
  });
  it('joins with identity, sends unique input and receives the assigned slot', () => {
    const sockets: FakeSocket[] = [], messages: Record<string, unknown>[] = [], statuses: string[] = [];
    const client = new LanClient('AB12', 'controller', (data) => messages.push(data), (status) => statuses.push(status), () => {
      const socket = new FakeSocket(); sockets.push(socket); return socket;
    });
    client.start(); sockets[0].open();
    const join = JSON.parse(sockets[0].sent[0]);
    expect(join).toMatchObject({ type: 'join', room: 'AB12', role: 'controller', playerId: expect.any(String) });
    sockets[0].receive({ type: 'joined', room: 'AB12', participantId: join.playerId, playerSlot: 0 });
    expect(client.send({ type: 'roll', pins: 6 })).toBe(true);
    expect(JSON.parse(sockets[0].sent[1])).toMatchObject({ type: 'roll', pins: 6, eventId: expect.any(String) });
    sockets[0].receive({ type: 'ack', status: 'delivered' });
    expect(messages[1].status).toBe('delivered'); expect(statuses).toContain('연결됨');
    client.close();
  });
  it('rejoins after reconnect with the same participant ID', () => {
    vi.useFakeTimers();
    const sockets: FakeSocket[] = [];
    const client = new LanClient('AB12', 'controller', () => {}, () => {}, () => {
      const socket = new FakeSocket(); sockets.push(socket); return socket;
    });
    client.start(); sockets[0].open();
    const identity = JSON.parse(sockets[0].sent[0]).playerId;
    sockets[0].receive({ type: 'joined', playerSlot: 0 }); sockets[0].close();
    vi.advanceTimersByTime(750); sockets[1].open();
    expect(JSON.parse(sockets[1].sent[0]).playerId).toBe(identity);
    client.close();
  });
  it('stops reconnecting after the host rejects a duplicate browser-profile identity', () => {
    vi.useFakeTimers();
    const sockets: FakeSocket[] = [], messages: Record<string, unknown>[] = [], statuses: string[] = [];
    const client = new LanClient('AB12', 'controller', (data) => messages.push(data), (status) => statuses.push(status), () => {
      const socket = new FakeSocket(); sockets.push(socket); return socket;
    });
    client.start(); sockets[0].open();
    sockets[0].close(1008, 'participant_already_connected');
    vi.advanceTimersByTime(30000);
    expect(sockets).toHaveLength(1);
    expect(messages.at(-1)).toMatchObject({ type: 'connection_rejected', reason: 'participant_already_connected' });
    expect(statuses.at(-1)).toBe('연결 안 됨');
    client.close();
  });
  it('sends typed Pattern Recall actions and retries the exact event ID after reconnect', () => {
    vi.useFakeTimers();
    const sockets: FakeSocket[] = [];
    const client = new LanClient('AB12', 'controller', () => {}, () => {}, () => {
      const socket = new FakeSocket(); sockets.push(socket); return socket;
    });
    client.start(); sockets[0].open(); sockets[0].receive({ type: 'joined' });
    const eventId = client.sendPatternRecallAction({ type: 'begin' }, 0);
    expect(typeof eventId).toBe('string');
    expect(JSON.parse(sockets[0].sent[1])).toMatchObject({
      type: 'pattern_recall_action', eventId, expectedRevision: 0, action: { type: 'begin' },
    });
    sockets[0].close(); vi.advanceTimersByTime(750); sockets[1].open();
    sockets[1].receive({ type: 'joined' });
    expect(client.sendPatternRecallAction({ type: 'begin' }, 0, eventId as string)).toBe(eventId);
    expect(JSON.parse(sockets[1].sent[1])).toMatchObject({
      type: 'pattern_recall_action', eventId, action: { type: 'begin' },
    });
    client.close();
  });
  it('initializes Pattern Recall only from the joined TV host socket', () => {
    const sockets: FakeSocket[] = [];
    const client = new LanClient('AB12', 'tv', () => {}, () => {}, () => {
      const socket = new FakeSocket(); sockets.push(socket); return socket;
    }, HOST_CREDENTIAL);
    client.start(); sockets[0].open();
    expect(client.sendPatternRecallInitialize()).toBe(false);
    sockets[0].receive({ type: 'joined' });
    expect(client.sendPatternRecallInitialize()).toBe(true);
    expect(JSON.parse(sockets[0].sent[1])).toEqual({ type: 'pattern_recall_initialize' });
    client.close();
  });
  it('does not send before join acknowledgement and reconnects with the same role', () => {
    vi.useFakeTimers();
    const sockets: FakeSocket[] = [];
    const client = new LanClient('AB12', 'tv', () => {}, () => {}, () => {
      const socket = new FakeSocket(); sockets.push(socket); return socket;
    }, HOST_CREDENTIAL);
    client.start(); sockets[0].open();
    expect(JSON.parse(sockets[0].sent[0])).toMatchObject({ role: 'tv', hostCredential: HOST_CREDENTIAL });
    expect(client.sendHost({ type: 'state_sync', state: {}, revision: 1 })).toBe(false);
    sockets[0].receive({ type: 'joined' });
    expect(client.sendHost({ type: 'state_sync', state: {}, revision: 1 })).toBe(true);
    sockets[0].close(); vi.advanceTimersByTime(750); sockets[1].open();
    expect(JSON.parse(sockets[1].sent[0])).toMatchObject({ type: 'join', role: 'tv', hostCredential: HOST_CREDENTIAL });
    client.close();
  });
});
