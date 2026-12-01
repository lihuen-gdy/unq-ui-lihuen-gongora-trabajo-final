export const API_VALIDATE_URL = 'https://word-api-hmlg.vercel.app/api/validate';
export const REQUEST_TIMEOUT_MS = 8000;

export const TURN_DURATION_SECONDS = 15;
export const URGENT_SECONDS_THRESHOLD = 5;

export const LEADERBOARD_SIZE = 10;
export const LEADERBOARD_STORAGE_KEY = 'palabras-encadenadas:leaderboard';

export const GAME_STATUS = Object.freeze({
  IDLE: 'idle',
  PLAYING: 'playing',
  FINISHED: 'finished',
});

export const REJECTION_REASON = Object.freeze({
  EMPTY: 'empty',
  INVALID_FORMAT: 'invalid-format',
  ALREADY_USED: 'already-used',
  BROKEN_CHAIN: 'broken-chain',
  NOT_FOUND: 'not-found',
  NETWORK: 'network',
});
