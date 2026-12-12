export type LanRole = 'tv' | 'controller';
export type LanStatus = '연결 중' | '연결됨' | '재연결 대기' | '연결 안 됨';
export type LanPayload = { type: 'roll'; pins: number } | { type: 'reset' };
type SocketLike = {
  readyState: number;
  onopen: (() => void) | null;
  onmessage: ((event: { data: string }) => void) | null;
  onclose: (() => void) | null;
  onerror: (() => void) | null;
  send(value: string): void;
  close(): void;
};
type SocketFactory = (url: string) => SocketLike;
const OPEN = 1;
const RETRY_BASE_MS = 750;
const RETRY_MAX_MS = 8000;

export function isValidRoomCode(value: string): boolean {
  return /^[A-Z0-9]{4,8}$/.test(value);
}
export function createRoomCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  return Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('');
}
export function lanSocketUrl(locationLike: Pick<Location, 'protocol' | 'host'>): string {
  return `${locationLike.protocol === 'https:' ? 'wss:' : 'ws:'}//${locationLike.host}/ws`;
}

export class LanClient {
  private socket: SocketLike | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private attempt = 0;
  private closed = true;
  private joined = false;
  private sequence = 0;
  private readonly clientId = createRoomCode().toLowerCase();
  private readonly url: string;

  constructor(
    private readonly room: string,
    private readonly role: LanRole,
    private readonly onMessage: (data: Record<string, unknown>) => void,
    private readonly onStatus: (status: LanStatus) => void,
    private readonly socketFactory: SocketFactory = (url) => new WebSocket(url) as unknown as SocketLike,
  ) {
    if (!isValidRoomCode(room)) throw new Error('Invalid room code');
    this.url = lanSocketUrl(window.location);
  }

  start(): void {
    if (!this.closed) return;
    this.closed = false;
    this.connect();
  }

  send(payload: LanPayload): boolean {
    if (!this.joined || !this.socket || this.socket.readyState !== OPEN) return false;
    const eventId = `${this.clientId}-${++this.sequence}`;
    this.socket.send(JSON.stringify({ ...payload, eventId }));
    return true;
  }

  close(): void {
    this.closed = true;
    this.joined = false;
    if (this.retryTimer) clearTimeout(this.retryTimer);
    this.retryTimer = null;
    const socket = this.socket;
    this.socket = null;
    socket?.close();
    this.onStatus('연결 안 됨');
  }

  private connect(): void {
    if (this.closed) return;
    this.joined = false;
    this.onStatus(this.attempt ? '재연결 대기' : '연결 중');
    const socket = this.socketFactory(this.url);
    this.socket = socket;
    socket.onopen = () => {
      if (this.closed || this.socket !== socket) return;
      socket.send(JSON.stringify({ type: 'join', room: this.room, role: this.role }));
    };
    socket.onmessage = (event) => {
      if (this.closed || this.socket !== socket) return;
      let data: Record<string, unknown>;
      try { data = JSON.parse(event.data) as Record<string, unknown>; } catch { return; }
      if (data.type === 'joined') {
        this.joined = true;
        this.attempt = 0;
        this.onStatus('연결됨');
      }
      this.onMessage(data);
    };
    socket.onerror = () => socket.close();
    socket.onclose = () => {
      if (this.socket !== socket) return;
      this.socket = null;
      this.joined = false;
      if (this.closed) return;
      this.onStatus('재연결 대기');
      const delay = Math.min(RETRY_BASE_MS * (2 ** this.attempt), RETRY_MAX_MS);
      this.attempt += 1;
      this.retryTimer = setTimeout(() => { this.retryTimer = null; this.connect(); }, delay);
    };
  }
}
