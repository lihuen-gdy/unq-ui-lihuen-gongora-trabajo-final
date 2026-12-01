import FeedbackMessage from '../components/FeedbackMessage';
import ScoreBoard from '../components/ScoreBoard';
import Timer from '../components/Timer';
import WordChain from '../components/WordChain';
import WordForm from '../components/WordForm';
import { TURN_DURATION_SECONDS } from '../constants/gameConfig';
import './Screen.css';
import './GameScreen.css';

export default function GameScreen({ game }) {
  const {
    chain,
    score,
    wordsCount,
    secondsLeft,
    isPlaying,
    isValidating,
    feedback,
    requiredLetter,
    submitWord,
    clearFeedback,
  } = game;

  return (
    <section className="screen game">
      <div className="game__hud">
        <Timer secondsLeft={secondsLeft} duration={TURN_DURATION_SECONDS} isRunning={isPlaying} />
        <ScoreBoard score={score} wordsCount={wordsCount} />
      </div>

      <div className="game__input">
        <WordForm
          requiredLetter={requiredLetter}
          isValidating={isValidating}
          onSubmit={submitWord}
          onChange={clearFeedback}
        />
        <FeedbackMessage feedback={feedback} />
      </div>

      <WordChain
        chain={chain}
        emptyMessage="Tu cadena va a aparecer acá. El tiempo empieza a correr con tu primera palabra."
      />
    </section>
  );
}
