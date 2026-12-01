import Leaderboard from '../components/Leaderboard';
import WordChain from '../components/WordChain';
import { TURN_DURATION_SECONDS } from '../constants/gameConfig';
import './Screen.css';
import './StartScreen.css';

const EXAMPLE_CHAIN = [
  { word: 'casa', points: 4 },
  { word: 'árbol', points: 5 },
  { word: 'luna', points: 4 },
];

export default function StartScreen({ entries, onStart }) {
  return (
    <section className="screen start">
      <header className="start__header">
        <h1 className="start__title">Palabras encadenadas</h1>
        <p className="start__lead">
          Armá la cadena más larga que puedas antes de que se acabe el tiempo.
        </p>
      </header>

      <div className="start__example">
        <WordChain chain={EXAMPLE_CHAIN} />
        <p className="start__example-note">
          La última letra de cada palabra es la primera de la siguiente.
        </p>
      </div>

      <ul className="start__rules">
        <li>Las palabras tienen que existir en español y no se pueden repetir.</li>
        <li>Cada letra suma 1 punto.</li>
        <li>
          Tenés {TURN_DURATION_SECONDS} segundos por turno. El reloj arranca con tu primera palabra.
        </li>
      </ul>

      <button className="btn btn--primary start__cta" type="button" onClick={onStart}>
        Empezar partida
      </button>

      <Leaderboard entries={entries} />
    </section>
  );
}
