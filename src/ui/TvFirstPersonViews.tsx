import type { BowlingState } from '../game/bowling';
import ParticipantFirstPersonScene from './ParticipantFirstPersonScene';

type TvFirstPersonViewsProps = { game: Readonly<BowlingState> };

/** Render one read-only first-person viewport for every player in the authoritative TV game state. */
export default function TvFirstPersonViews({ game }: TvFirstPersonViewsProps) {
  return (
    <section className="tv-first-person-views" aria-labelledby="tv-first-person-views-title" data-testid="tv-first-person-views">
      <div className="section-heading">
        <div>
          <h2 id="tv-first-person-views-title">선수별 독립 1인칭 시점</h2>
          <p className="muted">각 선수의 레인·점수·차례를 같은 TV 화면에서 확인합니다.</p>
        </div>
        <span className="frame-tag">{game.players.length} PLAYER VIEWS</span>
      </div>
      <div className="tv-first-person-grid">
        {game.players.map((player, playerSlot) => (
          <ParticipantFirstPersonScene
            key={player.id}
            game={game}
            participant={{ id: `tv-${player.id}`, name: player.name, playerSlot }}
            connectionStatus="연결됨"
            presentation="tv"
          />
        ))}
      </div>
    </section>
  );
}
