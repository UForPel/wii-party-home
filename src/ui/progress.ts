export type ProgressStatus = 'complete' | 'in-progress' | 'blocked' | 'unverified' | 'planned';
export type ProgressCriterion = { id: string; title: string; weight: number; status: ProgressStatus; evidence: string };

export const PROJECT_PROGRESS: readonly ProgressCriterion[] = [
  { id: 'foundation', title: '무료·로컬 웹앱 기반과 핵심 화면', weight: 10, status: 'complete', evidence: 'README and v0.27 CI' },
  { id: 'bowling-engine', title: '볼링 규칙 및 단일 점수 계산 권한', weight: 15, status: 'complete', evidence: 'src/game/bowling.ts and bowling tests' },
  { id: 'scorecard', title: '10프레임 점수표 및 누적 점수 표시', weight: 10, status: 'complete', evidence: 'src/game/scoreboard.ts and scoreboard tests' },
  { id: 'feedback', title: '스트라이크·스페어·오픈 프레임 피드백과 reduced motion', weight: 10, status: 'complete', evidence: 'src/ui/App.tsx and v0.27 UI tests' },
  { id: 'lan-recovery', title: 'LAN 방·턴 권한·체크포인트·백업 및 복원 이력', weight: 15, status: 'complete', evidence: 'server and network automated tests; physical devices excluded' },
  { id: 'accessible-bonus', title: '10프레임 보너스 안내 및 키보드·스크린리더 점수표 접근성', weight: 10, status: 'in-progress', evidence: 'v0.28 guidance and accessibility regression tests; exact-head CI pending' },
  { id: 'game-collection', title: '볼링 외 오리지널 파티 게임 2종 이상', weight: 15, status: 'planned', evidence: 'ROADMAP future game prototypes' },
  { id: 'pages', title: 'GitHub Pages 공개 배포', weight: 5, status: 'blocked', evidence: 'Pages setting previously reported has_pages=false; recheck required' },
  { id: 'hardware', title: '실제 TV 브라우저 + PC/NAS + 스마트폰 2대 LAN 검증', weight: 5, status: 'unverified', evidence: 'Owner-run checklist exists; no device test claimed' },
  { id: 'dashboard', title: '가중치 기반 진행 대시보드와 다음 개발 인계', weight: 5, status: 'complete', evidence: 'README.md, PROJECT_PROGRESS.json, BUTTONS_AND_ACTIONS.md' },
] as const;

export function calculateProjectProgress(criteria: readonly ProgressCriterion[] = PROJECT_PROGRESS) {
  const totalWeight = criteria.reduce((sum, item) => sum + item.weight, 0);
  const completedWeight = criteria.filter((item) => item.status === 'complete').reduce((sum, item) => sum + item.weight, 0);
  const counts = criteria.reduce<Record<ProgressStatus, number>>((result, item) => {
    result[item.status] += 1;
    return result;
  }, { complete: 0, 'in-progress': 0, blocked: 0, unverified: 0, planned: 0 });
  return { totalWeight, completedWeight, percent: totalWeight === 0 ? 0 : Math.round(completedWeight / totalWeight * 100), counts };
}
