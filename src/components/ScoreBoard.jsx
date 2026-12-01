import './ScoreBoard.css';

export default function ScoreBoard({ score, wordsCount }) {
  return (
    <dl className="score-board">
      <div className="score-board__item">
        <dt>Puntaje</dt>
        <dd>{score}</dd>
      </div>
      <div className="score-board__item">
        <dt>Palabras</dt>
        <dd>{wordsCount}</dd>
      </div>
    </dl>
  );
}
