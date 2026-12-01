import Leaderboard from '../components/Leaderboard';
import WordChain from '../components/WordChain';
import { LEADERBOARD_SIZE } from '../constants/gameConfig';
import './Screen.css';
import './GameOverScreen.css';

export default function GameOverScreen({
  chain,
  score,
  wordsCount,
  entries,
  currentEntryId,
  onPlayAgain,
  onGoHome,
}) {
  const madeTheLeaderboard = entries.some((entry) => entry.id === currentEntryId);

  return (
    <section className="screen over">
      <header className="over__header">
        <h1 className="over__title">Se acabó el tiempo</h1>
        <p className="over__subtitle">La partida terminó.</p>
      </header>

      <dl className="over__stats">
        <div className="over__stat">
          <dt>Palabras encadenadas</dt>
          <dd>{wordsCount}</dd>
        </div>
        <div className="over__stat">
          <dt>Puntaje final</dt>
          <dd>{score}</dd>
        </div>
      </dl>

      {madeTheLeaderboard && (
        <p className="over__badge">¡Entraste al top {LEADERBOARD_SIZE} de mejores puntajes!</p>
      )}

      <WordChain chain={chain} />

      <div className="over__actions">
        <button className="btn btn--primary" type="button" onClick={onPlayAgain}>
          Jugar de nuevo
        </button>
        <button className="btn btn--ghost" type="button" onClick={onGoHome}>
          Volver al inicio
        </button>
      </div>

      <Leaderboard entries={entries} highlightId={currentEntryId} />
    </section>
  );
}
