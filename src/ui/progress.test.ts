import { describe, expect, it } from 'vitest';
import { calculateProjectProgress, PROJECT_PROGRESS } from './progress';

describe('evidence-weighted project progress', () => {
  it('uses a complete 100-point acceptance-criteria denominator', () => {
    expect(PROJECT_PROGRESS.reduce((sum, item) => sum + item.weight, 0)).toBe(100);
  });
  it('counts only verified complete criteria in the published percentage', () => {
    const result = calculateProjectProgress();
    expect(result.totalWeight).toBe(100);
    expect(result.completedWeight).toBe(65);
    expect(result.percent).toBe(65);
    expect(result.counts.complete).toBe(6);
    expect(result.counts['in-progress']).toBe(1);
    expect(result.counts.blocked).toBe(1);
    expect(result.counts.unverified).toBe(1);
    expect(result.counts.planned).toBe(1);
  });
  it('does not count blocked or unverified work as complete', () => {
    const result = calculateProjectProgress([
      { id: 'done', title: 'Done', weight: 40, status: 'complete', evidence: 'test' },
      { id: 'blocked', title: 'Blocked', weight: 30, status: 'blocked', evidence: 'none' },
      { id: 'unknown', title: 'Unknown', weight: 30, status: 'unverified', evidence: 'none' },
    ]);
    expect(result.percent).toBe(40);
  });
});
