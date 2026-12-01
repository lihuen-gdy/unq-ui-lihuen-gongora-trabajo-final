import { useCallback, useEffect, useState } from 'react';
import { LEADERBOARD_SIZE, LEADERBOARD_STORAGE_KEY } from '../constants/gameConfig';

const byBestFirst = (a, b) =>
  b.score - a.score || b.wordsCount - a.wordsCount || a.playedAt.localeCompare(b.playedAt);

const keepTop = (entries) => [...entries].sort(byBestFirst).slice(0, LEADERBOARD_SIZE);

function loadEntries() {
  try {
    const stored = JSON.parse(localStorage.getItem(LEADERBOARD_STORAGE_KEY));
    return Array.isArray(stored) ? keepTop(stored) : [];
  } catch {
    return [];
  }
}

/** Ranking local con los mejores puntajes, guardado en localStorage. */
export function useLeaderboard() {
  const [entries, setEntries] = useState(loadEntries);

  useEffect(() => {
    try {
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Si el almacenamiento no está disponible, el ranking dura solo la sesión.
    }
  }, [entries]);

  /** Agrega una partida y devuelve el id de la nueva entrada. */
  const addEntry = useCallback(({ score, wordsCount }) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      score,
      wordsCount,
      playedAt: new Date().toISOString(),
    };
    setEntries((previous) => keepTop([...previous, entry]));
    return entry.id;
  }, []);

  return { entries, addEntry };
}
