// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { TURN_DURATION_SECONDS } from './constants/gameConfig';

const typeAndSend = async (word) => {
  fireEvent.change(screen.getByRole('textbox'), { target: { value: word } });
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: /enviar/i }));
  });
};

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url) => {
        const word = new URL(url).searchParams.get('word');
        return { ok: true, json: async () => ({ exists: ['casa', 'árbol'].includes(word) }) };
      }),
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('permite jugar una partida completa y guardarla en el ranking', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /palabras encadenadas/i })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /empezar partida/i }));
    await typeAndSend('casa');
    await typeAndSend('árbol');
    await typeAndSend('luna');
    expect(screen.getByRole('alert').textContent).toContain('no existe');

    await act(() => vi.advanceTimersByTimeAsync((TURN_DURATION_SECONDS + 1) * 1000));

    expect(screen.getByRole('heading', { name: /se acabó el tiempo/i })).toBeTruthy();
    expect(screen.getByText('Puntaje final').nextSibling.textContent).toBe('9');
    expect(screen.getByText('Palabras encadenadas').nextSibling.textContent).toBe('2');
    expect(screen.getByText(/entraste al top 10/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /jugar de nuevo/i }));
    expect(screen.getByRole('textbox')).toBeTruthy();
  });
});
