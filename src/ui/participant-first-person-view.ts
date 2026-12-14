import type { BowlingState } from '../game/bowling';

export type RemoteParticipantIdentity = Readonly<{
  id: string;
  name: string;
  playerSlot: number | null;
}>;

export type ParticipantFirstPersonViewModel = Readonly<{
  participant: Readonly<{ id: string; name: string; playerSlot: number }>;
  camera: Readonly<{
    projection: 'first-person';
    fieldOfViewDeg: 72;
    horizonPercent: 38;
    laneVanishingPointXPercent: 50;
  }>;
  scene: Readonly<{
    frame: number;
    ball: number;
    remainingPins: number;
    score: number;
    activeTurn: boolean;
    turnLabel: string;
    gameComplete: boolean;
  }>;
  rendering: 'component-renderer';
}>;

export type ParticipantFirstPersonProjection =
  | { status: 'waiting-for-state' }
  | { status: 'unassigned' }
  | { status: 'invalid-slot' }
  | { status: 'ready'; view: ParticipantFirstPersonViewModel };

/**
 * Read-only contract for a participant-scoped first-person view.
 * Inputs are the existing host-synchronized BowlingState and the participant's
 * already-assigned slot. This projection does not create authority, mutate state,
 * persist data, or add fields/messages to the LAN protocol.
 *
 * "rendering: not-implemented" is intentional: a view model is not evidence that
 * a participant-scoped React scene component is integrated. Physical-device rendering still requires separate validation.
 */
export function projectParticipantFirstPersonView(
  game: Readonly<BowlingState> | null,
  participant: RemoteParticipantIdentity,
): ParticipantFirstPersonProjection {
  if (!game) return { status: 'waiting-for-state' };
  if (!Number.isInteger(participant.playerSlot) || participant.playerSlot === null) {
    return { status: 'unassigned' };
  }
  const playerSlot = participant.playerSlot;
  const player = game.players[playerSlot];
  if (!player || playerSlot < 0 || playerSlot >= game.players.length) {
    return { status: 'invalid-slot' };
  }

  const activeTurn = game.activePlayer === playerSlot && !game.complete;
  return {
    status: 'ready',
    view: {
      participant: { id: participant.id, name: participant.name, playerSlot },
      camera: {
        projection: 'first-person',
        fieldOfViewDeg: 72,
        horizonPercent: 38,
        laneVanishingPointXPercent: 50,
      },
      scene: {
        frame: game.frame,
        ball: game.ball,
        remainingPins: game.pins,
        score: player.score,
        activeTurn,
        turnLabel: game.complete ? '경기 종료' : activeTurn ? '내 차례' : '다른 플레이어 차례',
        gameComplete: game.complete,
      },
      rendering: 'component-renderer',
    },
  };
}
