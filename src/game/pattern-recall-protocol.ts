import { isPatternGameState, type PatternGameState, type PatternTileId } from './pattern-recall';

export type PatternRecallAction =
  | { type: 'begin' }
  | { type: 'choose'; tile: PatternTileId }
  | { type: 'next' };

export type PatternRecallPreviewIntent = {
  type: 'intent'; id: string; action: 'begin' | 'choose' | 'next'; tile?: PatternTileId;
};
export type PatternRecallPreviewMessage =
  | PatternRecallPreviewIntent
  | { type: 'hello' }
  | { type: 'state'; revision: number; state: PatternGameState };

export type PatternRecallLanClientMessage = {
  type: 'pattern_recall_action'; eventId: string; expectedRevision: number; action: PatternRecallAction;
};
export type PatternRecallLanStateMessage = {
  type: 'pattern_recall_state'; revision: number; eventId: string; state: PatternGameState; requiresApplyAck?: boolean;
};
export type PatternRecallLanAckMessage = {
  type: 'pattern_recall_ack'; status: 'committed' | 'replayed' | 'rejected' | 'error';
  eventId?: string; revision?: number; reason?: string;
};
export type PatternRecallLanServerMessage = PatternRecallLanStateMessage | PatternRecallLanAckMessage;

const EVENT_ID = /^[a-z0-9_-]{8,64}$/i;
export function createPatternRecallLanAction(eventId: string, action: PatternRecallAction, expectedRevision: number): PatternRecallLanClientMessage {
  if (!EVENT_ID.test(eventId) || !isPatternRecallAction(action) || !Number.isSafeInteger(expectedRevision) || expectedRevision < 0) throw new Error('Invalid Pattern Recall LAN action');
  return { type: 'pattern_recall_action', eventId, expectedRevision, action };
}
export function isPatternRecallAction(value: unknown): value is PatternRecallAction {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const action = value as Record<string, unknown>;
  if (action.type === 'begin' || action.type === 'next') return Object.keys(action).length === 1;
  return action.type === 'choose' && Object.keys(action).length === 2 &&
    ['circle', 'triangle', 'square', 'star'].includes(String(action.tile));
}
export function isPatternRecallLanServerMessage(value: unknown): value is PatternRecallLanServerMessage {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const message = value as Record<string, unknown>;
  if (message.type === 'pattern_recall_state') {
    return Number.isInteger(message.revision) && (message.revision as number) >= 0 &&
      typeof message.eventId === 'string' && EVENT_ID.test(message.eventId) &&
      isPatternGameState(message.state) &&
      (message.requiresApplyAck === undefined || typeof message.requiresApplyAck === 'boolean');
  }
  return message.type === 'pattern_recall_ack' &&
    ['committed', 'replayed', 'rejected', 'error'].includes(String(message.status)) &&
    (message.eventId === undefined || (typeof message.eventId === 'string' && EVENT_ID.test(message.eventId))) &&
    (message.revision === undefined || (Number.isInteger(message.revision) && (message.revision as number) >= 0)) &&
    (message.reason === undefined || typeof message.reason === 'string');
}
export function isNewPatternRecallRevision(currentRevision: number, message: PatternRecallLanServerMessage): boolean {
  return message.type === 'pattern_recall_state' && message.revision > currentRevision;
}
