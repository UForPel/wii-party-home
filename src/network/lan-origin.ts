import qrcode from 'qrcode-generator';

const ROOM_CODE = /^[A-Z0-9]{4,8}$/;
export type LanOriginOption = { origin: string; label: string; shareable: boolean; source: string };


/** Parse server-reported origin metadata defensively; one malformed entry must not hide valid interfaces. */
export function parseLanOriginOptions(value: unknown): LanOriginOption[] {
  if (!Array.isArray(value)) return [];
  const result: LanOriginOption[] = [];
  const seen = new Set<string>();
  for (const entry of value) {
    if (!entry || typeof entry !== 'object') continue;
    const candidate = entry as Record<string, unknown>;
    if (typeof candidate.origin !== 'string' || typeof candidate.label !== 'string' ||
        typeof candidate.shareable !== 'boolean' || typeof candidate.source !== 'string') continue;
    try {
      const url = new URL(candidate.origin);
      if (url.origin !== candidate.origin || !['http:', 'https:'].includes(url.protocol) ||
          url.username || url.password || url.pathname !== '/' || url.search || url.hash ||
          seen.has(candidate.origin)) continue;
    } catch { continue; }
    seen.add(candidate.origin);
    result.push({
      origin: candidate.origin,
      label: candidate.label.slice(0, 120),
      shareable: candidate.shareable,
      source: candidate.source.slice(0, 32),
    });
  }
  return result;
}

export function isShareableLanOrigin(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.origin !== value || !['http:', 'https:'].includes(url.protocol) ||
        url.username || url.password || url.pathname !== '/' || url.search || url.hash) return false;
    const host = url.hostname.toLowerCase();
    if (host === 'localhost' || host.endsWith('.localhost') || host === '0.0.0.0' ||
        host === '::1' || host === '[::1]' || /^127\./.test(host)) return false;
    const parts = host.split('.').map(Number);
    const privateIpv4 = parts.length === 4 && parts.every((part) => Number.isInteger(part) && part >= 0 && part <= 255) &&
      (parts[0] === 10 || (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) || (parts[0] === 192 && parts[1] === 168));
    return privateIpv4 || host.endsWith('.local') || host.endsWith('.lan');
  } catch { return false; }
}

export function buildPatternRecallInviteUrl(origin: string, roomCode: string): string {
  if (!isShareableLanOrigin(origin)) throw new Error('The selected origin is not a verified local-network address');
  if (!ROOM_CODE.test(roomCode)) throw new Error('Invalid Pattern Recall room code');
  const url = new URL('/', origin);
  url.searchParams.set('game', 'pattern-recall');
  url.searchParams.set('screen', 'controller');
  url.searchParams.set('room', roomCode);
  return url.toString();
}

export function createPatternRecallQrSvg(inviteUrl: string): string {
  const url = new URL(inviteUrl);
  if (!isShareableLanOrigin(url.origin) || url.username || url.password || url.hash || url.pathname !== '/' ||
      url.searchParams.getAll('game').length !== 1 || url.searchParams.get('game') !== 'pattern-recall' ||
      url.searchParams.getAll('screen').length !== 1 || url.searchParams.get('screen') !== 'controller' ||
      url.searchParams.getAll('room').length !== 1 || !ROOM_CODE.test(url.searchParams.get('room') || '') ||
      url.searchParams.size !== 3 || [...url.searchParams.keys()].some((key) => !['game', 'screen', 'room'].includes(key))) {
    throw new Error('Invalid Pattern Recall LAN invite');
  }
  const qr = qrcode(0, 'M');
  qr.addData(inviteUrl);
  qr.make();
  return qr.createSvgTag(4, 16);
}
