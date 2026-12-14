import { createPatternRecallLanAction, type PatternRecallAction } from '../game/pattern-recall-protocol';

export type LanRole = 'tv' | 'controller';
export type LanStatus = '연결 중' | '연결됨' | '재연결 대기' | '연결 안 됨';
export type LanPayload = { type: 'roll'; pins: number };
export type LanHostPayload = { type: 'state_sync'; state: unknown; revision: number; appliedEventId?: string } | { type: 'assign_player'; playerId: string; playerSlot: number } | { type: 'close_room' } | { type: 'pattern_recall_initialize' } | { type: 'pattern_recall_assign_player'; participantId: string; playerSlot: number } | { type: 'pattern_recall_unassign_player'; participantId: string } | { type: 'pattern_recall_state_applied'; revision: number; appliedEventId: string };
type SocketLike = { readyState: number; onopen: (() => void) | null; onmessage: ((event: { data: string }) => void) | null; onclose: ((event?: { code?: number; reason?: string }) => void) | null; onerror: (() => void) | null; send(value: string): void; close(code?: number, reason?: string): void };
type SocketFactory = (url: string) => SocketLike;
const OPEN = 1, RETRY_BASE_MS = 750, RETRY_MAX_MS = 8000;
const ID_KEY = 'wii-party-home.controller-id', NAME_KEY = 'wii-party-home.controller-name', TV_ROOM_KEY = 'wii-party-home.tv-room-code';
export function isValidRoomCode(value: string): boolean { return /^[A-Z0-9]{4,8}$/.test(value); }
export function getRoomCodeFromSearch(search: string): string {
  const supplied = new URLSearchParams(search).get('room') || '';
  const code = supplied.trim().toUpperCase();
  return isValidRoomCode(code) ? code : '';
}
export function getSavedTvRoomCode(): string {
  try { const code = localStorage.getItem(TV_ROOM_KEY) || ''; return isValidRoomCode(code) ? code : ''; }
  catch { return ''; }
}
export function saveTvRoomCode(code: string): void {
  if (!isValidRoomCode(code)) throw new Error('Invalid room code');
  try { localStorage.setItem(TV_ROOM_KEY, code); } catch {}
}
export function clearSavedTvRoomCode(): void {
  try { localStorage.removeItem(TV_ROOM_KEY); } catch {}
}
export function createRoomCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', bytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  return Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('');
}
export function lanSocketUrl(locationLike: Pick<Location, 'protocol' | 'host'>): string {
  return (locationLike.protocol === 'https:' ? 'wss:' : 'ws:') + '//' + locationLike.host + '/ws';
}
function randomIdentity(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return 'player-' + crypto.randomUUID().replace(/-/g, '');
  return 'player-' + createRoomCode().toLowerCase() + createRoomCode().toLowerCase();
}
export function getControllerIdentity(): { id: string; name: string } {
  try {
    let id = localStorage.getItem(ID_KEY);
    if (!id) { id = randomIdentity(); localStorage.setItem(ID_KEY, id); }
    let name = localStorage.getItem(NAME_KEY);
    if (!name) { name = '플레이어 ' + id.slice(-4).toUpperCase(); localStorage.setItem(NAME_KEY, name); }
    return { id, name };
  } catch { const id = randomIdentity(); return { id, name: '플레이어 ' + id.slice(-4).toUpperCase() }; }
}
export class LanClient {
  private socket: SocketLike | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private attempt = 0;
  private closed = true;
  private joined = false;
  private sequence = 0;
  private readonly eventNonce = createRoomCode().toLowerCase();
  private readonly identity: { id: string; name: string } | null;
  private readonly url: string;
  private hostCredential: string | null;
  constructor(
    private readonly room: string,
    private readonly role: LanRole,
    private readonly onMessage: (data: Record<string, unknown>) => void,
    private readonly onStatus: (status: LanStatus) => void,
    private readonly socketFactory: SocketFactory = (url) => new WebSocket(url) as unknown as SocketLike,
    hostCredential: string | null = null,
  ) {
    if (!isValidRoomCode(room)) throw new Error('Invalid room code');
    this.identity = role === 'controller' ? getControllerIdentity() : null;
    this.hostCredential = role === 'tv' ? hostCredential : null;
    this.url = lanSocketUrl(window.location);
  }
  start(): void { if (!this.closed) return; this.closed = false; this.connect(); }
  send(payload: LanPayload): boolean {
    if (this.role !== 'controller' || !this.joined || !this.socket || this.socket.readyState !== OPEN) return false;
    const eventId = this.identity!.id + '-' + this.eventNonce + '-' + (++this.sequence);
    this.socket.send(JSON.stringify({ ...payload, eventId }));
    return true;
  }
  sendPatternRecallAction(action: PatternRecallAction, expectedRevision: number, eventId?: string): string | false {
    if (this.role !== 'controller' || !this.joined || !this.socket || this.socket.readyState !== OPEN) return false;
    const id = eventId || this.identity!.id + '-' + this.eventNonce + '-' + (++this.sequence);
    const message = createPatternRecallLanAction(id, action, expectedRevision);
    this.socket.send(JSON.stringify(message));
    return id;
  }
  sendPatternRecallInitialize(): boolean {
    if (this.role !== 'tv' || !this.joined || !this.socket || this.socket.readyState !== OPEN) return false;
    this.socket.send(JSON.stringify({ type: 'pattern_recall_initialize' }));
    return true;
  }
  sendHost(payload: LanHostPayload): boolean {
    if (this.role !== 'tv' || !this.joined || !this.socket || this.socket.readyState !== OPEN) return false;
    this.socket.send(JSON.stringify(payload)); return true;
  }
  close(): void {
    this.closed = true; this.joined = false; this.hostCredential = null;
    if (this.retryTimer) clearTimeout(this.retryTimer);
    this.retryTimer = null;
    const socket = this.socket; this.socket = null; socket?.close(); this.onStatus('연결 안 됨');
  }
  private connect(): void {
    if (this.closed) return;
    this.joined = false; this.onStatus(this.attempt ? '재연결 대기' : '연결 중');
    const socket = this.socketFactory(this.url); this.socket = socket;
    socket.onopen = () => {
      if (this.closed || this.socket !== socket) return;
      if (this.role === 'tv' && !this.hostCredential) {
        const supplied = typeof window.prompt === 'function'
          ? window.prompt('Enter the TV host credential shown in the local LAN host console:')
          : null;
        if (!supplied || supplied.length < 32) {
          socket.close(1008, 'tv_credential_required');
          return;
        }
        this.hostCredential = supplied;
      }
      const join = this.role === 'tv'
        ? { type: 'join', room: this.room, role: this.role, hostCredential: this.hostCredential }
        : { type: 'join', room: this.room, role: this.role, playerId: this.identity!.id, playerName: this.identity!.name };
      socket.send(JSON.stringify(join));
    };
    socket.onmessage = (event) => {
      if (this.closed || this.socket !== socket) return;
      let data: Record<string, unknown>;
      try { data = JSON.parse(event.data) as Record<string, unknown>; } catch { return; }
      if (data.type === 'joined') { this.joined = true; this.attempt = 0; this.onStatus('연결됨'); }
      this.onMessage(data);
    };
    socket.onerror = () => socket.close();
    socket.onclose = (event) => {
      if (this.socket !== socket) return;
      this.socket = null; this.joined = false;
      if (this.closed) return;
      if (event?.code === 1008) {
        this.closed = true; this.onStatus('연결 안 됨');
        this.onMessage({ type: 'connection_rejected', reason: event.reason || 'policy_rejected' });
        return;
      }
      this.onStatus('재연결 대기');
      const delay = Math.min(RETRY_BASE_MS * (2 ** this.attempt), RETRY_MAX_MS); this.attempt += 1;
      this.retryTimer = setTimeout(() => { this.retryTimer = null; this.connect(); }, delay);
    };
  }
}