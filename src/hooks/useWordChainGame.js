import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import {
  GAME_STATUS,
  REJECTION_REASON,
  TURN_DURATION_SECONDS,
} from '../constants/gameConfig';
import { getRejectionMessage } from '../constants/messages';
import { wordExists } from '../services/wordService';
import {
  calculateScore,
  findRuleViolation,
  getLastLetter,
  sanitizeWord,
} from '../utils/wordUtils';
import { useCountdown } from './useCountdown';

const ACTION = Object.freeze({
  WORD_ACCEPTED: 'word-accepted',
  WORD_REJECTED: 'word-rejected',
  FEEDBACK_CLEARED: 'feedback-cleared',
  TIME_UP: 'time-up',
  RESET: 'reset',
});

const initialState = {
  status: GAME_STATUS.IDLE,
  chain: [],
  score: 0,
  feedback: null,
};

function gameReducer(state, action) {
  if (state.status === GAME_STATUS.FINISHED && action.type !== ACTION.RESET) {
    return state;
  }

  switch (action.type) {
    case ACTION.WORD_ACCEPTED:
      return {
        status: GAME_STATUS.PLAYING,
        chain: [...state.chain, { word: action.word, points: action.points }],
        score: state.score + action.points,
        feedback: null,
      };
    case ACTION.WORD_REJECTED:
      return { ...state, feedback: action.feedback };
    case ACTION.FEEDBACK_CLEARED:
      return state.feedback ? { ...state, feedback: null } : state;
    case ACTION.TIME_UP:
      return state.status === GAME_STATUS.PLAYING
        ? { ...state, status: GAME_STATUS.FINISHED, feedback: null }
        : state;
    case ACTION.RESET:
      return initialState;
    default:
      return state;
  }
}

const buildFeedback = (reason, context) => ({
  reason,
  message: getRejectionMessage(reason, context),
});

/**
 * Toda la lógica de una partida de palabras encadenadas.
 * `onGameEnd({ score, wordsCount })` se llama una vez cuando se termina el tiempo.
 */
export function useWordChainGame({ onGameEnd } = {}) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [isValidating, setIsValidating] = useState(false);
  const pendingRequestRef = useRef(null);
  const onGameEndRef = useRef(onGameEnd);

  useEffect(() => {
    onGameEndRef.current = onGameEnd;
  }, [onGameEnd]);

  const cancelPendingRequest = useCallback(() => {
    pendingRequestRef.current?.abort();
    pendingRequestRef.current = null;
    setIsValidating(false);
  }, []);

  const handleTimeUp = useCallback(() => {
    cancelPendingRequest();
    dispatch({ type: ACTION.TIME_UP });
  }, [cancelPendingRequest]);

  const isPlaying = state.status === GAME_STATUS.PLAYING;
  const countdown = useCountdown({
    duration: TURN_DURATION_SECONDS,
    isRunning: isPlaying,
    resetKey: state.chain.length,
    onExpire: handleTimeUp,
  });

  let secondsLeft = countdown;
  if (state.status === GAME_STATUS.IDLE) secondsLeft = TURN_DURATION_SECONDS;
  if (state.status === GAME_STATUS.FINISHED) secondsLeft = 0;

  useEffect(() => {
    if (state.status === GAME_STATUS.FINISHED) {
      onGameEndRef.current?.({ score: state.score, wordsCount: state.chain.length });
    }
  }, [state.status, state.score, state.chain.length]);

  useEffect(() => () => pendingRequestRef.current?.abort(), []);

  const submitWord = useCallback(
    async (rawWord) => {
      if (isValidating || state.status === GAME_STATUS.FINISHED) return false;

      const word = sanitizeWord(rawWord);
      const violation = findRuleViolation(word, state.chain);
      if (violation) {
        dispatch({
          type: ACTION.WORD_REJECTED,
          feedback: buildFeedback(violation.reason, {
            word,
            requiredLetter: violation.requiredLetter,
          }),
        });
        return false;
      }

      const controller = new AbortController();
      pendingRequestRef.current = controller;
      setIsValidating(true);

      try {
        const exists = await wordExists(word, { signal: controller.signal });
        if (controller.signal.aborted) return false;

        if (!exists) {
          dispatch({
            type: ACTION.WORD_REJECTED,
            feedback: buildFeedback(REJECTION_REASON.NOT_FOUND, { word }),
          });
          return false;
        }

        dispatch({ type: ACTION.WORD_ACCEPTED, word, points: calculateScore(word) });
        return true;
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('No se pudo validar la palabra con la API:', error);
          dispatch({
            type: ACTION.WORD_REJECTED,
            feedback: buildFeedback(REJECTION_REASON.NETWORK),
          });
        }
        return false;
      } finally {
        if (pendingRequestRef.current === controller) {
          pendingRequestRef.current = null;
          setIsValidating(false);
        }
      }
    },
    [isValidating, state.status, state.chain],
  );

  const clearFeedback = useCallback(() => dispatch({ type: ACTION.FEEDBACK_CLEARED }), []);

  const resetGame = useCallback(() => {
    cancelPendingRequest();
    dispatch({ type: ACTION.RESET });
  }, [cancelPendingRequest]);

  const lastWord = state.chain[state.chain.length - 1]?.word;

  return {
    status: state.status,
    chain: state.chain,
    score: state.score,
    wordsCount: state.chain.length,
    feedback: state.feedback,
    requiredLetter: lastWord ? getLastLetter(lastWord) : null,
    secondsLeft,
    isPlaying,
    isValidating,
    submitWord,
    clearFeedback,
    resetGame,
  };
}
