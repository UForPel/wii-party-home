import type { BowlingState } from '../game/bowling';
import ParticipantFirstPersonScene from './ParticipantFirstPersonScene';

type TvFirstPersonViewsProps = { game: Readonly<BowlingState> };

/** Spotlight the authoritative active player while keeping every companion lane visible. */
export default function TvFirstPersonViews({ game }: TvFirstPersonViewsProps) {
  const activePlayer = game.players[game.activePlayer];
  const orderedPlayers = activePlayer
    ? [{ player: activePlayer, playerSlot: game.activePlayer },
      ...game.players.map((player, playerSlot) => ({ player, playerSlot })).filter(({ playerSlot }) => playerSlot !== game.activePlayer)]
    : game.players.map((player, playerSlot) => ({ player, playerSlot }));

  return (
    <section className="tv-first-person-views" aria-labelledby="tv-first-person-views-title" data-testid="tv-first-person-views">
      <div className="section-heading">
        <div>
          <h2 id="tv-first-person-views-title">현재 선수 집중 화면</h2>
          <p className="muted">현재 차례 선수의 레인을 크게 보고, 다른 선수의 시점과 점수도 계속 확인합니다.</p>
        </div>
        <span className="frame-tag">{game.complete ? 'FINAL' : `PLAYER ${game.activePlayer + 1} SPOTLIGHT`}</span>
      </div>
      <div className="tv-first-person-grid" data-testid="tv-first-person-grid">
        {orderedPlayers.map(({ player, playerSlot }, viewIndex) => (
          <ParticipantFirstPersonScene
            key={player.id}
            game={game}
            participant={{ id: `tv-${player.id}`, name: player.name, playerSlot }}
            connectionStatus="연결됨"
            presentation="tv"
            spotlight={viewIndex === 0 && !game.complete}
          />
        ))}
      </div>
      {game.complete && <a className="tv-final-score-link" href="#bowling-results-title">최종 점수판과 순위 보기</a>}
    </section>
  );
}
