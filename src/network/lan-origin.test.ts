import { describe, expect, it } from 'vitest';
import { buildPatternRecallInviteUrl, createPatternRecallQrSvg, isShareableLanOrigin } from './lan-origin';

describe('Pattern Recall LAN invite origins', () => {
  it('accepts exact local origins and rejects loopback, public, or path-bearing values', () => {
    expect(isShareableLanOrigin('http://192.168.1.20:4173')).toBe(true);
    expect(isShareableLanOrigin('https://party.lan')).toBe(true);
    expect(isShareableLanOrigin('http://localhost:4173')).toBe(false);
    expect(isShareableLanOrigin('http://127.0.0.1:4173')).toBe(false);
    expect(isShareableLanOrigin('http://0.0.0.0:4173')).toBe(false);
    expect(isShareableLanOrigin('http://192.168.1.20:4173/path')).toBe(false);
    expect(isShareableLanOrigin('http://user:pass@192.168.1.20:4173')).toBe(false);
    expect(isShareableLanOrigin('https://public.example.com')).toBe(false);
  });
  it('builds an absolute invite only from a valid room code and local origin', () => {
    expect(buildPatternRecallInviteUrl('http://192.168.1.20:4173', 'AB12CD'))
      .toBe('http://192.168.1.20:4173/?game=pattern-recall&screen=controller&room=AB12CD');
    expect(() => buildPatternRecallInviteUrl('http://localhost:4173', 'AB12CD')).toThrow(/local-network/);
    expect(() => buildPatternRecallInviteUrl('http://192.168.1.20:4173', 'bad!')).toThrow(/room code/);
  });
  it('renders a local SVG QR for a validated invite without network access', () => {
    const url = buildPatternRecallInviteUrl('http://192.168.1.20:4173', 'AB12CD');
    const svg = createPatternRecallQrSvg(url);
    expect(svg).toContain('<svg');
    expect(svg).toContain('<path');
    expect(svg).toContain('fill="white"');
  });
  it('rejects stale or modified invite URLs before QR encoding', () => {
    expect(() => createPatternRecallQrSvg('http://192.168.1.20:4173/?game=pattern-recall&screen=controller&room=bad!')).toThrow();
    expect(() => createPatternRecallQrSvg('https://public.example.com/?game=pattern-recall&screen=controller&room=AB12CD')).toThrow();
  });
});
