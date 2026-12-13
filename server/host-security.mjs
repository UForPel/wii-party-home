import { randomBytes } from 'node:crypto';
import { chmodSync, closeSync, fsyncSync, mkdirSync, openSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const MAX_ORIGINS = 16;

export function createTvHostCredential({ now = Date.now(), ttlMs = 8 * 60 * 60 * 1000 } = {}) {
  if (!Number.isFinite(now) || !Number.isFinite(ttlMs) || ttlMs <= 0 || ttlMs > 24 * 60 * 60 * 1000) {
    throw new Error('Invalid TV credential lifetime');
  }
  return { token: randomBytes(32).toString('base64url'), expiresAt: now + ttlMs };
}

function isPrivateIpv4(address) {
  const parts = String(address).split('.').map(Number);
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return false;
  const [a, b] = parts;
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
}
function isLoopbackHostname(hostname) {
  const host = String(hostname || '').toLowerCase();
  return host === 'localhost' || host.endsWith('.localhost') || host === '0.0.0.0' ||
    host === '::1' || host === '[::1]' || /^127\./.test(host);
}
function isLocalConfiguredHostname(hostname) {
  const host = String(hostname || '').toLowerCase();
  return isPrivateIpv4(host) || host.endsWith('.local') || host.endsWith('.lan');
}
/** Discover only this host's non-internal RFC1918 IPv4 interfaces; no network scan or IP guessing. */
export function getLanInterfaceAddresses(networkInterfaces = os.networkInterfaces(), port = 4173) {
  const result = [];
  for (const [interfaceName, entries] of Object.entries(networkInterfaces || {})) {
    for (const entry of entries || []) {
      if ((entry.family !== 'IPv4' && entry.family !== 4) || entry.internal || !isPrivateIpv4(entry.address)) continue;
      result.push({ interfaceName, address: entry.address, origin: `http://${entry.address}:${port}` });
    }
  }
  return result.filter((item, index, all) => all.findIndex((candidate) => candidate.origin === item.origin) === index)
    .sort((a, b) => a.interfaceName.localeCompare(b.interfaceName) || a.address.localeCompare(b.address));
}
export function getLanOriginOptions(allowedOrigins, interfaceAddresses = [], explicitlyConfigured = false) {
  return allowedOrigins.map((origin) => {
    const iface = interfaceAddresses.find((item) => item.origin === origin);
    const hostname = new URL(origin).hostname;
    const shareable = !isLoopbackHostname(hostname) &&
      (Boolean(iface) || (explicitlyConfigured && isLocalConfiguredHostname(hostname)));
    return {
      origin,
      label: iface ? `${iface.interfaceName} · ${iface.address}` : isLoopbackHostname(hostname) ? '이 기기 전용' : '명시적으로 설정한 로컬 주소',
      shareable,
      source: iface ? 'interface' : explicitlyConfigured ? 'configured' : 'loopback',
    };
  });
}
export function parseAllowedOrigins(value, port = 4173, networkInterfaces = os.networkInterfaces()) {
  const defaults = [`http://localhost:${port}`, `http://127.0.0.1:${port}`];
  const discovered = getLanInterfaceAddresses(networkInterfaces, port).map((item) => item.origin);
  const entries = value === undefined || value === '' ? [...defaults, ...discovered] : value.split(',').map((item) => item.trim());
  if (!Array.isArray(entries) || entries.length === 0 || entries.length > MAX_ORIGINS) {
    throw new Error('WII_PARTY_HOME_ALLOWED_ORIGINS must contain 1–16 exact origins');
  }
  const unique = new Set();
  for (const origin of entries) {
    let parsed;
    try { parsed = new URL(origin); } catch { throw new Error('Invalid allowed WebSocket Origin'); }
    if (origin.includes('*') || !['http:', 'https:'].includes(parsed.protocol) || parsed.origin !== origin ||
        parsed.username || parsed.password || parsed.pathname !== '/' || parsed.search || parsed.hash ||
        unique.has(origin)) throw new Error('Allowed WebSocket Origins must be unique exact origins');
    unique.add(origin);
  }
  return [...unique];
}

/**
 * Exclusive per-directory host lock. Existing locks are never removed automatically:
 * a crash can leave a stale file, so an operator must verify no host process is active
 * before manually removing it. This deliberately fails closed instead of guessing.
 */
export function acquireCheckpointDirectoryLock(directory) {
  const resolved = path.resolve(directory);
  mkdirSync(resolved, { recursive: true, mode: 0o700 });
  try { chmodSync(resolved, 0o700); } catch { /* Host filesystem may not implement POSIX modes. */ }
  const lockPath = path.join(resolved, '.wii-party-home-host.lock');
  const token = randomBytes(24).toString('hex');
  const record = { pid: process.pid, hostname: os.hostname(), startedAt: new Date().toISOString(), token };
  let fd;
  try {
    fd = openSync(lockPath, 'wx', 0o600);
    writeFileSync(fd, JSON.stringify(record), 'utf8');
    fsyncSync(fd);
    closeSync(fd);
    fd = undefined;
  } catch (error) {
    if (fd !== undefined) closeSync(fd);
    if (error.code === 'EEXIST') {
      let existing = null;
      try { existing = JSON.parse(readFileSync(lockPath, 'utf8')); } catch {}
      const detail = existing && Number.isInteger(existing.pid)
        ? `pid=${existing.pid}, host=${String(existing.hostname || 'unknown').slice(0, 80)}`
        : 'lock metadata unavailable';
      throw new Error(`Checkpoint directory is already locked (${detail}); verify the prior host is stopped before manual stale-lock recovery`);
    }
    throw error;
  }
  let released = false;
  return {
    lockPath,
    release() {
      if (released) return false;
      let current;
      try { current = JSON.parse(readFileSync(lockPath, 'utf8')); } catch { return false; }
      if (current.token !== token || current.pid !== process.pid) return false;
      unlinkSync(lockPath);
      released = true;
      return true;
    },
  };
}
