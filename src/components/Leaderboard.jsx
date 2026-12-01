import { LEADERBOARD_SIZE } from '../constants/gameConfig';
import './Leaderboard.css';

const formatDate = (isoDate) => new Date(isoDate).toLocaleDateString('es-AR');

export default function Leaderboard({ entries, highlightId }) {
  return (
    <section className="leaderboard" aria-labelledby="leaderboard-title">
      <h2 id="leaderboard-title" className="leaderboard__title">
        Mejores {LEADERBOARD_SIZE} puntajes
      </h2>

      {entries.length === 0 ? (
        <p className="leaderboard__empty">Todavía no hay partidas guardadas. ¡Jugá la primera!</p>
      ) : (
        <div className="leaderboard__scroll">
          <table className="leaderboard__table">
            <thead>
              <tr>
                <th scope="col">Puesto</th>
                <th scope="col">Puntaje</th>
                <th scope="col">Palabras</th>
                <th scope="col">Fecha</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr
                  key={entry.id}
                  className={entry.id === highlightId ? 'leaderboard__row--current' : undefined}
                >
                  <td>{index + 1}</td>
                  <td>{entry.score}</td>
                  <td>{entry.wordsCount}</td>
                  <td>{formatDate(entry.playedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
