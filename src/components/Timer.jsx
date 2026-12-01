import { URGENT_SECONDS_THRESHOLD } from '../constants/gameConfig';
import './Timer.css';

export default function Timer({ secondsLeft, duration, isRunning }) {
  const isUrgent = isRunning && secondsLeft <= URGENT_SECONDS_THRESHOLD;
  const progress = Math.round((secondsLeft / duration) * 100);

  return (
    <div className={`timer${isUrgent ? ' timer--urgent' : ''}`} role="timer" aria-label="Tiempo restante">
      <p className="timer__label">Tiempo</p>
      <p className="timer__value">
        {secondsLeft}
        <span className="timer__unit"> s</span>
      </p>
      <div className="timer__track" aria-hidden="true">
        <div className="timer__bar" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
