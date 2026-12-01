// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GAME_STATUS, REJECTION_REASON, TURN_DURATION_SECONDS } from '../constants/gameConfig';
import { useWordChainGame } from './useWordChainGame';

const DICTIONARY = ['casa', 'árbol', 'luna', 'arbol'];

const mockApi = () =>
  vi.fn(async (url) => {
    const word = new URL(url).searchParams.get('word');
    return { ok: true, json: async () => ({ exists: DICTIONARY.includes(word) }) };
  });

const advance = (seconds) => act(() => vi.advanceTimersByTimeAsync(seconds * 1000));

describe('useWordChainGame', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', mockApi());
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  const submit = (result, word) => act(() => result.current.submitWord(word));

  it('no arranca el reloj hasta la primera palabra válida', async () => {
    const { result } = renderHook(() => useWordChainGame());
    await advance(20);
    expect(result.current.status).toBe(GAME_STATUS.IDLE);
    expect(result.current.secondsLeft).toBe(TURN_DURATION_SECONDS);
  });

  it('acepta una cadena válida y suma 1 punto por letra', async () => {
    const { result } = renderHook(() => useWordChainGame());
    await submit(result, 'casa');
    await submit(result, 'árbol');
    await submit(result, 'luna');

    expect(result.current.chain.map((entry) => entry.word)).toEqual(['casa', 'árbol', 'luna']);
    expect(result.current.score).toBe(13);
    expect(result.current.status).toBe(GAME_STATUS.PLAYING);
  });

  it('informa los tres motivos de rechazo y no reinicia el reloj', async () => {
    const { result } = renderHook(() => useWordChainGame());
    await submit(result, 'casa');
    await advance(10);
    expect(result.current.secondsLeft).toBe(5);

    await submit(result, 'zzzz'); // rompe la cadena (casa termina en A)
    expect(result.current.feedback.reason).toBe(REJECTION_REASON.BROKEN_CHAIN);

    await submit(result, 'asdf'); // respeta la cadena pero no existe
    expect(result.current.feedback.reason).toBe(REJECTION_REASON.NOT_FOUND);

    await submit(result, 'casa'); // ya usada
    expect(result.current.feedback.reason).toBe(REJECTION_REASON.ALREADY_USED);

    expect(result.current.chain).toHaveLength(1);
    expect(result.current.secondsLeft).toBe(5);
  });

  it('una palabra válida reinicia el reloj a 15 segundos', async () => {
    const { result } = renderHook(() => useWordChainGame());
    await submit(result, 'casa');
    await advance(10);
    await submit(result, 'árbol');
    expect(result.current.secondsLeft).toBe(TURN_DURATION_SECONDS);
  });

  it('termina la partida al llegar a 0 y avisa una sola vez', async () => {
    const onGameEnd = vi.fn();
    const { result } = renderHook(() => useWordChainGame({ onGameEnd }));
    await submit(result, 'casa');
    await advance(TURN_DURATION_SECONDS + 1);

    expect(result.current.status).toBe(GAME_STATUS.FINISHED);
    expect(result.current.secondsLeft).toBe(0);
    expect(onGameEnd).toHaveBeenCalledTimes(1);
    expect(onGameEnd).toHaveBeenCalledWith({ score: 4, wordsCount: 1 });

    await submit(result, 'árbol'); // ya terminó: se ignora
    expect(result.current.chain).toHaveLength(1);
  });

  it('informa error de red sin agregar la palabra', async () => {
    fetch.mockRejectedValueOnce(new Error('sin conexión'));
    const { result } = renderHook(() => useWordChainGame());
    await submit(result, 'casa');
    expect(result.current.feedback.reason).toBe(REJECTION_REASON.NETWORK);
    expect(result.current.chain).toHaveLength(0);
  });

  it('permite jugar de nuevo después de resetear', async () => {
    const { result } = renderHook(() => useWordChainGame());
    await submit(result, 'casa');
    await advance(TURN_DURATION_SECONDS + 1);
    act(() => result.current.resetGame());

    expect(result.current.status).toBe(GAME_STATUS.IDLE);
    expect(result.current.chain).toHaveLength(0);
    expect(result.current.score).toBe(0);
  });
});
