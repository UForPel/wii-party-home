import { afterEach, describe, expect, it, vi } from 'vitest';
import { LanClient, createRoomCode, isValidRoomCode, lanSocketUrl } from './lan-client';

class FakeSocket {
  readyState = 0;
  onopen: (() => void) | null = null;
  onmessage: ((event: { data: string }) => void) | null = null;
  onclose: (() => void) | null = null;
  onerror: (() => void) | null = null;
  sent: string[] = [];
  send(value: string) { this.sent.push(value); }
  open() { this.readyState = 1; this.onopen?.(); }
  receive(data: object) { this.onmessage?.({ data: JSON.stringify(data) }); }
  close() { this.readyState = 3; this.onclose?.(); }
}

afterEach(() => vi.useRealTimers());

describe('LAN browser client', () => {
  it('validates room codes and creates six-character codes', () => {
    expect(isValidRoomCode('A7K2P9')).toBe(true);
    expect(isValidRoomCode('bad!')).toBe(false);
    expect(createRoomCode()).toMatch(/^[A-Z2-9]{6}$/);
  });

  it('uses a same-origin WebSocket URL and upgrades HTTPS to WSS', () => {
    expect(lanSocketUrl({ protocol: 'http:', host: '192.168.0.5:4173' } as Location)).toBe('ws://192.168.0.5:4173/ws');
    expect(lanSocketUrl({ protocol: 'https:', host: 'party.example' } as Location)).toBe('wss://party.example/ws');
  });

  it('joins the room, sends uniquely identified input and receives acknowledgements', () => {
    const sockets: FakeSocket[] = [];
    const statuses: string[] = [];
    const messages: Record<string, unknown>[] = [];
    const client = new LanClient('AB12', 'controller', (data) => messages.push(data), (status) => statuses.push(status), () => {
      const socket = new FakeSocket(); sockets.push(socket); return socket;
    });
    client.start();
    sockets[0].open();
    expect(JSON.parse(sockets[0].sent[0])).toMatchObject({ type: 'join', room: 'AB12', role: 'controller' });
    sockets[0].receive({ type: 'joined', room: 'AB12' });
    expect(client.send({ type: 'roll', pins: 6 })).toBe(true);
    expect(JSON.parse(sockets[0].sent[1])).toMatchObject({ type: 'roll', pins: 6, eventId: expect.any(String) });
    sockets[0].receive({ type: 'ack', status: 'delivered' });
    expect(messages[1].status).toBe('delivered');
    expect(statuses).toContain('연결됨');
    client.close();
  });

  it('reconnects with the same room and role after a socket closes', () => {
    vi.useFakeTimers();
    const sockets: FakeSocket[] = [];
    const client = new LanClient('AB12', 'tv', () => {}, () => {}, () => {
      const socket = new FakeSocket(); sockets.push(socket); return socket;
    });
    client.start();
    sockets[0].open();
    sockets[0].receive({ type: 'joined' });
    sockets[0].close();
    expect(client.send({ type: 'reset' })).toBe(false);
    vi.advanceTimersByTime(750);
    expect(sockets).toHaveLength(2);
    sockets[1].open();
    expect(JSON.parse(sockets[1].sent[0])).toMatchObject({ type: 'join', room: 'AB12', role: 'tv' });
    client.close();
  });
});
